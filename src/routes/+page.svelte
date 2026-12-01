<script lang="ts">
	import { apps } from '#lib/catalog';
	import AppTile from '#lib/components/AppTile.svelte';
</script>

<main class="min-h-screen bg-slate-950 p-8 text-slate-100">
	<h1 class="mb-6 text-3xl font-bold">LRHome</h1>
	<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
		{#each apps as app (app.id)}
			<AppTile {app} />
		{/each}
	</div>
</main>
