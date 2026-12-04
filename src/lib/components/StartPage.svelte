<script lang="ts">
	import { latest, requirement } from '../content';
	import { motion } from '../motion';
	import { sections } from '../sections';
	import { selectSection, site } from '../state.svelte';
	import Symbol from './Symbol.svelte';

	const section = $derived(sections[site.section]);

	// The app's StartLayout: in the design's proportions the stroke fills the height and its top
	// runs out of sight; in narrower windows all of it shows.
	const design = { width: 1358, height: 882 };
	const designStroke = { x: 217, y: -80.28, width: 960, height: 976 };

	let width = $state(1358);
	let height = $state(882);

	const stroke = $derived.by(() => {
		const farthest = designStroke.x + designStroke.width - design.width / 2;
		const scale = Math.min(height / design.height, width / 2 / (farthest + 8));
		const top = (height - design.height * scale) / 2;
		return {
			left: width / 2 + (designStroke.x - design.width / 2) * scale,
			top: top + designStroke.y * scale,
			width: designStroke.width * scale,
			height: designStroke.height * scale
		};
	});

	const tiles = $derived([
		{ symbol: section.symbol, label: 'Sections', href: '#browsing' },
		{ symbol: 'shield', label: 'Blocking on', href: '#privacy' },
		{ symbol: 'lock', label: 'HTTPS only', href: '#privacy' },
		{ symbol: 'split', label: 'Split view', href: '#browsing' },
		{ symbol: 'globe', label: 'WebKit', href: '#browsing' }
	] as const);

	// The stroke settles in from a little larger, as the app's does.
	function strokeIn(_: Element) {
		const curve = motion.stroke();
		return {
			duration: curve.duration,
			css: (t: number) => {
				const e = curve.easing(t);
				return `opacity: calc(var(--stroke-strength) * ${e}); transform: scale(${1.06 - 0.06 * e})`;
			}
		};
	}

	function strokeOut(_: Element) {
		const curve = motion.stroke();
		return { duration: curve.duration * 0.6, easing: curve.easing, css: (t: number) => `opacity: calc(var(--stroke-strength) * ${t})` };
	}

	const rise = motion.rise();
</script>

<section
	id="top"
	class="start"
	bind:clientWidth={width}
	bind:clientHeight={height}
	style:--rise={rise.css}
	style:--rise-duration={`${rise.duration}ms`}
