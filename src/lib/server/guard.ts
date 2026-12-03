import { redirect, type RequestEvent } from '@sveltejs/kit';

/**
 * Use in a load function or form action that needs a signed-in person.
 * Sends anyone else to /login, and back to this page after they sign in.
 */
export function requireUser(event: RequestEvent) {
	if (!event.locals.user) {
		const target = event.url.pathname + event.url.search;
		redirect(303, `/login?redirectTo=${encodeURIComponent(target)}`);
	}
	return event.locals.user;
}

/** Only allow redirects back into this site, never to another website. */
export function safeRedirectTarget(value: string | null): string {
	if (value && value.startsWith('/') && !value.startsWith('//')) return value;
	return '/';
}
