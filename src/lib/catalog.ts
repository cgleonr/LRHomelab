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
