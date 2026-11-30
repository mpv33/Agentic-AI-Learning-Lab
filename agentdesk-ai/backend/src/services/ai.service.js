import { run, InputGuardrailTripwireTriggered, OutputGuardrailTripwireTriggered } from '@openai/agents';
import { buildReceptionAgent } from '../agents/reception.agent.js';
import { createApproval } from './approval.service.js';
import {
  startExecution,
  logExecution,
  finishExecution,
} from './execution.service.js';
import { appendMessage } from './conversation.service.js';
import { savePendingRun, takePendingRun, clearPendingRun } from './pending-runs.js';
import {
  writeSse,
  extractTextDelta,
  toolNameFromItem,
  parseToolArgs,
} from '../utils/sse.js';

function stringifyOutput(value) {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return JSON.stringify(value, null, 2);
}

async function consumeStream({ result, res, execution, lastAgentRef }) {
  let streamedText = '';
  for await (const event of result) {
    if (event.type === 'agent_updated_stream_event') {
      const name = event.agent?.name || 'Agent';
      lastAgentRef.current = name;
      logExecution(execution.id, { type: 'agent', agent: name });
      writeSse(res, 'agent_started', { agent: name, executionId: execution.id });
    }

    if (event.type === 'run_item_stream_event') {
      const name = event.name;
      const item = event.item;
      if (name === 'handoff_occurred' || name === 'handoff_requested') {
        const to =
          item?.agent?.name ||
          item?.rawItem?.name ||
          item?.targetAgent?.name ||
          'Specialist';
        const from = lastAgentRef.current || 'Reception Agent';
        logExecution(execution.id, { type: 'handoff', from, to });
        writeSse(res, 'handoff', { from, to });
        lastAgentRef.current = to;
      }
      if (name === 'tool_called') {
        const tool = toolNameFromItem(item);
        logExecution(execution.id, {
          type: 'tool_started',
          tool,
          args: parseToolArgs(item),
        });
        writeSse(res, 'tool_started', { tool, args: parseToolArgs(item) });
      }
      if (name === 'tool_output') {
        const tool = toolNameFromItem(item);
        const output = item?.rawItem?.output ?? item?.output;
        logExecution(execution.id, { type: 'tool_completed', tool });
        writeSse(res, 'tool_completed', { tool, result: output ?? null });
      }
      if (name === 'tool_approval_requested') {
        writeSse(res, 'approval_pending', {
          tool: toolNameFromItem(item),
        });
      }
    }

    if (event.type === 'raw_model_stream_event') {
      const text = extractTextDelta(event);
      if (text) {
        streamedText += text;
        writeSse(res, 'token', { text });
      }
    }
  }
  await result.completed;
  return streamedText;
}

function registerInterruptions({ result, execution, conversation, context, agent }) {
  const approvals = [];
  for (const item of result.interruptions || []) {
    const toolName = toolNameFromItem(item);
    const payload = parseToolArgs(item);
    const type = /email/i.test(toolName) ? 'email' : 'refund';
    const approval = createApproval({
      type,
      executionId: execution.id,
      conversationId: conversation.id,
      toolName,
      payload,
      requestedBy: context.userId,
      customerId: context.customerId,
    });
    approvals.push(approval);
  }
  savePendingRun(execution.id, {
    state: result.state,
    interruptions: result.interruptions,
    context,
    conversationId: conversation.id,
    agent,
  });
  return approvals;
}

