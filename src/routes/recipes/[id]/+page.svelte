<script lang="ts">
	import PageShell from '#lib/components/PageShell.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	let r = $derived(data.recipe);

	// Tick off ingredients and steps while cooking (not saved, just on this screen).
	let checkedIngredients = $state<Record<number, boolean>>({});
	let doneSteps = $state<Record<number, boolean>>({});
	let confirmingDelete = $state(false);

	const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
</script>

<svelte:head>
	<title>{r.title} · Cookbook</title>
</svelte:head>

<PageShell narrow>
	<a href="/recipes" class="text-sm text-slate-500 hover:text-slate-300">&larr; Cookbook</a>

	<header class="mt-3">
		<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">{r.title}</h1>
		{#if r.description}
			<p class="mt-2 text-slate-300">{r.description}</p>
		{/if}

		<div class="mt-5 flex flex-wrap gap-2 text-sm">
			{#if r.prepMinutes}
				<span class="rounded-full bg-white/[0.05] px-3 py-1 ring-1 ring-white/[0.08]">
					Prep {r.prepMinutes} min
				</span>
			{/if}
			{#if r.cookMinutes}
				<span class="rounded-full bg-white/[0.05] px-3 py-1 ring-1 ring-white/[0.08]">
					Cook {r.cookMinutes} min
				</span>
			{/if}
			{#if r.servings}
				<span class="rounded-full bg-white/[0.05] px-3 py-1 ring-1 ring-white/[0.08]">
					Serves {r.servings}
				</span>
			{/if}
			{#each r.tags as t (t)}
				<span class="rounded-full bg-amber-400/10 px-3 py-1 text-amber-200/80">{t}</span>
			{/each}
		</div>
	</header>

	<section class="mt-10">
		<h2 class="text-lg font-semibold">Ingredients</h2>
		<ul class="mt-3 space-y-1">
			{#each r.ingredients as ingredient, i (i)}
				<li>
					<label
						class="flex cursor-pointer items-start gap-3 rounded-lg px-2 py-1.5 hover:bg-white/[0.03]"
					>
						<input
							type="checkbox"
							bind:checked={checkedIngredients[i]}
							class="mt-1 size-4 accent-emerald-400"
						/>
						<span class={checkedIngredients[i] ? 'text-slate-500 line-through' : 'text-slate-200'}>
							{ingredient}
						</span>
					</label>
				</li>
			{/each}
		</ul>
	</section>

	<section class="mt-10">
		<h2 class="text-lg font-semibold">Steps</h2>
		<ol class="mt-3 space-y-3">
			{#each r.steps as step, i (i)}
				<li>
					<button
						onclick={() => (doneSteps[i] = !doneSteps[i])}
						class="flex w-full gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 text-left transition hover:bg-white/[0.04]"
					>
						<span
							class={[
								'grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold',
								doneSteps[i] ? 'bg-emerald-400 text-slate-950' : 'bg-white/[0.08] text-slate-300'
							]}
						>
							{i + 1}
						</span>
						<span class={doneSteps[i] ? 'text-slate-500' : 'text-slate-200'}>{step}</span>
					</button>
				</li>
			{/each}
		</ol>
		<p class="mt-2 text-xs text-slate-600">Tap a step to mark it done.</p>
	</section>

	{#if r.notes}
		<section class="mt-10">
			<h2 class="text-lg font-semibold">Notes</h2>
			<p class="mt-2 whitespace-pre-line text-slate-300">{r.notes}</p>
		</section>
	{/if}

	<footer class="mt-12 border-t border-white/[0.06] pt-6 text-sm text-slate-500">
		<p>
			{#if r.author}Added by {r.author} on{:else}Added{/if}
			{dateFormat.format(r.createdAt)}{#if r.source}. Source: {r.source}{/if}
		</p>

		{#if data.user}
			<div class="mt-5 flex flex-wrap items-center gap-3">
				<a
					href="/recipes/{r.id}/edit"
					class="rounded-xl bg-white/[0.06] px-4 py-2 text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
				>
					Edit
				</a>
				{#if confirmingDelete}
					<form method="post" action="?/delete" class="flex items-center gap-3">
						<span class="text-rose-300">Delete this recipe for good?</span>
						<button
							class="rounded-xl bg-rose-500 px-4 py-2 font-medium text-white transition hover:bg-rose-400"
						>
							Yes, delete
						</button>
						<button
							type="button"
							onclick={() => (confirmingDelete = false)}
							class="px-2 py-2 text-slate-400 hover:text-white"
						>
							Keep it
						</button>
					</form>
				{:else}
					<button
						onclick={() => (confirmingDelete = true)}
						class="rounded-xl px-4 py-2 text-rose-300/80 transition hover:bg-rose-400/10 hover:text-rose-300"
					>
						Delete
					</button>
				{/if}
			</div>
		{/if}
	</footer>
</PageShell>
