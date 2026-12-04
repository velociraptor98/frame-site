<script lang="ts">
	import { motion, type Curve } from '../motion';
	import { parts, sections } from '../sections';
	import { selectSection, site } from '../state.svelte';
	import Symbol from './Symbol.svelte';

	const tabSize = 40;
	const tabSpacing = 6;
	const step = tabSize + tabSpacing;

	const current = $derived(sections[site.section]);
	const index = $derived(Math.max(0, parts.findIndex((part) => part.id === site.part)));

	// The highlight springs to the tab in view, passing it by the same 3 points however far it goes.
	let highlight: Curve = $state(motion.highlight(0));
	let last = 0;
	$effect.pre(() => {
		highlight = motion.highlight((index - last) * step);
		last = index;
	});

	// A card with the tab's title shows after half a second, as in the app; moving to the next tab
	// while one shows moves it at once.
	let card: { title: string; y: number } | null = $state(null);
	let timer: ReturnType<typeof setTimeout> | undefined;
	let rail: HTMLElement;

	function enter(event: Event, title: string) {
		const target = event.currentTarget as HTMLElement;
		const show = () => {
			const box = target.getBoundingClientRect();
			card = { title, y: box.top + box.height / 2 - rail.getBoundingClientRect().top };
		};
		clearTimeout(timer);
		if (card) show();
		else timer = setTimeout(show, 500);
	}

	function leave() {
		clearTimeout(timer);
		timer = setTimeout(() => (card = null), 80);
	}

	function preview(_: Element) {
		const curve = motion.previewIn();
		return {
			duration: curve.duration,
			css: (t: number) => `opacity: ${Math.min(1, t * 3)}; transform: translateY(-50%) scale(${0.88 + 0.12 * curve.easing(t)})`
		};
	}

	function previewOut(_: Element) {
		const curve = motion.previewOut();
		return { duration: curve.duration, easing: curve.easing, css: (t: number) => `opacity: ${t}; transform: translateY(-50%)` };
	}
</script>

<nav class="rail" bind:this={rail} aria-label="On this page">
	<div class="section-tile" title={current.name}>
		<Symbol name={current.symbol} size={18} />
	</div>

	<div class="dots" role="radiogroup" aria-label="Section">
		{#each sections as section, i (section.name)}
			<button
				class="dot"
				class:current={i === site.section}
				role="radio"
				aria-checked={i === site.section}
				aria-label={section.name}
				onclick={() => selectSection(i)}
				onpointerenter={(e) => enter(e, section.name)}
				onpointerleave={leave}
			>
				<span class="mark" style:--section-tint={`var(--${['terracotta', 'green', 'blue', 'yellow'][i]})`}></span>
			</button>
		{/each}
	</div>

	<div class="divider"></div>

	<ul class="tabs" style:--step={`${step}px`}>
		<span
			class="highlight"
			style:transform={`translateY(${index * step}px)`}
			style:transition={`transform ${highlight.duration}ms ${highlight.css}`}
		></span>
		{#each parts as part (part.id)}
			<li>
				<a
					class="tab"
					class:selected={part.id === site.part}
					href={`#${part.id}`}
					aria-label={part.title}
					aria-current={part.id === site.part ? 'location' : undefined}
					onpointerenter={(e) => enter(e, part.title)}
					onpointerleave={leave}
					onfocus={(e) => enter(e, part.title)}
					onblur={leave}
				>
					{#if part.symbol === 'icon'}
						<img src="/icon.png" alt="" width="24" height="24" />
					{:else}
						<Symbol name={part.symbol} size={18} />
					{/if}
				</a>
			</li>
		{/each}
	</ul>

	{#if card}
		<div class="card floating" style:top={`${card.y}px`} in:preview out:previewOut role="tooltip">
			<span class="arrow"></span>
			{card.title}
		</div>
	{/if}
</nav>

<style>
	.rail {
		position: fixed;
		z-index: 20;
		top: var(--gap);
		bottom: var(--gap);
		left: var(--gap);
		width: var(--rail-width);
		border-radius: var(--rail-radius);
		background: var(--rail);
		box-shadow: inset 0 0 0 1px rgb(var(--over) / 0.06);
		display: flex;
		flex-direction: column;
		align-items: center;
		padding-top: 8px;
	}

	.section-tile {
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 10px;
		color: var(--tint);
		background: color-mix(in srgb, var(--tint) 20%, transparent);
		transition:
			color 0.3s var(--ease),
			background-color 0.3s var(--ease);
	}

	.dots {
		display: flex;
		margin-top: 4px;
	}

	.dot {
		all: unset;
		position: relative;
		display: grid;
		place-items: center;
		height: 22px;
		padding: 0 2.5px;
		cursor: pointer;
	}

	.dot::before {
		content: '';
		position: absolute;
		left: 50%;
		top: 50%;
		width: 12px;
		height: 12px;
		margin: -6px 0 0 -6px;
		border-radius: 50%;
		background: rgb(var(--over) / 0.11);
		opacity: 0;
		transition: opacity 0.08s var(--ease);
	}

	.dot:hover:not(.current)::before {
		opacity: 1;
	}

	.mark {
		position: relative;
		width: 6px;
		height: 6px;
		border-radius: 3px;
		background: rgb(var(--over) / 0.3);
		transition:
			width 0.3s var(--ease),
			background-color 0.2s var(--ease);
	}

	.dot:hover .mark {
		background: rgb(var(--over) / 0.64);
	}

	.current .mark,
	.current:hover .mark {
		width: 14px;
		background: var(--section-tint);
	}

	.dot:focus-visible {
		outline: none;
	}

	.dot:focus-visible .mark {
		outline: 2px solid var(--tint);
		outline-offset: 2px;
	}

	.divider {
		width: 24px;
		height: 1px;
		margin: 6px 0 10px;
		background: rgb(var(--over) / 0.1);
	}

	.tabs {
		position: relative;
		list-style: none;
		margin: 0;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.highlight {
		position: absolute;
		top: 0;
		left: 0;
		width: 40px;
		height: 40px;
		border-radius: 10px;
		background: rgb(var(--over) / 0.1);
		box-shadow: inset 0 0 0 1px rgb(var(--over) / 0.06);
	}

	.tab {
		position: relative;
		display: grid;
		place-items: center;
		width: 40px;
		height: 40px;
		border-radius: 10px;
		color: var(--control);
		transition:
			background-color 0.08s var(--ease),
			color 0.08s var(--ease);
	}

	.tab:hover:not(.selected) {
		background: rgb(var(--over) / 0.05);
	}

	.tab.selected {
		color: var(--text);
	}

	.tab img {
		border-radius: 6px;
	}

	.card {
		--fill: var(--popover);
		position: absolute;
		left: calc(100% + 12px);
		z-index: 40;
		padding: 8px 12px;
		border-radius: 12px;
		font-size: 13px;
		font-weight: 600;
		white-space: nowrap;
		pointer-events: none;
		transform: translateY(-50%);
		transform-origin: left center;
	}

	.arrow {
		position: absolute;
		left: -5px;
		top: 50%;
		width: 10px;
		height: 10px;
		margin-top: -5px;
		background: var(--popover);
		box-shadow: inset 1px -1px 0 rgb(var(--over) / 0.12);
		transform: rotate(45deg);
		clip-path: polygon(0 0, 0 100%, 100% 100%);
	}

	@media (max-width: 759px) {
		.rail {
			display: none;
		}
	}
</style>
