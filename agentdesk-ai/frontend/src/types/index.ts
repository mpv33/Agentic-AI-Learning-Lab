export type Role = 'admin' | 'customer';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  customerId: string | null;
}

export interface Order {
  id: string;
  customerId: string;
  product: string;
  sku?: string;
  amount: number;
  currency: string;
  status: string;
  refundEligible: boolean;
  orderedAt: string;
  deliveredAt: string | null;
  carrier: string | null;
  trackingId: string | null;
  customerName?: string;
}

export interface Refund {
  id: string;
  orderId: string;
  customerId: string;
  product: string;
  amount: number;
  reason: string;
  status: string;
  createdAt: string;
}

export interface Approval {
  id: string;
  type: 'refund' | 'email' | string;
  status: string;
  executionId: string;
  conversationId: string;
  toolName: string;
  payload: Record<string, unknown>;
  createdAt: string;
  note?: string | null;
}

export interface ConversationSummary {
  id: string;
  title: string;
  updatedAt: string;
  messageCount: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  agent?: string;
  structured?: Record<string, unknown> | null;
  status?: string;
  createdAt: string;
}

export interface Execution {
  id: string;
  conversationId: string;
  agent: string;
  lastAgent?: string | null;
  status: string;
  startedAt: string;
  completedAt: string | null;
  durationMs: number | null;
  events: Array<Record<string, unknown>>;
  error?: string | null;
}

export type SseHandler = (event: string, data: Record<string, unknown>) => void;
