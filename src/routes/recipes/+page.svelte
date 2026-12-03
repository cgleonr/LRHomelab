<script lang="ts">
	import { flip } from 'svelte/animate';
	import { scale } from 'svelte/transition';
	import PageShell from '#lib/components/PageShell.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let query = $state('');
	let tag: string | null = $state(null);

	// Every tag in use, most common first.
	let allTags = $derived.by(() => {
		const counts = new Map<string, number>();
		for (const r of data.recipes) for (const t of r.tags) counts.set(t, (counts.get(t) ?? 0) + 1);
		return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([t]) => t);
	});

	let visible = $derived.by(() => {
		const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
		return data.recipes.filter((r) => {
			if (tag && !r.tags.includes(tag)) return false;
			const haystack = [r.title, r.description, r.author ?? '', ...r.tags].join(' ').toLowerCase();
			return words.every((w) => haystack.includes(w));
		});
	});

	const totalTime = (r: { prepMinutes: number | null; cookMinutes: number | null }) =>
		(r.prepMinutes ?? 0) + (r.cookMinutes ?? 0);
</script>

<svelte:head>
	<title>Cookbook · LRHome</title>
</svelte:head>

<PageShell>
	<a href="/" class="text-sm text-slate-500 hover:text-slate-300">&larr; LRHome</a>

	<header class="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
		<div>
			<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">Cookbook</h1>
			<p class="text-sm text-slate-400">
				The family's recipes, {data.recipes.length}
				{data.recipes.length === 1 ? 'recipe' : 'recipes'} so far.
			</p>
		</div>
		{#if data.user}
			<a
				href="/recipes/new"
				class="inline-flex items-center gap-2 self-start rounded-xl bg-white px-4 py-2 font-semibold text-slate-950 transition hover:bg-slate-200 sm:self-auto"
			>
				<span class="text-lg leading-none">+</span> Add recipe
			</a>
		{/if}
	</header>

	{#if data.recipes.length > 0}
		<input
			bind:value={query}
			type="search"
			placeholder="Search recipes, tags or who added them"
			aria-label="Search recipes"
			class="mt-8 w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 text-white placeholder-slate-500 outline-none focus:border-amber-400/50 focus:ring-4 focus:ring-amber-400/10"
		/>

		{#if allTags.length > 0}
			<nav class="mt-4 flex flex-wrap gap-2" aria-label="Tags">
				{#each [null, ...allTags] as t (t ?? '__all')}
					<button
						onclick={() => (tag = t)}
						aria-pressed={tag === t}
						class={[
							'rounded-full px-3.5 py-1 text-sm transition',
							tag === t
								? 'bg-white text-slate-950'
								: 'bg-white/[0.04] text-slate-300 ring-1 ring-white/[0.08] hover:bg-white/[0.08]'
						]}
					>
						{t ?? 'All'}
					</button>
				{/each}
			</nav>
		{/if}

		{#if visible.length > 0}
			<div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each visible as r (r.id)}
					<a
						href="/recipes/{r.id}"
						animate:flip={{ duration: 250 }}
						in:scale={{ start: 0.96, duration: 200 }}
						class="group flex flex-col rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5 transition hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.06]"
					>
						<h2 class="font-semibold tracking-tight text-white">{r.title}</h2>
						{#if r.description}
							<p class="mt-1 line-clamp-2 text-sm text-slate-400">{r.description}</p>
						{/if}
						<div
							class="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs text-slate-500"
						>
							{#if totalTime(r) > 0}<span>{totalTime(r)} min</span>{/if}
							{#if r.servings}<span>Serves {r.servings}</span>{/if}
							{#if r.author}<span>by {r.author}</span>{/if}
						</div>
						{#if r.tags.length > 0}
							<div class="mt-3 flex flex-wrap gap-1.5">
								{#each r.tags as t (t)}
									<span
										class="rounded-full bg-amber-400/10 px-2 py-0.5 text-[11px] text-amber-200/80"
									>
										{t}
									</span>
								{/each}
							</div>
						{/if}
					</a>
				{/each}
			</div>
		{:else}
			<p class="mt-10 text-center text-slate-400">No recipes match that search.</p>
		{/if}
	{:else}
		<div class="mt-10 rounded-2xl border border-dashed border-white/10 px-6 py-16 text-center">
			<p class="text-lg font-medium text-white">No recipes yet</p>
			<p class="mt-1 text-sm text-slate-400">
				{data.user ? 'Add the first one.' : 'Sign in to add the first one.'}
			</p>
		</div>
	{/if}
</PageShell>