>
	<div class="paper" aria-hidden="true">
		<div class="grain"></div>
		{#key site.section}
			<img
				class="stroke"
				src={section.stroke}
				alt=""
				style:left={`${stroke.left}px`}
				style:top={`${stroke.top}px`}
				style:width={`${stroke.width}px`}
				style:height={`${stroke.height}px`}
				in:strokeIn
				out:strokeOut
			/>
		{/key}
	</div>

	<div class="content">
		<div class="header rise">
			<div class="symbol"><Symbol name={section.symbol} size={22} /></div>
			<div>
				<h1>Frame</h1>
				<p class="meta">Alpha {latest.version} · {requirement}</p>
			</div>
		</div>

		<p class="pitch rise" style:--delay="40ms">
			A small, private browser for the Mac. Ads and trackers are blocked from the first page.
		</p>

		<a class="field rise" href={latest.page} style:--delay="80ms">
			<Symbol name="download" size={18} />
			<span class="label">Download the alpha</span>
			<span class="keys"><kbd>DMG</kbd><kbd>{latest.size}</kbd></span>
		</a>

		<div class="saved rise" style:--delay="120ms">
			<div class="saved-header">
				<h2>In every section</h2>
				<div class="switch" role="radiogroup" aria-label="Section">
					<span class="hint">{section.name}</span>
					{#each sections as each, i (each.name)}
						<button
							class="mini-dot"
							class:current={i === site.section}
							role="radio"
							aria-checked={i === site.section}
							aria-label={each.name}
							title={each.name}
							onclick={() => selectSection(i)}
						></button>
					{/each}
				</div>
			</div>
			<ul class="tiles">
				{#each tiles as tile (tile.label)}
					<li>
						<a href={tile.href}>
							<span class="tile"><Symbol name={tile.symbol} size={22} /></span>
							<span class="tile-label">{tile.label}</span>
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<style>
	.start {
		position: relative;
		min-height: clamp(640px, calc(100svh - 2 * var(--gap)), 960px);
		display: grid;
		place-items: center;
		overflow: hidden;
		color: var(--start-title);
		/* The design centres the content 20 above the middle. */
		padding: 96px 24px 136px;
	}

	.paper {
		position: absolute;
		inset: 0;
		background: radial-gradient(ellipse 75% 65% at 50% 42%, var(--paper-middle) 0%, var(--paper-edge) 72%);
		transition: background 0.5s var(--ease);
	}

	.grain {
		position: absolute;
		inset: 0;
		background: var(--grain) repeat;
		background-size: 128px 128px;
	}

	.stroke {
		position: absolute;
		max-width: none;
		opacity: var(--stroke-strength);
		user-select: none;
		pointer-events: none;
		animation: stroke-in 0.5s var(--ease) both;
	}

	@keyframes stroke-in {
		from {
			opacity: 0;
			transform: scale(1.06);
		}
	}

	.content {
		position: relative;
		width: min(740px, 100%);
	}

	.rise {
		animation: rise var(--rise-duration) var(--rise) both;
		animation-delay: var(--delay, 0ms);
	}

	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(12px);
		}
	}

	.header {
		display: flex;
		align-items: center;
		gap: 14px;
	}

	.symbol {
		display: grid;
		place-items: center;
		width: 56px;
		height: 56px;
		border-radius: 14px;
		color: var(--tint);
		background: color-mix(in srgb, var(--tint) 20%, transparent);
		transition:
			color 0.3s var(--ease),
			background-color 0.3s var(--ease);
	}

	h1 {
		font-size: clamp(40px, 6vw, 56px);
		font-weight: 600;
		letter-spacing: -0.023em;
		line-height: 1;
	}

	.meta {
		margin-top: 6px;
		font-size: 13px;
		color: color-mix(in srgb, var(--start-title) 62%, transparent);
	}

	.pitch {
		margin-top: 22px;
		font-size: clamp(18px, 2.1vw, 21px);
		line-height: 1.4;
		max-width: 600px;
		color: color-mix(in srgb, var(--start-title) 82%, transparent);
	}

	.field {
		display: flex;
		align-items: center;
		gap: 12px;
		height: 52px;
		margin-top: 30px;
		padding: 0 14px 0 18px;
		border-radius: 18px;
		font-size: 16px;
		color: var(--start-title);
		text-decoration: none;
		background: var(--start-field);
		-webkit-backdrop-filter: blur(20px);
		backdrop-filter: blur(20px);
		box-shadow:
			inset 0 0 0 1px var(--start-border),
			0 8px 24px var(--start-shadow);
		transition:
			box-shadow 0.15s var(--ease),
			transform 0.15s var(--ease);
	}

	.field:hover {
		box-shadow:
			inset 0 0 0 1px color-mix(in srgb, var(--tint) 70%, transparent),
			0 0 0 3px color-mix(in srgb, var(--tint) 25%, transparent),
			0 8px 24px var(--start-shadow);
	}

	.field .label {
		flex: 1;
	}

	.saved {
		margin-top: 30px;
	}

	.saved-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		margin-bottom: 12px;
	}

	h2 {
		font-size: 15px;
		font-weight: 600;
	}

	.switch {
		display: flex;
		align-items: center;
		gap: 2px;
	}

	.hint {
		font-size: 12px;
		margin-right: 8px;
		color: color-mix(in srgb, var(--start-title) 62%, transparent);
	}

	.mini-dot {
		all: unset;
		width: 6px;
		height: 6px;
		margin: 8px 2.5px;
		border-radius: 3px;
		background: color-mix(in srgb, var(--start-title) 30%, transparent);
		cursor: pointer;
		transition:
			width 0.3s var(--ease),
			background-color 0.2s var(--ease);
	}

	.mini-dot:hover {
		background: color-mix(in srgb, var(--start-title) 64%, transparent);
	}

	.mini-dot.current {
		width: 14px;
		background: var(--tint);
	}

	.mini-dot:focus-visible {
		outline: 2px solid var(--tint);
		outline-offset: 3px;
	}

	.tiles {
		list-style: none;
		margin: 0 -4px;
		padding: 0;
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.tiles a {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		width: 92px;
		padding: 4px 0;
		text-decoration: none;
	}

	.tile {
		display: grid;
		place-items: center;
		width: 72px;
		height: 72px;
		border-radius: 16px;
		color: var(--start-title);
		background: var(--start-field);
		box-shadow:
			inset 0 0 0 1px var(--start-border),
			0 4px 14px var(--start-shadow);
		transition: transform 0.15s var(--ease);
	}

	.tiles a:hover .tile {
		transform: translateY(-2px);
	}

	.tile-label {
		font-size: 12px;
		color: color-mix(in srgb, var(--start-title) 78%, transparent);
	}

	@media (max-width: 759px) {
		.start {
			padding: 88px 20px 64px;
		}
		.field .keys {
			display: none;
		}
	}
</style>
