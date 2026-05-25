// src/lib/api.js
const API = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const api = {
  list: () => fetch(`${API}/agents`).then((r) => r.json()),
  
  create: (prompt) =>
    fetch(`${API}/agents`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    }).then((r) => r.json()),
  
  update: (id, patch) =>
    fetch(`${API}/agents/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    }).then((r) => r.json()),
  
  remove: (id) => fetch(`${API}/agents/${id}`, { method: 'DELETE' }),
  
  run: (id) => fetch(`${API}/agents/${id}/run`, { method: 'POST' }).then((r) => r.json()),
  
  logs: (id) => fetch(`${API}/agents/${id}/logs`).then((r) => r.json()),
};

// SSE hook for live logs
export function streamLogs(agentId, onLog) {
  const es = new EventSource(`${API}/agents/${agentId}/logs/stream`);
  es.onmessage = (e) => onLog(JSON.parse(e.data));
  es.onerror = () => {
    console.warn('SSE connection error, reconnecting...');
  };
  return () => es.close();
}
