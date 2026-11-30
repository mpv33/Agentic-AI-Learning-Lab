import '#lib/bootstrap.js';
import { OpenAI } from 'openai';

const client = new OpenAI();

client.conversations.create({}).then((e) => {
  console.log(`Conv thread created id=`, e.id);
  console.log(
    `Add to .env: OPENAI_CONVERSATION_ID=${e.id}  (then run npm run module:04c)`
  );
});