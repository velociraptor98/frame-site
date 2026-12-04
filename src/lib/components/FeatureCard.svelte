<script lang="ts">
	import type { Feature } from '../content';
	import Keys from './Keys.svelte';
	import Symbol from './Symbol.svelte';

	let { feature }: { feature: Feature } = $props();
</script>

<article class="card">
	<div class="top">
		<span class="icon"><Symbol name={feature.symbol} size={16} /></span>
		{#if feature.keys}<Keys sets={feature.keys} />{/if}
	</div>
	<h3>{feature.title}</h3>
	<p>{feature.text}</p>
</article>

<style>
	.card {
		padding: 18px 18px 20px;
		border-radius: var(--rail-radius);
		background: rgb(var(--over) / 0.035);
		box-shadow: inset 0 0 0 1px rgb(var(--over) / 0.08);
		transition: background-color 0.15s var(--ease);
	}

	.card:hover {
		background: rgb(var(--over) / 0.055);
	}

	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 14px;
	}

	.icon {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		border-radius: 9px;
		color: var(--tint);
		background: color-mix(in srgb, var(--tint) 18%, transparent);
		transition:
			color 0.3s var(--ease),
			background-color 0.3s var(--ease);
	}

	h3 {
		font-size: 15px;
		font-weight: 600;
		margin-bottom: 4px;
	}

	p {
		font-size: 14px;
		color: var(--secondary);
	}
</style>
