// src/api.js
export async function getMetrics() {
  let r = await fetch('/api/metrics');
  return await r.json();
}
export async function getAlerts() {
  let r = await fetch('/api/alerts');
  return await r.json();
}
