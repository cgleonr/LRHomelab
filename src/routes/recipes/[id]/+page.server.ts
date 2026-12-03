import { error, redirect } from '@sveltejs/kit';
import { requireUser } from '#lib/server/guard.ts';
import { deleteRecipe, getRecipe } from '#lib/server/recipes.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const recipe = await getRecipe(params.id);
	if (!recipe) error(404, 'Recipe not found');
	return { recipe };
};

export const actions: Actions = {
	delete: async (event) => {
		requireUser(event);
		await deleteRecipe(event.params.id);
		redirect(303, '/recipes');
	}
};
