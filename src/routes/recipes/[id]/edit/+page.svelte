<script lang="ts">
	import PageShell from '#lib/components/PageShell.svelte';
	import RecipeForm from '#lib/components/RecipeForm.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Edit {data.title} · LRHome</title>
</svelte:head>

<PageShell narrow>
	<a href="/recipes/{data.id}" class="text-sm text-slate-500 hover:text-slate-300">
		&larr; {data.title}
	</a>
	<h1 class="mt-3 mb-8 text-3xl font-bold tracking-tight">Edit recipe</h1>
	<RecipeForm
		values={form?.values ?? data.values}
		error={form?.error}
		submitLabel="Save changes"
		cancelHref="/recipes/{data.id}"
	/>
</PageShell>
