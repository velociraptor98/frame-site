<script lang="ts">
	import { onMount } from 'svelte';
	import { reducedMotion } from '../motion';
	import Symbol from './Symbol.svelte';

	// A picture of the app's toolbar over a page that is loading: the shield counts what it blocks.
	// The numbers are an example.
	const total = 23;
	const domains = 9;

	let count = $state(0);
	let figure: HTMLElement;

	onMount(() => {
		if (reducedMotion()) {
			count = total;
			return;
		}
		let timer: ReturnType<typeof setTimeout> | undefined;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting || count > 0) return;
				// Requests come in bursts as a page loads.
				const tick = () => {
					count = Math.min(total, count + 1 + Math.floor(Math.random() * 3));
					if (count < total) timer = setTimeout(tick, 60 + Math.random() * 180);
				};
				timer = setTimeout(tick, 400);
			},
			{ threshold: 0.6 }
		);
		observer.observe(figure);
		return () => {
			observer.disconnect();
			clearTimeout(timer);
		};
	});

	const help = $derived(
		count === 0 ? 'Nothing blocked on this page' : `${count} ${count === 1 ? 'ad or tracker' : 'ads and trackers'} blocked on this page, from ${Math.min(domains, Math.ceil(count / 2.5))} domains`
	);
</script>

<figure class="demo" bind:this={figure}>
	<div class="bar floating" aria-hidden="true">
		<span class="lights"><i></i><i></i><i></i></span>
		<span class="capsule pair">
			<span class="button"><Symbol name="back" size={14} /></span>
			<span class="button dim"><Symbol name="forward" size={14} /></span>
		</span>
		<span class="capsule address">
			<span class="host"><Symbol name="lock" size={11} /> news.example</span>
			<span class="reload"><Symbol name="reload" size={14} /></span>
		</span>
		<span class="capsule shield" class:counting={count > 0}>
			<Symbol name="shield" size={15} />
			<span class="count">{count}</span>
		</span>
	</div>
	<div class="tip floating" class:shown={count === total}>{help}</div>
	<figcaption>The shield shows what it blocked on each page.</figcaption>
</figure>

<style>
	.demo {
		margin: 0;
		position: relative;
	}

	.bar {
		--fill: var(--toolbar);
		display: flex;
		align-items: center;
		gap: 10px;
		height: var(--toolbar-height);
		padding: 0 8px 0 16px;
		border-radius: var(--toolbar-radius);
	}

	.lights {
		display: flex;
		gap: 8px;
		margin-right: 4px;
	}

	.lights i {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background: #ff5f57;
	}
	.lights i:nth-child(2) {
		background: #febc2e;
	}
	.lights i:nth-child(3) {
		background: #28c840;
	}

	.pair .button {
		display: grid;
		place-items: center;
		width: 30px;
		color: var(--control);
	}

	.pair .dim {
		color: var(--disabled);
	}

	.address {
		flex: 1;
		justify-content: center;
		position: relative;
		min-width: 0;
		font-size: 13px;
		color: var(--control);
	}

	.host {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		white-space: nowrap;
	}

	.reload {
		position: absolute;
		right: 12px;
		display: grid;
		color: var(--control);
	}

	.shield {
		gap: 6px;
		min-width: 58px;
		justify-content: center;
		padding: 0 10px;
		color: var(--control);
		font-size: 12px;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
	}

	.counting {
		color: var(--text);
	}

	.tip {
		--fill: var(--popover);
		position: absolute;
		right: 0;
		top: calc(var(--toolbar-height) + 8px);
		padding: 6px 10px;
		border-radius: 8px;
		font-size: 12px;
		opacity: 0;
		transform: translateY(-4px);
		transition:
			opacity 0.2s var(--ease),
			transform 0.2s var(--ease);
	}

	.tip.shown {
		opacity: 1;
		transform: none;
	}

	figcaption {
		margin-top: 56px;
		font-size: 13px;
		color: var(--secondary);
	}

	@media (max-width: 520px) {
		.lights,
		.pair {
			display: none;
		}
		.tip {
			left: 0;
			white-space: normal;
		}
	}
</style>
