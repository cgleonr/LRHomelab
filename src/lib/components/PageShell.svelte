<script lang="ts">
	import type { Snippet } from 'svelte';

	// Shared background and width for inner pages (cookbook and friends).
	let { children, narrow = false }: { children: Snippet; narrow?: boolean } = $props();
</script>

<div class="relative min-h-screen overflow-hidden bg-[#070a13] text-slate-100">
	<div aria-hidden="true" class="pointer-events-none absolute inset-0">
		<div
			class="absolute -top-40 left-1/2 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]"
		></div>
		<div
			class="absolute top-60 -left-40 h-[400px] w-[500px] rounded-full bg-emerald-500/10 blur-[120px]"
		></div>
	</div>
	<main
		class={[
			'relative mx-auto px-5 pt-16 pb-20 sm:px-8 sm:pt-20',
			narrow ? 'max-w-2xl' : 'max-w-6xl'
		]}
	>
		{@render children()}
	</main>
</div>
