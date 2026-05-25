<script>
  import { onMount, onDestroy } from 'svelte';
  import { api, streamLogs } from '$lib/api.js';
  import { agents, selectedAgentId, selectedAgent } from '$lib/stores/agents.js';
  import AgentList from '$lib/components/AgentList.svelte';
  import AgentDetail from '$lib/components/AgentDetail.svelte';
  import NewAgentModal from '$lib/components/NewAgentModal.svelte';

  let showNewAgent = false;
  let newAgentPrompt = '';
  let loading = true;
  let error = null;
  let stopStream = null;
  let agentLogs = [];

  onMount(async () => {
    try {
      const result = await api.list();
      const agentList = result.agents || [];
      agents.set(agentList);
      if (agentList.length > 0) {
        selectedAgentId.set(agentList[0].id);
      }
    } catch (e) {
      error = 'Failed to load agents. Make sure the backend is running.';
      console.error('Error loading agents:', e);
    } finally {
      loading = false;
    }
  });

  // Subscribe to selected agent changes to load logs
  $: if ($selectedAgent) {
    loadLogsForAgent($selectedAgent.id);
  }

  async function loadLogsForAgent(agentId) {
    // Clean up previous stream
    if (stopStream) {
      stopStream();
      stopStream = null;
    }

    try {
      const result = await api.logs(agentId);
      agentLogs = (result.logs || []).map((l) => l.message);

      // Start streaming live logs
      stopStream = streamLogs(agentId, (event) => {
        if (event.agentId === agentId) {
          agentLogs = [...agentLogs, event.message];
        }
      });
    } catch (e) {
      console.error('Error loading logs:', e);
      agentLogs = [];
    }
  }

  onDestroy(() => {
    if (stopStream) {
      stopStream();
    }
  });

  async function createNewAgent() {
    if (!newAgentPrompt.trim()) return;

    try {
      const agent = await api.create(newAgentPrompt);
      agents.add(agent);
      selectedAgentId.set(agent.id);
      newAgentPrompt = '';
      showNewAgent = false;
    } catch (e) {
      console.error('Error creating agent:', e);
    }
  }

  async function toggleAgent(id) {
    const agent = $agents.find((a) => a.id === id);
    if (!agent) return;

    try {
      if (agent.status === 'running') {
        await api.update(id, { status: 'paused' });
        agents.updateAgent(id, { status: 'paused' });
      } else {
        await api.run(id);
        agents.updateAgent(id, { status: 'running' });
      }
    } catch (e) {
      console.error('Error toggling agent:', e);
    }
  }

  async function deleteAgent(id) {
    try {
      await api.remove(id);
      agents.remove(id);
      if ($selectedAgentId === id) {
        const remaining = $agents.filter((a) => a.id !== id);
        selectedAgentId.set(remaining.length > 0 ? remaining[0].id : null);
      }
    } catch (e) {
      console.error('Error deleting agent:', e);
    }
  }

  function selectAgent(id) {
    selectedAgentId.set(id);
  }
</script>

<svelte:head>
  <title>Agent Dashboard</title>
  <meta name="description" content="AI Agent monitoring and management dashboard" />
</svelte:head>

<div class="dashboard">
  <header class="dashboard-header">
    <div class="header-left">
      <h1>Agent Dashboard</h1>
      <span class="badge">{$agents.length} agents</span>
    </div>
    <button class="btn btn-primary" on:click={() => (showNewAgent = true)}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 3V13M3 8H13" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      New Agent
    </button>
  </header>

  {#if loading}
    <div class="loading">
      <div class="spinner"></div>
      <p>Loading agents...</p>
    </div>
  {:else if error}
    <div class="error-state">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
        <path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <h2>Connection Error</h2>
      <p>{error}</p>
      <button class="btn btn-secondary" on:click={() => window.location.reload()}>
        Retry
      </button>
    </div>
  {:else}
    <div class="dashboard-content">
      <AgentList
        agents={$agents}
        selectedId={$selectedAgentId}
        on:select={(e) => selectAgent(e.detail)}
        on:toggle={(e) => toggleAgent(e.detail)}
        on:delete={(e) => deleteAgent(e.detail)}
      />
      
      {#if $selectedAgent}
        <AgentDetail agent={$selectedAgent} logs={agentLogs} />
      {:else}
        <div class="empty-detail">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/>
            <path d="M9 9h6M9 12h6M9 15h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
          </svg>
          <h3>No Agent Selected</h3>
          <p>Select an agent from the list to view details</p>
        </div>
      {/if}
    </div>
  {/if}
</div>

{#if showNewAgent}
  <NewAgentModal
    bind:prompt={newAgentPrompt}
    on:create={createNewAgent}
    on:close={() => {
      showNewAgent = false;
      newAgentPrompt = '';
    }}
  />
{/if}

<style>
  .dashboard {
    min-height: 100vh;
    padding: 1.5rem;
  }

  .dashboard-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid var(--border-color);
  }

  .header-left {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .dashboard-header h1 {
    font-size: 1.5rem;
    font-weight: 600;
    color: var(--text-primary);
    margin: 0;
  }

  .badge {
    background: var(--surface-elevated);
    color: var(--text-secondary);
    padding: 0.25rem 0.625rem;
    border-radius: 9999px;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.15s ease;
    border: none;
  }

  .btn-primary {
    background: var(--accent-color);
    color: var(--text-on-accent);
  }

  .btn-primary:hover {
    background: var(--accent-hover);
  }

  .btn-secondary {
    background: var(--surface-elevated);
    color: var(--text-primary);
    border: 1px solid var(--border-color);
  }

  .btn-secondary:hover {
    background: var(--surface-hover);
  }

  .loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 400px;
    gap: 1rem;
    color: var(--text-secondary);
  }

  .spinner {
    width: 32px;
    height: 32px;
    border: 3px solid var(--border-color);
    border-top-color: var(--accent-color);
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .error-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 400px;
    gap: 1rem;
    color: var(--text-secondary);
    text-align: center;
  }

  .error-state h2 {
    color: var(--text-primary);
    margin: 0;
    font-size: 1.25rem;
  }

  .error-state p {
    margin: 0;
    max-width: 400px;
  }

  .dashboard-content {
    display: grid;
    grid-template-columns: 320px 1fr;
    gap: 1.5rem;
    min-height: calc(100vh - 140px);
  }

  .empty-detail {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: var(--surface-base);
    border: 1px solid var(--border-color);
    border-radius: 0.75rem;
    color: var(--text-muted);
    gap: 0.75rem;
    text-align: center;
  }

  .empty-detail h3 {
    color: var(--text-secondary);
    margin: 0;
    font-size: 1rem;
  }

  .empty-detail p {
    margin: 0;
    font-size: 0.875rem;
  }

  @media (max-width: 768px) {
    .dashboard-content {
      grid-template-columns: 1fr;
    }
  }
</style>
