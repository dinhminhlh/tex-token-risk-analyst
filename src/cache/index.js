
const cache = new Map();
export function getCache(key) { return cache.get(key); }
export function setCache(key, value, ttlMs = 300000) {
  cache.set(key, value);
  setTimeout(() => cache.delete(key), ttlMs).unref?.();
}
