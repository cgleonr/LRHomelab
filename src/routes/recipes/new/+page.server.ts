import { fail, redirect } from '@sveltejs/kit';
import { requireUser } from '#lib/server/guard.ts';
import { createRecipe, parseRecipeForm } from '#lib/server/recipes.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = (event) => {
	requireUser(event);
};

export const actions: Actions = {
	default: async (event) => {
		const user = requireUser(event);
		const result = parseRecipeForm(await event.request.formData());
		if (!result.ok) return fail(400, { error: result.error, values: result.values });

		const id = await createRecipe(result.data, user.id);
		redirect(303, `/recipes/${id}`);
	}
};
