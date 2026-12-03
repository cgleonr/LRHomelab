import { error, fail, redirect } from '@sveltejs/kit';
import { requireUser } from '#lib/server/guard.ts';
import { getRecipe, parseRecipeForm, updateRecipe } from '#lib/server/recipes.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async (event) => {
	requireUser(event);
	const recipe = await getRecipe(event.params.id);
	if (!recipe) error(404, 'Recipe not found');

	// Turn the stored lists back into the text the form expects.
	return {
		id: recipe.id,
		title: recipe.title,
		values: {
			title: recipe.title,
			description: recipe.description,
			servings: recipe.servings?.toString() ?? '',
			prepMinutes: recipe.prepMinutes?.toString() ?? '',
			cookMinutes: recipe.cookMinutes?.toString() ?? '',
			ingredients: recipe.ingredients.join('\n'),
			steps: recipe.steps.join('\n'),
			tags: recipe.tags.join(', '),
			notes: recipe.notes,
			source: recipe.source
		}
	};
};

export const actions: Actions = {
	default: async (event) => {
		const user = requireUser(event);
		if (!(await getRecipe(event.params.id))) error(404, 'Recipe not found');

		const result = parseRecipeForm(await event.request.formData());
		if (!result.ok) return fail(400, { error: result.error, values: result.values });

		await updateRecipe(event.params.id, result.data, user.id);
		redirect(303, `/recipes/${event.params.id}`);
	}
};
