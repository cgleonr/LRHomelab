<script lang="ts">
	import PageShell from '#lib/components/PageShell.svelte';
	import RecipeForm from '#lib/components/RecipeForm.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Add recipe · LRHome</title>
</svelte:head>

<PageShell narrow>
	<a href="/recipes" class="text-sm text-slate-500 hover:text-slate-300">&larr; Cookbook</a>
	<h1 class="mt-3 mb-8 text-3xl font-bold tracking-tight">Add a recipe</h1>
	<RecipeForm
		values={form?.values}
		error={form?.error}
		submitLabel="Save recipe"
		cancelHref="/recipes"
	/>
</PageShell>
