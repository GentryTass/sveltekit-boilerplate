// src/lib/stores/agents.js
import { writable, derived } from 'svelte/store';

// Create the agents store
function createAgentsStore() {
  const { subscribe, set, update } = writable([]);

  return {
    subscribe,
    set,
    update,
    add: (agent) => update((agents) => [agent, ...agents]),
    remove: (id) => update((agents) => agents.filter((a) => a.id !== id)),
    updateAgent: (id, patch) =>
      update((agents) =>
        agents.map((a) => (a.id === id ? { ...a, ...patch } : a))
      ),
  };
}

export const agents = createAgentsStore();
export const selectedAgentId = writable(null);

// Derived store for the selected agent
export const selectedAgent = derived(
  [agents, selectedAgentId],
  ([$agents, $selectedAgentId]) =>
    $agents.find((a) => a.id === $selectedAgentId) || null
);
