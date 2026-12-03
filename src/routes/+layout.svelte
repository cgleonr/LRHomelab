<script lang="ts">
	import './layout.css';
	import favicon from '#lib/assets/favicon.svg';
	import { page } from '$app/state';
	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<!-- Account corner: who is signed in, or a link to sign in -->
{#if page.url.pathname !== '/login'}
	<div class="absolute top-4 right-5 z-20 flex items-center gap-3 text-sm sm:right-8">
		{#if data.user}
			<span class="hidden text-slate-400 sm:inline">{data.user.name}</span>
			<form method="post" action="/logout">
				<button
					class="rounded-full bg-white/[0.04] px-3 py-1 text-slate-300 ring-1 ring-white/[0.08] transition hover:bg-white/[0.08] hover:text-white"
				>
					Sign out
				</button>
			</form>
		{:else}
			<a
				href="/login?redirectTo={encodeURIComponent(page.url.pathname)}"
				class="rounded-full bg-white/[0.04] px-3 py-1 text-slate-300 ring-1 ring-white/[0.08] transition hover:bg-white/[0.08] hover:text-white"
			>
				Sign in
			</a>
		{/if}
	</div>
{/if}

{@render children()}
