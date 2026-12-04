<script lang="ts">
	/** Keys as the app shows them, ⌘ L. Several sets are joined by "to". */
	let { sets }: { sets: string[][] } = $props();
</script>

<span class="keys-group">
	{#each sets as keys, i (i)}
		{#if i > 0}<span class="to">{sets.length === 2 && keys.length > 1 ? 'to' : ''}</span>{/if}
		<kbd class="keys">
			{#each keys as key, j (j)}<kbd>{key}</kbd>{/each}
		</kbd>
	{/each}
</span>

<style>
	.keys-group {
		display: inline-flex;
		align-items: center;
		gap: 6px;
	}
	.keys {
		/* The outer kbd only groups. */
		all: unset;
		display: inline-flex;
		gap: 3px;
	}
	.to {
		font-size: 12px;
		color: var(--secondary);
	}
	.to:empty {
		display: none;
	}
</style>
