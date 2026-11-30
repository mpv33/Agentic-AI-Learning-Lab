import { test } from 'node:test';
import assert from 'node:assert/strict';
import { login, verifyToken } from '../services/auth.service.js';

test('admin demo login issues a JWT', () => {
  const { token, user } = login('admin@agentdesk.dev', 'Admin@123');
  assert.equal(user.role, 'admin');
  const payload = verifyToken(token);
  assert.equal(payload.email, 'admin@agentdesk.dev');
});

test('wrong password is rejected', () => {
  assert.throws(() => login('admin@agentdesk.dev', 'nope'), /Invalid/);
});