export async function streamChat({ conversation, message, context, res }) {
  const execution = startExecution({
    conversationId: conversation.id,
    userId: context.userId,
    role: context.role,
  });
  context.executionId = execution.id;
  writeSse(res, 'execution', { executionId: execution.id, conversationId: conversation.id });

  appendMessage(conversation, { role: 'user', content: message });

  const agent = buildReceptionAgent();
  const lastAgentRef = { current: 'Reception Agent' };

  const input =
    conversation.openaiConversationId && process.env.OPENAI_CONVERSATION_SYNC === 'true'
      ? message
      : [...(conversation.agentHistory || []), { role: 'user', content: message }];

  const runOptions = {
    stream: true,
    context,
    maxTurns: 12,
  };
  if (conversation.openaiConversationId && process.env.OPENAI_CONVERSATION_SYNC === 'true') {
    runOptions.conversationId = conversation.openaiConversationId;
  }

  try {
    const result = await run(agent, input, runOptions);
    const streamedText = await consumeStream({
      result,
      res,
      execution,
      lastAgentRef,
    });

    if (result.error) {
      throw result.error;
    }

    conversation.agentHistory = result.history || conversation.agentHistory;
    const lastAgent = result.lastAgent?.name || lastAgentRef.current;
    const finalOutput = result.finalOutput;
    const content = stringifyOutput(finalOutput) || streamedText || 'Done.';

    if (result.interruptions?.length) {
      const approvals = registerInterruptions({
        result,
        execution,
        conversation,
        context,
        agent,
      });
      appendMessage(conversation, {
        role: 'assistant',
        content:
          content ||
          'This action needs an administrator to approve it in the Approval Center.',
        agent: lastAgent,
        structured: typeof finalOutput === 'object' ? finalOutput : null,
        status: 'awaiting_approval',
      });
      finishExecution(execution.id, {
        status: 'awaiting_approval',
        lastAgent,
        approvalStatus: 'pending',
      });
      writeSse(res, 'approval_required', {
        executionId: execution.id,
        approvals,
        lastAgent,
      });
      writeSse(res, 'completed', {
        status: 'awaiting_approval',
        lastAgent,
        finalOutput: content,
        structured: typeof finalOutput === 'object' ? finalOutput : null,
        conversationId: conversation.id,
      });
      return;
    }

    appendMessage(conversation, {
      role: 'assistant',
      content,
      agent: lastAgent,
      structured: typeof finalOutput === 'object' ? finalOutput : null,
    });
    finishExecution(execution.id, { status: 'completed', lastAgent });
    writeSse(res, 'completed', {
      status: 'success',
      lastAgent,
      finalOutput: content,
      structured: typeof finalOutput === 'object' ? finalOutput : null,
      conversationId: conversation.id,
    });
  } catch (error) {
    const guardrail =
      error instanceof InputGuardrailTripwireTriggered ||
      error instanceof OutputGuardrailTripwireTriggered;
    const messageText = guardrail
      ? `Request blocked by a safety guardrail: ${error.message}`
      : error.message || 'Agent run failed';
    appendMessage(conversation, {
      role: 'assistant',
      content: messageText,
      agent: 'Reception Agent',
      status: 'error',
    });
    finishExecution(execution.id, {
      status: 'failed',
      error: messageText,
    });
    writeSse(res, 'error', {
      message: messageText,
      code: guardrail ? 'GUARDRAIL' : 'AGENT_ERROR',
    });
    writeSse(res, 'completed', { status: 'error', conversationId: conversation.id });
  }
}

export async function resumeInterruptedRun({ executionId, decision, ctx }) {
  const pending = takePendingRun(executionId);
  const { state, interruptions, context, agent, conversationId } = pending;

  for (const item of interruptions) {
    if (decision === 'approved') state.approve(item);
    else state.reject(item);
  }

  const result = await run(agent, state, {
    context: { ...context, userId: ctx.userId },
    maxTurns: 12,
  });

  if (result.interruptions?.length) {
    savePendingRun(executionId, {
      ...pending,
      state: result.state,
      interruptions: result.interruptions,
    });
    finishExecution(executionId, {
      status: 'awaiting_approval',
      approvalStatus: 'pending',
      lastAgent: result.lastAgent?.name,
    });
    return { status: 'awaiting_approval', result };
  }

  clearPendingRun(executionId);
  const lastAgent = result.lastAgent?.name || 'Reception Agent';
  const content =
    stringifyOutput(result.finalOutput) ||
    (decision === 'approved'
      ? 'The administrator approved the action.'
      : 'The administrator rejected the action.');

  const { getConversation } = await import('./conversation.service.js');
  try {
    const conversation = getConversation(conversationId, {
      userId: context.userId,
      role: 'admin',
    });
    conversation.agentHistory = result.history || conversation.agentHistory;
    appendMessage(conversation, {
      role: 'assistant',
      content,
      agent: lastAgent,
      structured:
        typeof result.finalOutput === 'object' ? result.finalOutput : null,
      status: decision === 'approved' ? 'approved' : 'rejected',
    });
  } catch {
    /* conversation may have been deleted */
  }

  finishExecution(executionId, {
    status: 'completed',
    lastAgent,
    approvalStatus: decision,
  });

  return {
    status: 'completed',
    lastAgent,
    finalOutput: content,
    conversationId,
  };
}
