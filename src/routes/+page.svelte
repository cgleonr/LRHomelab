<script lang="ts">
	import { apps, categories, filterApps } from '#lib/catalog';
	import AppTile from '#lib/components/AppTile.svelte';

	let query = $state('');
	let category: string | null = $state(null);

	let visible = $derived(filterApps(apps, query, category));

	/** How many apps each category chip would show for the current search text. */
	function countFor(cat: string | null): number {
		return filterApps(apps, query, cat).length;
	}
</script>

<main class="min-h-screen bg-slate-950 p-8 text-slate-100">
	<h1 class="mb-6 text-3xl font-bold">LRHome</h1>

	<input
		type="search"
		bind:value={query}
		placeholder="Search apps"
		class="mb-4 w-full rounded-lg border border-slate-800 bg-slate-900 px-4 py-2"
	/>

	<div class="mb-6 flex flex-wrap gap-2">
		<button
			onclick={() => (category = null)}
			class={['rounded-full px-3 py-1 text-sm', category === null ? 'bg-emerald-600' : 'bg-slate-800']}
		>
			All ({countFor(null)})
		</button>
		{#each categories as cat (cat)}
			<button
				onclick={() => (category = cat)}
				class={['rounded-full px-3 py-1 text-sm', category === cat ? 'bg-emerald-600' : 'bg-slate-800']}
			>
				{cat} ({countFor(cat)})
			</button>
		{/each}
	</div>

	{#if visible.length > 0}
		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
			{#each visible as app (app.id)}
				<AppTile {app} />
			{/each}
		</div>
	{:else}
		<p class="text-slate-400">No apps match "{query}".</p>
	{/if}
</main>
