<script lang="ts">
	import type { App } from '#lib/catalog';

	let { app }: { app: App } = $props();
</script>

<a href={app.url} class="block rounded-xl border border-slate-800 bg-slate-900 p-4">
	<div class="font-semibold">{app.name}</div>
	<div class="text-sm text-slate-400">{app.description}</div>
	<div class="mt-2 text-xs text-slate-500">{app.category} · {app.status}</div>
</a>
