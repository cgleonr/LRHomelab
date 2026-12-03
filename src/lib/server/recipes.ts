import { desc, eq } from 'drizzle-orm';
import { db } from '#lib/server/db/index.ts';
import { recipe, user, type NewRecipe } from '#lib/server/db/schema.ts';

/** All recipes, newest first, with the name of whoever added each one. */
export async function listRecipes() {
	return db
		.select({
			id: recipe.id,
			title: recipe.title,
			description: recipe.description,
			tags: recipe.tags,
			prepMinutes: recipe.prepMinutes,
			cookMinutes: recipe.cookMinutes,
			servings: recipe.servings,
			createdAt: recipe.createdAt,
			author: user.name
		})
		.from(recipe)
		.leftJoin(user, eq(recipe.createdBy, user.id))
		.orderBy(desc(recipe.createdAt));
}

/** One recipe with its author's name, or undefined if the id doesn't exist. */
export async function getRecipe(id: string) {
	const rows = await db
		.select({ recipe, author: user.name })
		.from(recipe)
		.leftJoin(user, eq(recipe.createdBy, user.id))
		.where(eq(recipe.id, id))
		.limit(1);
	return rows[0] ? { ...rows[0].recipe, author: rows[0].author } : undefined;
}

export async function createRecipe(data: RecipeInput, userId: string) {
	const [row] = await db
		.insert(recipe)
		.values({ ...data, createdBy: userId, updatedBy: userId })
		.returning({ id: recipe.id });
	return row.id;
}

export async function updateRecipe(id: string, data: RecipeInput, userId: string) {
	await db
		.update(recipe)
		.set({ ...data, updatedBy: userId })
		.where(eq(recipe.id, id));
}

export async function deleteRecipe(id: string) {
	await db.delete(recipe).where(eq(recipe.id, id));
}

export type RecipeInput = Pick<
	NewRecipe,
	| 'title'
	| 'description'
	| 'servings'
	| 'prepMinutes'
	| 'cookMinutes'
	| 'ingredients'
	| 'steps'
	| 'tags'
	| 'notes'
	| 'source'
>;

/** What the form sends back so it can be refilled after an error. */
export type RecipeFormValues = Record<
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
>;

/** Split a textarea into non-empty lines. */
const lines = (text: string) =>
	text
		.split(/\r?\n/)
		.map((l) => l.trim())
		.filter(Boolean);

/** Turn "1", "", "abc" into 1, null, null. Only whole numbers from 0 to 10000. */
function wholeNumber(text: string): number | null | 'invalid' {
	if (text.trim() === '') return null;
	const n = Number(text);
	return Number.isInteger(n) && n >= 0 && n <= 10000 ? n : 'invalid';
}

/**
 * Read and check the recipe form. Returns either the cleaned data or an
 * error message, plus the raw values so the form can be shown again.
 */
export function parseRecipeForm(form: FormData) {
	const get = (key: string) => String(form.get(key) ?? '');
	const values: RecipeFormValues = {
		title: get('title').trim(),
		description: get('description').trim(),
		servings: get('servings').trim(),
		prepMinutes: get('prepMinutes').trim(),
		cookMinutes: get('cookMinutes').trim(),
		ingredients: get('ingredients'),
		steps: get('steps'),
		tags: get('tags'),
		notes: get('notes').trim(),
		source: get('source').trim()
	};

	const servings = wholeNumber(values.servings);
	const prepMinutes = wholeNumber(values.prepMinutes);
	const cookMinutes = wholeNumber(values.cookMinutes);

	let error: string | null = null;
	if (!values.title) error = 'Give the recipe a title.';
	else if (values.title.length > 200) error = 'The title is too long.';
	else if (servings === 'invalid' || prepMinutes === 'invalid' || cookMinutes === 'invalid')
		error = 'Servings and times must be whole numbers.';
	else if (lines(values.ingredients).length === 0) error = 'Add at least one ingredient.';
	else if (lines(values.steps).length === 0) error = 'Add at least one step.';

	if (error) return { ok: false as const, error, values };

	const data: RecipeInput = {
		title: values.title,
		description: values.description,
		servings: servings as number | null,
		prepMinutes: prepMinutes as number | null,
		cookMinutes: cookMinutes as number | null,
		ingredients: lines(values.ingredients),
		// Strip "1." or "1)" numbering people often paste in; the page numbers steps itself.
		steps: lines(values.steps).map((s) => s.replace(/^\d+\s*[.)]\s*/, '')),
		tags: [
			...new Set(
				values.tags
					.split(',')
					.map((t) => t.trim().toLowerCase())
					.filter(Boolean)
			)
		],
		notes: values.notes,
		source: values.source
	};
	return { ok: true as const, data, values };
}
