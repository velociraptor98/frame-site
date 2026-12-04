<script lang="ts">
	import { onMount } from 'svelte';
	import FeatureCard from '#lib/components/FeatureCard.svelte';
	import Keys from '#lib/components/Keys.svelte';
	import StartPage from '#lib/components/StartPage.svelte';
	import Symbol from '#lib/components/Symbol.svelte';
	import ToolbarDemo from '#lib/components/ToolbarDemo.svelte';
	import {
		alsoBrowsing,
		browsing,
		latest,
		notYet,
		openingSteps,
		privacy,
		requirement
	} from '#lib/content.ts';
	import { parts } from '#lib/sections.ts';
	import { site } from '#lib/state.svelte.ts';

	const description =
		'A small, private browser for the Mac. Ads and trackers are blocked from the first page.';

	const shots = [
		{ src: '/shots/start-page.webp', alt: 'A section’s start page, with its saved tabs', caption: 'Start page' },
		{ src: '/shots/split-view.webp', alt: 'Two tabs side by side in a split', caption: 'Split view' },
		{ src: '/shots/web-inspector.webp', alt: 'Web Inspector attached under a page', caption: 'Web Inspector' }
	];

	// The rail's highlight follows the part of the page in the middle of the window.
	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) if (entry.isIntersecting) site.part = entry.target.id;
			},
			{ rootMargin: '-45% 0px -50% 0px' }
		);
		for (const part of parts) {
			const element = document.getElementById(part.id);
			if (element) observer.observe(element);
		}
		return () => observer.disconnect();
	});
</script>

<svelte:head>
	<title>Frame · A small, private browser for macOS</title>
	<meta name="description" content={description} />
	<meta property="og:title" content="Frame" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="/og.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<StartPage />

<div class="hero-shot">
	<img
		src="/shots/browsing.webp"
		alt="Frame showing a Wikipedia article, with the tab rail on the left and the toolbar down from the top edge"
		width="1440"
		height="900"
		fetchpriority="high"
	/>
</div>

