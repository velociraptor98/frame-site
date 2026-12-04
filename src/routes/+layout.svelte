<script lang="ts">
	import '../app.css';
	import Rail from '#lib/components/Rail.svelte';
	import Toolbar from '#lib/components/Toolbar.svelte';
	import { site } from '#lib/state.svelte.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<!-- Laid out as a Frame window: the rail, then the page with rounded corners and the toolbar over it. -->
<div class="window" data-section={site.section}>
	<Rail />
	<main class="page">
		{@render children()}
	</main>
	<div class="frame" aria-hidden="true"></div>
	<Toolbar />
</div>

<style>
	.window {
		min-height: 100svh;
	}

	.page {
		margin: var(--gap) var(--gap) var(--gap) var(--page-x);
		border-radius: var(--page-radius);
		background: var(--page);
		overflow: clip;
	}

	/* The window around the page stays put while the page scrolls under its corners. */
	.frame {
		position: fixed;
		z-index: 10;
		inset: var(--gap) var(--gap) var(--gap) var(--page-x);
		border-radius: var(--page-radius);
		box-shadow:
			0 0 0 100vmax var(--window),
			inset 0 0 0 1px rgb(var(--over) / 0.06);
		pointer-events: none;
	}

	@media (max-width: 759px) {
		.window {
			--page-x: var(--gap);
		}
	}
</style>
