<script>
	import Counter from '$lib/Counter.svelte';
</script>

<svelte:head>
	<title>AI Agent Platform</title>
	<meta name="description" content="AI Agent monitoring and management platform" />
</svelte:head>

<section class="hero">
	<div class="hero-content">
		<h1>AI Agent Platform</h1>
		<p>Monitor, manage, and orchestrate your AI agents with real-time insights and powerful controls.</p>
		<div class="hero-actions">
			<a href="/agents" class="btn btn-primary">
				<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<rect x="3" y="3" width="18" height="18" rx="2"/>
					<path d="M9 9h6M9 15h6"/>
				</svg>
				Open Dashboard
			</a>
		</div>
	</div>

	<div class="features">
		<div class="feature-card">
			<div class="feature-icon">
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
				</svg>
			</div>
			<h3>Real-time Monitoring</h3>
			<p>Watch your agents work in real-time with live execution logs and metrics streaming.</p>
		</div>

		<div class="feature-card">
			<div class="feature-icon">
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<circle cx="12" cy="12" r="10"/>
					<path d="M12 6v6l4 2"/>
				</svg>
			</div>
			<h3>Task Scheduling</h3>
			<p>Run agents on-demand or schedule them to execute at specific intervals.</p>
		</div>

		<div class="feature-card">
			<div class="feature-icon">
				<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M9 11l3 3L22 4"/>
					<path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
				</svg>
			</div>
			<h3>Performance Tracking</h3>
			<p>Track success rates, token usage, and task completion metrics for each agent.</p>
		</div>
	</div>
</section>

<style>
	.hero {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 4rem 1.5rem;
		text-align: center;
	}

	.hero-content {
		max-width: 600px;
		margin-bottom: 4rem;
	}

	h1 {
		font-size: 2.5rem;
		font-weight: 700;
		color: var(--text-primary);
		margin: 0 0 1rem 0;
		letter-spacing: -0.02em;
	}

	.hero-content p {
		font-size: 1.125rem;
		color: var(--text-secondary);
		margin: 0 0 2rem 0;
		line-height: 1.6;
	}

	.hero-actions {
		display: flex;
		justify-content: center;
		gap: 1rem;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.75rem 1.5rem;
		border-radius: 0.5rem;
		font-size: 1rem;
		font-weight: 500;
		text-decoration: none;
		transition: all 0.15s ease;
	}

	.btn-primary {
		background: var(--accent-color);
		color: var(--text-on-accent);
	}

	.btn-primary:hover {
		background: var(--accent-hover);
		text-decoration: none;
	}

	.features {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
		width: 100%;
		max-width: 900px;
	}

	.feature-card {
		background: var(--surface-base);
		border: 1px solid var(--border-color);
		border-radius: 0.75rem;
		padding: 1.5rem;
		text-align: left;
		transition: border-color 0.15s ease;
	}

	.feature-card:hover {
		border-color: var(--text-muted);
	}

	.feature-icon {
		width: 48px;
		height: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: var(--surface-elevated);
		border-radius: 0.5rem;
		color: var(--accent-color);
		margin-bottom: 1rem;
	}

	.feature-card h3 {
		font-size: 1rem;
		font-weight: 600;
		color: var(--text-primary);
		margin: 0 0 0.5rem 0;
	}

	.feature-card p {
		font-size: 0.875rem;
		color: var(--text-secondary);
		margin: 0;
		line-height: 1.5;
	}

	@media (max-width: 768px) {
		h1 {
			font-size: 2rem;
		}

		.features {
			grid-template-columns: 1fr;
		}
	}
</style>
