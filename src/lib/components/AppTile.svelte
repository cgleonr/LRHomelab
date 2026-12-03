<script lang="ts">
	import type { App } from '#lib/catalog.ts';

	let { app }: { app: App } = $props();

	// Pick a stable color pair for the monogram from the app's id,
	// so each app keeps the same colors between reloads.
	const palettes = [
		['#34d399', '#0ea5e9'],
		['#a78bfa', '#ec4899'],
		['#f59e0b', '#ef4444'],
		['#22d3ee', '#6366f1'],
		['#4ade80', '#14b8a6'],
		['#f472b6', '#8b5cf6'],
		['#fb923c', '#eab308'],
		['#60a5fa', '#a855f7']
	];
	function paletteFor(id: string) {
		let hash = 0;
		for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
		return palettes[hash % palettes.length];
	}

	let [from, to] = $derived(paletteFor(app.id));
	let initials = $derived(
		app.name
			.split(/[\s-]+/)
			.slice(0, 2)
			.map((w) => w[0])
			.join('')
			.toUpperCase()
	);
	let clickable = $derived(app.status !== 'planned');
	// Pages that are part of this site (like /recipes) open in the same tab.
	let internal = $derived(app.url.startsWith('/'));

	const statusLabel = { online: 'Online', offline: 'Offline', planned: 'Coming soon' };
	const statusStyle = {
		online: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20',
		offline: 'bg-rose-400/10 text-rose-300 ring-rose-400/20',
		planned: 'bg-slate-400/10 text-slate-400 ring-slate-400/20'
	};
	const dotStyle = {
		online: 'bg-emerald-400',
		offline: 'bg-rose-400',
		planned: 'bg-slate-500'
	};
</script>

<svelte:element
	this={clickable ? 'a' : 'div'}
	href={clickable ? app.url : undefined}
	target={clickable && !internal ? '_blank' : undefined}
	rel={clickable && !internal ? 'noopener noreferrer' : undefined}
	class={[
		'group relative flex h-full flex-col rounded-2xl border border-white/[0.06] bg-white/[0.03] p-5 backdrop-blur-sm transition duration-200',
		clickable
			? 'hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.06] hover:shadow-xl hover:shadow-black/40 focus-visible:outline-2 focus-visible:outline-emerald-400'
			: 'opacity-60'
	]}
>
	<div class="flex items-start justify-between gap-3">
		{#if app.icon}
			<img src={app.icon} alt="" class="size-12 rounded-xl bg-white/5 object-contain p-1.5" />
		{:else}
			<div
				class="grid size-12 shrink-0 place-items-center rounded-xl text-base font-bold text-white shadow-lg ring-1 ring-white/20"
				style="background: linear-gradient(135deg, {from}, {to});"
			>
				{initials}
			</div>
		{/if}

		<span
			class={[
				'inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1',
				statusStyle[app.status]
			]}
		>
			<span class="relative flex size-1.5">
				{#if app.status === 'online'}
					<span
						class="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60"
					></span>
				{/if}
				<span class={['relative inline-flex size-1.5 rounded-full', dotStyle[app.status]]}></span>
			</span>
			{statusLabel[app.status]}
		</span>
	</div>

	<h3 class="mt-4 font-semibold tracking-tight text-white">{app.name}</h3>
	<p class="mt-1 text-sm leading-relaxed text-slate-400">{app.description}</p>

	<div class="mt-auto flex items-center justify-between pt-4">
		<span class="text-xs font-medium tracking-wide text-slate-500 uppercase">{app.category}</span>
		{#if clickable}
			<svg
				class="size-4 text-slate-600 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-300"
				viewBox="0 0 20 20"
				fill="currentColor"
				aria-hidden="true"
			>
				<path
					fill-rule="evenodd"
					d="M5.22 14.78a.75.75 0 0 0 1.06 0l7.22-7.22v5.69a.75.75 0 0 0 1.5 0v-7.5a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0 0 1.5h5.69l-7.22 7.22a.75.75 0 0 0 0 1.06Z"
					clip-rule="evenodd"
				/>
			</svg>
		{/if}
	</div>
</svelte:element>
