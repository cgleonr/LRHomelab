import rawApps from './apps.json';

/** online: running and reachable. offline: installed but down. planned: not installed yet. */
export type AppStatus = 'online' | 'offline' | 'planned';

export interface App {
	/** Unique id, used as the key in lists. */
	id: string;
	name: string;
	description: string;
	category: string;
	/** Where the tile links to, e.g. http://192.168.1.10:8096 */
	url: string;
	status: AppStatus;
	/** Optional path to an icon image, e.g. /icons/jellyfin.svg (put files in /static/icons). */
	icon?: string;
	/** Extra words the search box should match. */
	tags?: string[];
}

export const apps: App[] = rawApps as App[];

/** Category names in the order they first appear in apps.json. */
export const categories: string[] = [...new Set(apps.map((app) => app.category))];

/** True when every word in the query appears in the app's name, description, category or tags. */
export function matchesQuery(app: App, query: string): boolean {
	const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
	if (words.length === 0) return true;
	const haystack = [app.name, app.description, app.category, ...(app.tags ?? [])]
		.join(' ')
		.toLowerCase();
	return words.every((word) => haystack.includes(word));
}

/** Apps that match the search text and the selected category (null means all categories). */
export function filterApps(list: App[], query: string, category: string | null): App[] {
	return list.filter(
		(app) => (category === null || app.category === category) && matchesQuery(app, query)
	);
}
