<script lang="ts">
	import { onMount } from 'svelte';
	import { latest } from '../content';
	import { motion } from '../motion';
	import { parts } from '../sections';
	import { site } from '../state.svelte';
	import Symbol from './Symbol.svelte';

	// As in the app, the toolbar comes down when the pointer reaches the top edge. It's also there
	// at the top of the page and while scrolling back up, and goes away while reading on.
	let atTop = $state(true);
	let scrollingUp = $state(false);
	let nearEdge = $state(false);
	let focused = $state(false);

	const shown = $derived(atTop || scrollingUp || nearEdge || focused);
	const curve = $derived(shown ? motion.toolbarIn() : motion.toolbarOut());
	const title = $derived(parts.find((part) => part.id === site.part)?.title ?? 'Frame');

	onMount(() => {
		let lastY = scrollY;
		const scroll = () => {
			atTop = scrollY < 80;
			if (Math.abs(scrollY - lastY) > 6) scrollingUp = scrollY < lastY;
			lastY = scrollY;
		};
		// Once down, it stays while the pointer is over it.
		const move = (event: PointerEvent) => {
			if (event.pointerType === 'mouse') nearEdge = event.clientY < (shown ? 88 : 24);
		};
		addEventListener('scroll', scroll, { passive: true });
		addEventListener('pointermove', move, { passive: true });
		scroll();
		return () => {
			removeEventListener('scroll', scroll);
			removeEventListener('pointermove', move);
		};
	});
</script>

<header
	class="toolbar floating"
	class:hidden={!shown}
	style:transition={`transform ${curve.duration}ms ${curve.css}, opacity ${shown ? 120 : curve.duration}ms var(--ease)`}
	onfocusin={() => (focused = true)}
	onfocusout={() => (focused = false)}
>
	<a class="brand" href="#top">
		<img src="/icon.png" alt="" width="22" height="22" />
		<span>Frame</span>
	</a>

	<a class="address capsule" href="#top" aria-label="Back to the top">
		<Symbol name="lock" size={12} />
		<span class="where">frame</span>
		<span class="slash">/</span>
		<span class="title">{title}</span>
	</a>

	<a class="get capsule" href="#alpha">
		<Symbol name="download" size={14} />
		<span>Alpha {latest.version}</span>
	</a>
</header>

<style>
	.toolbar {
		--fill: var(--toolbar);
		position: fixed;
		z-index: 30;
		top: calc(var(--gap) + 10px);
		left: calc(var(--page-x) + 10px);
		right: calc(var(--gap) + 10px);
		height: var(--toolbar-height);
		border-radius: var(--toolbar-radius);
		display: grid;
		grid-template-columns: 1fr minmax(0, 480px) 1fr;
		align-items: center;
		gap: 12px;
		padding: 0 8px 0 14px;
	}

	.hidden {
		transform: translateY(-70px);
		opacity: 0;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 14px;
		font-weight: 600;
		text-decoration: none;
		justify-self: start;
	}

	.brand img {
		border-radius: 5px;
	}

	.address {
		justify-content: center;
		gap: 6px;
		padding: 0 16px;
		min-width: 0;
		font-size: 13px;
		color: var(--control);
		text-decoration: none;
		white-space: nowrap;
		transition: background-color 0.08s var(--ease);
	}

	.address:hover {
		background: rgb(var(--over) / 0.09);
	}

	.where {
		color: var(--text);
	}

	.slash {
		color: var(--disabled);
	}

	.title {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.get {
		justify-self: end;
		gap: 7px;
		padding: 0 14px;
		font-size: 13px;
		font-weight: 600;
		color: #fff;
		text-decoration: none;
		background: var(--tint);
		box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.14);
		transition:
			background-color 0.3s var(--ease),
			filter 0.08s var(--ease);
	}

	.get:hover {
		filter: brightness(1.1);
	}

	@media (max-width: 759px) {
		.toolbar {
			grid-template-columns: auto 1fr auto;
		}
		.brand span {
			display: none;
		}
	}

	@media (max-width: 420px) {
		.address .where,
		.address .slash {
			display: none;
		}
	}
</style>
