import { sql } from 'drizzle-orm';
import { integer, sqliteTable, text, index } from 'drizzle-orm/sqlite-core';
import { user } from './auth.schema';

/** A recipe in the family cookbook. */
export const recipe = sqliteTable(
	'recipe',
	{
		id: text('id')
			.primaryKey()
			.$defaultFn(() => crypto.randomUUID()),
		title: text('title').notNull(),
		description: text('description').notNull().default(''),
		servings: integer('servings'),
		prepMinutes: integer('prep_minutes'),
		cookMinutes: integer('cook_minutes'),
		/** One ingredient per entry, e.g. "2 cups flour". */
		ingredients: text('ingredients', { mode: 'json' }).$type<string[]>().notNull().default([]),
		/** One step per entry, in order. */
		steps: text('steps', { mode: 'json' }).$type<string[]>().notNull().default([]),
		tags: text('tags', { mode: 'json' }).$type<string[]>().notNull().default([]),
		notes: text('notes').notNull().default(''),
		/** Where the recipe came from, if anywhere (a website, a cookbook, "Grandma"). */
		source: text('source').notNull().default(''),
		createdBy: text('created_by').references(() => user.id, { onDelete: 'set null' }),
		updatedBy: text('updated_by').references(() => user.id, { onDelete: 'set null' }),
		createdAt: integer('created_at', { mode: 'timestamp_ms' })
			.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
			.notNull(),
		updatedAt: integer('updated_at', { mode: 'timestamp_ms' })
			.default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
			.$onUpdate(() => new Date())
			.notNull()
	},
	(table) => [index('recipe_title_idx').on(table.title)]
);

export type Recipe = typeof recipe.$inferSelect;
export type NewRecipe = typeof recipe.$inferInsert;

export * from './auth.schema';
