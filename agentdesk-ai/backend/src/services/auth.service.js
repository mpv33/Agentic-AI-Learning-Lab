import jwt from 'jsonwebtoken';
import { users } from '../data/users.js';
import { customers } from '../data/customers.js';

const JWT_SECRET = process.env.JWT_SECRET || 'agentdesk-dev-secret';
const EXPIRES_IN = '8h';

export function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    customerId: user.customerId ?? null,
  };
}

export function login(email, password) {
  const user = users.find(
    (u) => u.email.toLowerCase() === String(email || '').toLowerCase()
  );
  if (!user || user.password !== password) {
    const error = new Error('Invalid email or password');
    error.status = 401;
    throw error;
  }
  const token = jwt.sign(publicUser(user), JWT_SECRET, { expiresIn: EXPIRES_IN });
  return { token, user: publicUser(user) };
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}

export function getUserById(id) {
  const user = users.find((u) => u.id === id);
  return user ? publicUser(user) : null;
}

export function toRunContext(user, executionId) {
  const customer = user.customerId
    ? customers.find((c) => c.id === user.customerId)
    : null;
  return {
    userId: user.id,
    customerId: user.customerId ?? null,
    role: user.role,
    name: user.name,
    email: user.email,
    customerEmail: customer?.email ?? user.email,
    executionId,
  };
}