<section id="browsing" class="part">
	<header class="intro">
		<p class="eyebrow">Browsing</p>
		<h2 class="heading">Out of the way until you want it.</h2>
		<p class="lede">Tabs live in a slim rail. Everything else stays tucked away, so the page gets the whole window.</p>
	</header>

	<div class="grid">
		{#each browsing as feature (feature.title)}
			<FeatureCard {feature} />
		{/each}
	</div>

	<ul class="rows">
		{#each alsoBrowsing as feature (feature.title)}
			<li>
				<span class="row-icon"><Symbol name={feature.symbol} size={14} /></span>
				<span><strong>{feature.title}</strong> {feature.text}</span>
				{#if feature.keys}<Keys sets={feature.keys} />{/if}
			</li>
		{/each}
	</ul>

	<div class="shots">
		{#each shots as shot (shot.src)}
			<figure>
				<a href={shot.src} target="_blank" rel="noopener">
					<img src={shot.src} alt={shot.alt} width="1440" height="900" loading="lazy" />
				</a>
				<figcaption>{shot.caption}</figcaption>
			</figure>
		{/each}
	</div>
</section>

<section id="privacy" class="part">
	<div class="split">
		<header class="intro">
			<p class="eyebrow">Privacy and security</p>
			<h2 class="heading">Private without trying.</h2>
			<p class="lede">Blocking is on from the first page. Nothing to install, nothing to set up.</p>
		</header>
		<ToolbarDemo />
	</div>

	<div class="grid">
		{#each privacy as feature (feature.title)}
			<FeatureCard {feature} />
		{/each}
		<article class="private">
			<span class="private-icon"><Symbol name="lock" size={16} /></span>
			<div class="private-text">
				<h3>Private windows</h3>
				<p>Close the window and it’s all gone: history, cookies, tabs.</p>
			</div>
			<Keys sets={[['⇧', '⌘', 'N']]} />
		</article>
	</div>
</section>

<section id="alpha" class="part">
	<div class="release">
		<img class="release-icon" src="/icon.png" alt="" width="88" height="88" />
		<div class="release-text">
			<p class="eyebrow">Alpha</p>
			<h2 class="heading">Frame {latest.version}</h2>
			<p class="release-meta">{latest.size} · {requirement} · Apple silicon and Intel</p>
		</div>
		<a class="download" href={latest.page}>
			<Symbol name="download" size={16} />
			Download
		</a>
	</div>

	<div class="alpha-notes">
		<div>
			<h3>First launch</h3>
			<p class="note before">This build isn’t notarized yet, so macOS needs a nudge the first time.</p>
			<ol>
				{#each openingSteps as step, i (i)}<li>{step}</li>{/each}
			</ol>
		</div>
		<div>
			<h3>Not there yet</h3>
			<ul>
				{#each notYet as item (item)}<li>{item}</li>{/each}
			</ul>
			<p class="note">It’s early, so expect a few rough edges.</p>
		</div>
	</div>
</section>

<footer class="footer">
	<div class="footer-brand">
		<img src="/icon.png" alt="" width="20" height="20" />
		<strong>Frame</strong>
		<span>A small, private browser for the Mac.</span>
	</div>
	<span>Built on WebKit</span>
</footer>

<style>
	.hero-shot {
		position: relative;
		z-index: 1;
		max-width: 1120px;
		margin: -96px auto 0;
		padding: 0 24px;
	}

	.hero-shot img {
		width: 100%;
		height: auto;
		border-radius: 12px;
		box-shadow:
			0 0 0 1px rgb(var(--over) / 0.1),
			0 30px 80px rgb(0 0 0 / 0.45);
	}

	.part {
		max-width: 1120px;
		margin: 0 auto;
		padding: 120px 24px 0;
	}

	.intro {
		margin-bottom: 40px;
	}

	.eyebrow {
		font-size: 13px;
		font-weight: 600;
		color: var(--tint);
		margin-bottom: 10px;
		transition: color 0.3s var(--ease);
	}

	.heading {
		margin-bottom: 14px;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
		gap: 12px;
	}

	.rows {
		list-style: none;
		margin: 28px 0 0;
		padding: 0;
		border-radius: var(--rail-radius);
		box-shadow: inset 0 0 0 1px rgb(var(--over) / 0.08);
	}

	.rows li {
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 12px 16px;
		font-size: 14px;
		color: var(--secondary);
	}

	.rows li + li {
		border-top: 1px solid rgb(var(--over) / 0.06);
	}

	.rows li > span:nth-child(2) {
		flex: 1;
	}

	.rows strong {
		color: var(--text);
		font-weight: 600;
	}

	.row-icon {
		display: grid;
		place-items: center;
		width: 26px;
		height: 26px;
		border-radius: 7px;
		color: var(--control);
		background: rgb(var(--over) / 0.06);
		flex: none;
	}

	.shots {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
		gap: 20px;
		margin-top: 48px;
	}

	.shots figure {
		margin: 0;
	}

	.shots img {
		width: 100%;
		height: auto;
		border-radius: 10px;
		box-shadow:
			0 0 0 1px rgb(var(--over) / 0.1),
			0 12px 32px rgb(0 0 0 / 0.3);
		transition: transform 0.15s var(--ease);
	}

	.shots a:hover img {
		transform: translateY(-2px);
	}

	.shots figcaption {
		margin-top: 10px;
		font-size: 13px;
		color: var(--secondary);
	}

	.split {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
		gap: 48px;
		align-items: start;
		margin-bottom: 40px;
	}

	.split .intro {
		margin-bottom: 0;
	}

	.private {
		grid-column: 1 / -1;
		display: flex;
		align-items: center;
		gap: 16px;
		padding: 18px 20px;
		border-radius: var(--rail-radius);
		background: color-mix(in srgb, var(--private-window) 55%, transparent);
		box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--private) 35%, transparent);
	}

	.private-text {
		flex: 1;
	}

	.private-icon {
		display: grid;
		place-items: center;
		flex: none;
		width: 32px;
		height: 32px;
		border-radius: 9px;
		color: var(--private);
		background: color-mix(in srgb, var(--private) 18%, transparent);
	}

	.private h3 {
		font-size: 15px;
		font-weight: 600;
		margin-bottom: 4px;
	}

	.private p {
		font-size: 14px;
		color: var(--secondary);
	}

	.note {
		margin-top: 12px;
		font-size: 13px;
		color: var(--secondary);
	}

	.note.before {
		margin: 0 0 12px;
	}

	.release {
		display: flex;
		align-items: center;
		gap: 24px;
		padding: 28px;
		border-radius: 20px;
		background: radial-gradient(ellipse 80% 120% at 30% 0%, var(--paper-middle), var(--paper-edge));
		box-shadow: inset 0 0 0 1px var(--start-border);
		color: var(--start-title);
	}

	.release-icon {
		flex: none;
		filter: drop-shadow(0 8px 18px rgb(0 0 0 / 0.35));
	}

	.release-text {
		flex: 1;
	}

	.release .heading {
		margin-bottom: 6px;
	}

	.release-meta {
		font-size: 14px;
		color: color-mix(in srgb, var(--start-title) 62%, transparent);
	}

	.download {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		height: 44px;
		padding: 0 22px;
		border-radius: 999px;
		font-size: 15px;
		font-weight: 600;
		color: #fff;
		text-decoration: none;
		background: var(--tint);
		box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.14);
		transition:
			background-color 0.3s var(--ease),
			filter 0.08s var(--ease);
	}

	.download:hover {
		filter: brightness(1.1);
	}

	.alpha-notes {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
		gap: 40px;
		margin-top: 36px;
		padding: 0 4px;
	}

	.alpha-notes h3 {
		font-size: 15px;
		font-weight: 600;
		margin-bottom: 12px;
	}

	.alpha-notes ol,
	.alpha-notes ul {
		margin: 0;
		padding-left: 20px;
		color: var(--secondary);
		font-size: 14px;
	}

	.alpha-notes li + li {
		margin-top: 8px;
	}

	.alpha-notes li::marker {
		color: var(--tint);
	}

	.footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		max-width: 1120px;
		margin: 120px auto 0;
		padding: 24px 24px 40px;
		border-top: 1px solid rgb(var(--over) / 0.06);
		font-size: 13px;
		color: var(--secondary);
	}

	.footer-brand {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.footer-brand img {
		border-radius: 4px;
	}

	.footer strong {
		color: var(--text);
	}

	@media (max-width: 860px) {
		.split {
			grid-template-columns: 1fr;
			gap: 32px;
		}
	}

	@media (max-width: 759px) {
		.private {
			flex-wrap: wrap;
		}
		.hero-shot {
			margin-top: -32px;
			padding: 0 16px;
		}
		.part {
			padding: 88px 16px 0;
		}
		.release {
			flex-direction: column;
			align-items: flex-start;
		}
		.rows li {
			flex-wrap: wrap;
		}
	}
</style>
