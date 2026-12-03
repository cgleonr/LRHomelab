// Used only by `npm run auth:schema` to generate src/lib/server/db/auth.schema.ts.
// The Better Auth CLI can't load SvelteKit's `$app/*` modules, so this mirrors
// the parts of src/lib/server/auth.ts that affect the database tables.
// If you add Better Auth plugins there, add them here too and rerun the script.
import { betterAuth } from 'better-auth/minimal';

export const auth = betterAuth({
	emailAndPassword: { enabled: true, disableSignUp: true }
});
