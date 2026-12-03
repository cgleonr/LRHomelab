<script lang="ts">
	import { enhance } from '$app/forms';

	type Values = Partial<
		Record<
			| 'title'
			| 'description'
			| 'servings'
			| 'prepMinutes'
			| 'cookMinutes'
			| 'ingredients'
			| 'steps'
			| 'tags'
			| 'notes'
			| 'source',
			string
		>
	>;

	let {
		values = {},
		error = null,
		submitLabel,
		cancelHref
	}: { values?: Values; error?: string | null; submitLabel: string; cancelHref: string } = $props();

	let submitting = $state(false);

	const input =
		'mt-1 w-full rounded-xl border border-white/[0.08] bg-white/[0.04] px-3.5 py-2.5 text-white placeholder-slate-600 outline-none focus:border-emerald-400/50 focus:ring-4 focus:ring-emerald-400/10';
	const label = 'text-sm font-medium text-slate-300';
	const hint = 'mt-1 text-xs text-slate-500';
</script>

<form
	method="post"
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update({ reset: false });
			submitting = false;
		};
	}}
	class="space-y-6"
>
	<label class="block">
		<span class={label}>Title</span>
		<input
			name="title"
			required
			maxlength="200"
			value={values.title ?? ''}
			placeholder="Abuela's arroz con pollo"
			class={input}
		/>
	</label>

	<label class="block">
		<span class={label}>Short description</span>
		<textarea
			name="description"
			rows="2"
			class={input}
			placeholder="What makes it good, when you make it">{values.description ?? ''}</textarea
		>
	</label>

	<div class="grid grid-cols-3 gap-4">
		<label class="block">
			<span class={label}>Servings</span>
			<input name="servings" inputmode="numeric" value={values.servings ?? ''} class={input} />
		</label>
		<label class="block">
			<span class={label}>Prep (min)</span>
			<input
				name="prepMinutes"
				inputmode="numeric"
				value={values.prepMinutes ?? ''}
				class={input}
			/>
		</label>
		<label class="block">
			<span class={label}>Cook (min)</span>
			<input
				name="cookMinutes"
				inputmode="numeric"
				value={values.cookMinutes ?? ''}
				class={input}
			/>
		</label>
	</div>

	<label class="block">
		<span class={label}>Ingredients</span>
		<textarea
			name="ingredients"
			rows="8"
			required
			class="{input} font-mono text-sm"
			placeholder={'2 cups rice\n1 whole chicken, cut up\n1 tbsp sofrito'}
			>{values.ingredients ?? ''}</textarea
		>
		<p class={hint}>One ingredient per line.</p>
	</label>

	<label class="block">
		<span class={label}>Steps</span>
		<textarea
			name="steps"
			rows="10"
			required
			class="{input} text-sm"
			placeholder={'Season the chicken and let it rest.\nBrown the chicken in a large pot.'}
			>{values.steps ?? ''}</textarea
		>
		<p class={hint}>One step per line. They get numbered automatically.</p>
	</label>

	<label class="block">
		<span class={label}>Tags</span>
		<input
			name="tags"
			value={values.tags ?? ''}
			placeholder="dinner, dominican, chicken"
			class={input}
		/>
		<p class={hint}>Separate with commas.</p>
	</label>

	<label class="block">
		<span class={label}>Notes</span>
		<textarea
			name="notes"
			rows="3"
			class={input}
			placeholder="Tips, substitutions, what to serve it with">{values.notes ?? ''}</textarea
		>
	</label>

	<label class="block">
		<span class={label}>Source</span>
		<input
			name="source"
			value={values.source ?? ''}
			placeholder="Grandma, a website, a cookbook"
			class={input}
		/>
	</label>

	{#if error}
		<p class="rounded-lg bg-rose-400/10 px-3 py-2 text-sm text-rose-300 ring-1 ring-rose-400/20">
			{error}
		</p>
	{/if}

	<div class="flex items-center gap-3">
		<button
			disabled={submitting}
			class="rounded-xl bg-white px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-slate-200 disabled:opacity-60"
		>
			{submitting ? 'Saving...' : submitLabel}
		</button>
		<a href={cancelHref} class="px-3 py-2.5 text-sm text-slate-400 hover:text-white">Cancel</a>
	</div>
</form>
