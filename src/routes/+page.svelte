<script lang="ts">
	import { flip } from 'svelte/animate';
	import { fade, scale } from 'svelte/transition';
	import { apps, categories, filterApps } from '#lib/catalog.ts';
	import AppTile from '#lib/components/AppTile.svelte';

	let query = $state('');
	let category: string | null = $state(null);
	let searchInput: HTMLInputElement;

	let visible = $derived(filterApps(apps, query, category));

	/** How many apps each category chip would show for the current search text. */
	function countFor(cat: string | null): number {
		return filterApps(apps, query, cat).length;
	}

	const counts = {
		online: apps.filter((a) => a.status === 'online').length,
		offline: apps.filter((a) => a.status === 'offline').length,
		planned: apps.filter((a) => a.status === 'planned').length
	};

	// Press "/" anywhere to jump to search, Escape to clear it.
	function onKeydown(event: KeyboardEvent) {
		if (event.key === '/' && document.activeElement !== searchInput) {
			event.preventDefault();
			searchInput.focus();
		} else if (event.key === 'Escape' && document.activeElement === searchInput) {
			query = '';
			searchInput.blur();
		}
	}

	function resetFilters() {
		query = '';
		category = null;
	}
</script>

<svelte:head>
	<title>LRHome</title>
</svelte:head>

<svelte:window onkeydown={onKeydown} />

<div class="relative min-h-screen overflow-hidden bg-[#070a13] text-slate-100">
	<!-- Background glow and grid -->
	<div aria-hidden="true" class="pointer-events-none absolute inset-0">
		<div
			class="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]"
		></div>
		<div
			class="absolute top-40 -right-40 h-[400px] w-[500px] rounded-full bg-indigo-500/10 blur-[120px]"
		></div>
		<div
			class="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)] bg-[size:48px_48px]"
		></div>
	</div>

	<main class="relative mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20">
		<!-- Header -->
		<header class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
			<div class="flex items-center gap-4">
				<div
					class="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 text-lg font-black text-slate-950 shadow-lg shadow-emerald-500/20"
				>
					LR
				</div>
				<div>
					<h1 class="text-3xl font-bold tracking-tight sm:text-4xl">LRHome</h1>
					<p class="text-sm text-slate-400">Everything running in the homelab, in one place.</p>
				</div>
			</div>

			<div class="flex flex-wrap gap-2 text-xs font-medium">
				<span
					class="rounded-full bg-emerald-400/10 px-3 py-1 text-emerald-300 ring-1 ring-emerald-400/20"
				>
					{counts.online} online
				</span>
				<span class="rounded-full bg-rose-400/10 px-3 py-1 text-rose-300 ring-1 ring-rose-400/20">
					{counts.offline} offline
				</span>
				<span
					class="rounded-full bg-slate-400/10 px-3 py-1 text-slate-300 ring-1 ring-slate-400/20"
				>
					{counts.planned} planned
				</span>
			</div>
		</header>

		<!-- Search -->
		<div class="relative mt-10">
			<svg
				class="pointer-events-none absolute top-1/2 left-4 z-10 size-5 -translate-y-1/2 text-slate-500"
				viewBox="0 0 20 20"
				fill="currentColor"
				aria-hidden="true"
			>
				<path
					fill-rule="evenodd"
					d="M9 3.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11ZM2 9a7 7 0 1 1 12.45 4.39l3.08 3.08a.75.75 0 1 1-1.06 1.06l-3.08-3.08A7 7 0 0 1 2 9Z"
					clip-rule="evenodd"
				/>
			</svg>
			<input
				bind:this={searchInput}
				bind:value={query}
				type="search"
				placeholder="Search apps, categories or tags"
				aria-label="Search apps"
				class="w-full rounded-2xl border border-white/[0.08] bg-white/[0.04] py-3.5 pr-14 pl-12 text-base text-white placeholder-slate-500 backdrop-blur-sm transition outline-none focus:border-emerald-400/50 focus:bg-white/[0.06] focus:ring-4 focus:ring-emerald-400/10"
			/>
			<kbd
				class="absolute top-1/2 right-4 hidden -translate-y-1/2 rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-xs text-slate-400 sm:block"
			>
				/
			</kbd>
		</div>

		<!-- Categories -->
		<nav class="mt-5 flex flex-wrap gap-2" aria-label="Categories">
			{#each [null, ...categories] as cat (cat ?? '__all')}
				{@const active = category === cat}
				{@const count = countFor(cat)}
				<button
					onclick={() => (category = cat)}
					aria-pressed={active}
					class={[
						'inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition',
						active
							? 'bg-white text-slate-950 shadow-lg shadow-white/10'
							: 'bg-white/[0.04] text-slate-300 ring-1 ring-white/[0.08] hover:bg-white/[0.08] hover:text-white',
						!active && count === 0 && 'opacity-40'
					]}
				>
					{cat ?? 'All'}
					<span class={['text-xs', active ? 'text-slate-500' : 'text-slate-400']}>{count}</span>
				</button>
			{/each}
		</nav>

		<!-- Grid -->
		{#if visible.length > 0}
			<div class="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{#each visible as app (app.id)}
					<div animate:flip={{ duration: 250 }} in:scale={{ start: 0.96, duration: 200 }}>
						<AppTile {app} />
					</div>
				{/each}
			</div>
		{:else}
			<div
				in:fade={{ duration: 150 }}
				class="mt-8 rounded-2xl border border-dashed border-white/10 px-6 py-16 text-center"
			>
				<p class="text-lg font-medium text-white">No apps found</p>
				<p class="mt-1 text-sm text-slate-400">
					Nothing matches{query ? ` "${query}"` : ''}{category ? ` in ${category}` : ''}.
				</p>
				<button
					onclick={resetFilters}
					class="mt-5 rounded-full bg-white/[0.06] px-4 py-1.5 text-sm text-slate-200 ring-1 ring-white/10 transition hover:bg-white/10"
				>
					Clear filters
				</button>
			</div>
		{/if}

		<footer class="mt-16 text-center text-xs text-slate-600">
			Apps are listed in <code class="text-slate-500">src/lib/apps.json</code>
		</footer>
	</main>
</div>
