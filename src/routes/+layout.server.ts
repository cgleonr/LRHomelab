import type { LayoutServerLoad } from './$types';

// Every page gets the signed-in person (or null), so the header can show it.
export const load: LayoutServerLoad = ({ locals }) => {
	return {
		user: locals.user ? { name: locals.user.name, email: locals.user.email } : null
	};
};
