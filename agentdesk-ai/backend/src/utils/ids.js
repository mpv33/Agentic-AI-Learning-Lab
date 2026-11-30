export function makeId(prefix) {
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}${Date.now().toString(36).toUpperCase()}${rand}`;
}
