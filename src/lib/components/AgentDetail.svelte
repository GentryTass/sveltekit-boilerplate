<script>
  export let agent;
  export let logs = [];

  function getStatusLabel(status) {
    switch (status) {
      case 'running':
        return 'Running';
      case 'paused':
        return 'Paused';
      case 'completed':
        return 'Completed';
      case 'failed':
        return 'Failed';
      default:
        return 'Idle';
    }
  }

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

  $: successRate = agent.success_rate ?? agent.successRate ?? 0;
  $: tasksCompleted = agent.tasks_completed ?? agent.tasksCompleted ?? 0;
  $: tokenUsage = agent.token_usage ?? agent.tokenUsage ?? 0;
</script>

<div class="agent-detail">
  <div class="detail-header">
    <div class="header-info">
      <h2>{agent.name || `Agent ${agent.id.slice(0, 8)}`}</h2>
      <span class="status-badge {getStatusColor(agent.status)}">
        {getStatusLabel(agent.status)}
      </span>
    </div>
    <span class="agent-id">ID: {agent.id}</span>
  </div>

  <div class="prompt-section">
    <h3>Prompt</h3>
    <div class="prompt-content">
      {agent.prompt || 'No prompt defined'}
    </div>
  </div>

  <div class="metrics-grid">
    <div class="metric-card">
      <div class="metric-header">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
        </svg>
        <span>Tasks Completed</span>
      </div>
      <div class="metric-value">{tasksCompleted}</div>
    </div>

    <div class="metric-card">
      <div class="metric-header">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M9 11l3 3L22 4"/>
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
        </svg>
        <span>Success Rate</span>
      </div>
      <div class="metric-value">{(successRate * 100).toFixed(1)}%</div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: {successRate * 100}%"></div>
      </div>
    </div>

    <div class="metric-card">
      <div class="metric-header">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <path d="M12 6v6l4 2"/>
        </svg>
        <span>Token Usage</span>
      </div>
      <div class="metric-value">{tokenUsage.toLocaleString()}</div>
    </div>

    <div class="metric-card">
      <div class="metric-header">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span>Last Run</span>
      </div>
      <div class="metric-value metric-date">
        {agent.last_run ? new Date(agent.last_run).toLocaleDateString() : 'Never'}
      </div>
    </div>
  </div>

  <div class="logs-section">
    <div class="logs-header">
      <h3>Execution Logs</h3>
      <span class="log-count">{logs.length} entries</span>
    </div>
    <div class="logs-container">
      {#if logs.length === 0}
        <div class="logs-empty">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
            <path d="M14 2v6h6"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <line x1="10" y1="9" x2="8" y2="9"/>
          </svg>
          <p>No logs yet</p>
          <span>Run the agent to see execution logs</span>
        </div>
      {:else}
        {#each logs as log, i}
          <div class="log-entry">
            <span class="log-index">{i + 1}</span>
            <span class="log-message">{log}</span>
          </div>
        {/each}
      {/if}
    </div>
  </div>
</div>

<style>
  .agent-detail {
    background: var(--surface-base);
    border: 1px solid var(--border-color);
    border-radius: 0.75rem;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }

  .detail-header {
    padding: 1.25rem;
    border-bottom: 1px solid var(--border-color);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }

  .header-info {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .header-info h2 {
    margin: 0;
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text-primary);
  }

  .status-badge {
    font-size: 0.75rem;
    font-weight: 500;
    padding: 0.25rem 0.625rem;
    border-radius: 9999px;
    text-transform: capitalize;
  }

  .status-badge.status-running {
    background: rgba(34, 197, 94, 0.15);
    color: var(--status-running);
  }

  .status-badge.status-paused {
    background: rgba(234, 179, 8, 0.15);
    color: var(--status-paused);
  }

  .status-badge.status-completed {
    background: rgba(59, 130, 246, 0.15);
    color: var(--status-completed);
  }

  .status-badge.status-failed {
    background: rgba(239, 68, 68, 0.15);
    color: var(--status-failed);
  }

  .status-badge.status-idle {
    background: rgba(107, 114, 128, 0.15);
    color: var(--text-muted);
  }

  .agent-id {
    font-size: 0.75rem;
    color: var(--text-muted);
    font-family: var(--font-mono);
  }

  .prompt-section {
    padding: 1.25rem;
    border-bottom: 1px solid var(--border-color);
  }

  .prompt-section h3 {
    margin: 0 0 0.75rem 0;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .prompt-content {
    background: var(--surface-elevated);
    border: 1px solid var(--border-color);
    border-radius: 0.5rem;
    padding: 0.875rem;
    font-size: 0.875rem;
    color: var(--text-primary);
    line-height: 1.5;
  }

  .metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    padding: 1.25rem;
    border-bottom: 1px solid var(--border-color);
  }

  .metric-card {
    background: var(--surface-elevated);
    border: 1px solid var(--border-color);
    border-radius: 0.5rem;
    padding: 1rem;
  }

  .metric-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
    color: var(--text-muted);
    font-size: 0.75rem;
  }

  .metric-value {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--text-primary);
  }

  .metric-date {
    font-size: 1rem;
  }

  .progress-bar {
    margin-top: 0.5rem;
    height: 4px;
    background: var(--border-color);
    border-radius: 2px;
    overflow: hidden;
  }

  .progress-fill {
    height: 100%;
    background: var(--accent-color);
    transition: width 0.3s ease;
  }

  .logs-section {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }

  .logs-header {
    padding: 1rem 1.25rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid var(--border-color);
  }

  .logs-header h3 {
    margin: 0;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--text-secondary);
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .log-count {
    font-size: 0.75rem;
    color: var(--text-muted);
  }

  .logs-container {
    flex: 1;
    overflow-y: auto;
    padding: 0.5rem;
    background: var(--surface-inset);
  }

  .logs-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: var(--text-muted);
    gap: 0.5rem;
    text-align: center;
  }

  .logs-empty p {
    margin: 0;
    color: var(--text-secondary);
    font-weight: 500;
  }

  .logs-empty span {
    font-size: 0.75rem;
  }

  .log-entry {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    padding: 0.5rem 0.75rem;
    border-radius: 0.375rem;
    font-family: var(--font-mono);
    font-size: 0.8125rem;
    line-height: 1.5;
  }

  .log-entry:hover {
    background: var(--surface-hover);
  }

  .log-index {
    color: var(--text-muted);
    min-width: 24px;
    text-align: right;
    user-select: none;
  }

  .log-message {
    color: var(--text-primary);
    word-break: break-word;
  }

  @media (max-width: 1024px) {
    .metrics-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 640px) {
    .metrics-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
