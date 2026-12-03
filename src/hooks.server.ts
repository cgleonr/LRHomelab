import { redirect } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { building } from '$app/env';
import { REQUIRE_LOGIN } from '$app/env/private';
import { auth } from '#lib/server/auth.ts';
import { svelteKitHandler } from 'better-auth/svelte-kit';

// Pages anyone can open even when REQUIRE_LOGIN is on.
const PUBLIC_PATHS = ['/login', '/api/auth'];

const handleBetterAuth: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	// The site-wide lock: with REQUIRE_LOGIN=true in .env, signed-out visitors
	// are sent to the login page from everywhere.
	const isPublic = PUBLIC_PATHS.some((p) => event.url.pathname.startsWith(p));
	if (REQUIRE_LOGIN && !building && !event.locals.user && !isPublic) {
		const target = event.url.pathname + event.url.search;
		redirect(303, `/login?redirectTo=${encodeURIComponent(target)}`);
	}

	return svelteKitHandler({ event, resolve, auth, building });
};

export const handle: Handle = handleBetterAuth;
