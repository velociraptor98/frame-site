<script lang="ts" module>
	import type { SymbolName } from '../sections';

	// The section symbols and the bookmark are the app's `SymbolShape`, on its 16-point box; the
	// rest are drawn the same way.
	const paths: Record<SymbolName, string> = {
		house: 'M3 7.5 8 3.2 13 7.5V13H9.6V9.8H6.4V13H3Z',
		briefcase:
			'M4.3 5h7.4a1.8 1.8 0 0 1 1.8 1.8v4.4a1.8 1.8 0 0 1-1.8 1.8H4.3a1.8 1.8 0 0 1-1.8-1.8V6.8A1.8 1.8 0 0 1 4.3 5ZM6 5V3.8h4V5M2.5 8.5h11',
		book: 'M8 4.2C6.6 3.3 4.6 3 2.8 3.2v9.2c1.8-.2 3.8.1 5.2 1 1.4-.9 3.4-1.2 5.2-1V3.2c-1.8-.2-3.8.1-5.2 1ZM8 4.2v9.2',
		leaf: 'M3.5 12.5C3.5 6.5 7 3.5 13 3.5 13 9.5 10 13 4 13ZM3.5 12.5 9 7',
		bookmark: 'M4 2.2h8v11.6l-4-3-4 3Z',
		shield: 'M8 2.2 13 4v3.8c0 3-2.1 5.1-5 6.1-2.9-1-5-3.1-5-6.1V4Z',
		lock: 'M5.4 7.2h5.2a1.4 1.4 0 0 1 1.4 1.4v3.2a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 11.8V8.6a1.4 1.4 0 0 1 1.4-1.4ZM5.8 7.2V5.4a2.2 2.2 0 0 1 4.4 0v1.8',
		sparkle: 'M8 2.5c.6 3.3 2.2 4.9 5.5 5.5-3.3.6-4.9 2.2-5.5 5.5-.6-3.3-2.2-4.9-5.5-5.5 3.3-.6 4.9-2.2 5.5-5.5Z',
		gauge: 'M2.9 11.6a5.4 5.4 0 1 1 10.2 0M8 9.4l2.6-3',
		download: 'M8 2.8v7.4M4.8 7.2 8 10.4l3.2-3.2M3.5 13.2h9',
		globe: 'M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM2.5 8h11M8 2.5c-1.6 1.6-2.3 3.4-2.3 5.5s.7 3.9 2.3 5.5c1.6-1.6 2.3-3.4 2.3-5.5S9.6 4.1 8 2.5Z',
		search: 'M7 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8ZM10 10l3.3 3.3',
		split: 'M4.3 3h7.4a1.8 1.8 0 0 1 1.8 1.8v6.4a1.8 1.8 0 0 1-1.8 1.8H4.3a1.8 1.8 0 0 1-1.8-1.8V4.8A1.8 1.8 0 0 1 4.3 3ZM8 3v10',
		clock: 'M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM8 5v3.2l2.2 1.4',
		back: 'M10 3.5 5.5 8l4.5 4.5',
		forward: 'M6 3.5 10.5 8 6 12.5',
		reload: 'M12.6 8.6A4.7 4.7 0 1 1 11.2 4.6M11.6 2.4v2.7H8.9',
		plus: 'M8 3.5v9M3.5 8h9',
		arrow: 'M8 12.5V3.8M4.4 7.2 8 3.6l3.6 3.6'
	};
</script>

<script lang="ts">
	interface Props {
		name: SymbolName;
		size?: number;
		filled?: boolean;
	}

	let { name, size = 16, filled = false }: Props = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 16 16"
	fill={filled ? 'currentColor' : 'none'}
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d={paths[name]} />
</svg>
