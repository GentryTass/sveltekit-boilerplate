<script>
  import { createEventDispatcher } from 'svelte';

  export let agents = [];
  export let selectedId = null;

  const dispatch = createEventDispatcher();

  function getStatusColor(status) {
    switch (status) {
      case 'running':
        return 'status-running';
      case 'paused':
        return 'status-paused';
      case 'completed':
        return 'status-completed';
      case 'failed':
        return 'status-failed';
      default:
        return 'status-idle';
    }
  }

  function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
</script>

<div class="agent-list">
  <div class="list-header">
    <h2>Agents</h2>
  </div>

  <div class="list-content">
    {#if agents.length === 0}
      <div class="empty-list">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
          <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
        <p>No agents yet</p>
        <span>Create your first agent to get started</span>
      </div>
    {:else}
      {#each agents as agent (agent.id)}
        <button
          class="agent-card"
          class:selected={selectedId === agent.id}
          on:click={() => dispatch('select', agent.id)}
        >
          <div class="agent-header">
            <span class="status-dot {getStatusColor(agent.status)}"></span>
            <span class="agent-name">{agent.name || `Agent ${agent.id.slice(0, 6)}`}</span>
          </div>

          <p class="agent-prompt">{agent.prompt?.slice(0, 60) || 'No prompt'}...</p>

          <div class="agent-meta">
            <div class="meta-item">
              <span class="meta-label">Tasks</span>
              <span class="meta-value">{agent.tasks_completed ?? agent.tasksCompleted ?? 0}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">Success</span>
              <span class="meta-value">{((agent.success_rate ?? agent.successRate ?? 0) * 100).toFixed(0)}%</span>
            </div>
          </div>

          <div class="agent-actions">
            <button
              class="action-btn"
              title={agent.status === 'running' ? 'Pause' : 'Run'}
              on:click|stopPropagation={() => dispatch('toggle', agent.id)}
            >
              {#if agent.status === 'running'}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" rx="1"/>
                  <rect x="14" y="4" width="4" height="16" rx="1"/>
                </svg>
              {:else}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7L8 5z"/>
                </svg>
              {/if}
            </button>
            <button
              class="action-btn action-delete"
              title="Delete"
              on:click|stopPropagation={() => dispatch('delete', agent.id)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2m3 0v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6h14z"/>
              </svg>
            </button>
          </div>

          <div class="agent-timestamp">
            {formatDate(agent.created_at || agent.createdAt)}
          </div>
        </button>
      {/each}
    {/if}
  </div>
</div>

<style>
  .agent-list {
    background: var(--surface-base);
    border: 1px solid var(--border-color);
    border-radius: 0.75rem;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .list-header {
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
  }

  .list-header h2 {
    margin: 0;
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-primary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .list-content {
    flex: 1;
    overflow-y: auto;
    padding: 0.5rem;
  }

  .empty-list {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 3rem 1rem;
    color: var(--text-muted);
    text-align: center;
    gap: 0.5rem;
  }

  .empty-list p {
    margin: 0;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .empty-list span {
    font-size: 0.75rem;
  }

  .agent-card {
    width: 100%;
    background: transparent;
    border: 1px solid transparent;
    border-radius: 0.5rem;
    padding: 0.875rem;
    margin-bottom: 0.25rem;
    cursor: pointer;
    text-align: left;
    transition: all 0.15s ease;
    display: block;
  }

  .agent-card:hover {
    background: var(--surface-hover);
    border-color: var(--border-color);
  }

  .agent-card.selected {
    background: var(--surface-elevated);
    border-color: var(--accent-color);
  }

  .agent-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .status-running {
    background: var(--status-running);
    box-shadow: 0 0 8px var(--status-running);
  }

  .status-paused {
    background: var(--status-paused);
  }

  .status-completed {
    background: var(--status-completed);
  }

  .status-failed {
    background: var(--status-failed);
  }

  .status-idle {
    background: var(--text-muted);
  }

  .agent-name {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .agent-prompt {
    font-size: 0.75rem;
    color: var(--text-secondary);
    margin: 0 0 0.75rem 0;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .agent-meta {
    display: flex;
    gap: 1rem;
    margin-bottom: 0.75rem;
  }

  .meta-item {
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
  }

  .meta-label {
    font-size: 0.625rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .meta-value {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .agent-actions {
    display: flex;
    gap: 0.5rem;
  }

  .action-btn {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--surface-elevated);
    border: 1px solid var(--border-color);
    border-radius: 0.375rem;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.15s ease;
  }

  .action-btn:hover {
    background: var(--surface-hover);
    color: var(--text-primary);
  }

  .action-delete:hover {
    background: var(--status-failed);
    border-color: var(--status-failed);
    color: white;
  }

  .agent-timestamp {
    font-size: 0.625rem;
    color: var(--text-muted);
    margin-top: 0.5rem;
  }
</style>
