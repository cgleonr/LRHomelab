<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Sign in · LRHome</title>
</svelte:head>

<div
	class="relative grid min-h-screen place-items-center overflow-hidden bg-[#070a13] px-5 text-slate-100"
>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]"
	></div>

	<div class="relative w-full max-w-sm">
		<a href="/" class="mb-8 flex items-center justify-center gap-3">
			<div
				class="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-500 font-black text-slate-950 shadow-lg shadow-emerald-500/20"
			>
				LR
			</div>
			<span class="text-2xl font-bold tracking-tight">LRHome</span>
		</a>

		<form
			method="post"
			use:enhance={() => {
				submitting = true;
				return async ({ update }) => {
					await update();
					submitting = false;
				};
			}}
			class="space-y-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-sm"
		>
			<h1 class="text-lg font-semibold">Sign in</h1>

			<label class="block">
				<span class="text-sm text-slate-400">Email</span>
				<input
					name="email"
					type="email"
					autocomplete="email"
					required
					value={form?.email ?? ''}
					class="mt-1 w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-white outline-none focus:border-emerald-400/50 focus:ring-4 focus:ring-emerald-400/10"
				/>
			</label>

			<label class="block">
				<span class="text-sm text-slate-400">Password</span>
				<input
					name="password"
					type="password"
					autocomplete="current-password"
					required
					class="mt-1 w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-white outline-none focus:border-emerald-400/50 focus:ring-4 focus:ring-emerald-400/10"
				/>
			</label>

			{#if form?.message}
				<p
					class="rounded-lg bg-rose-400/10 px-3 py-2 text-sm text-rose-300 ring-1 ring-rose-400/20"
				>
					{form.message}
				</p>
			{/if}

			<button
				disabled={submitting}
				class="w-full rounded-xl bg-white py-2.5 font-semibold text-slate-950 transition hover:bg-slate-200 disabled:opacity-60"
			>
				{submitting ? 'Signing in...' : 'Sign in'}
			</button>
		</form>

		<p class="mt-6 text-center text-xs text-slate-500">
			Accounts are created by the site owner. Ask Carlos if you need one.
		</p>
	</div>
</div>
