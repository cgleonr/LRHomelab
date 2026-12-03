import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema';
import { DATABASE_URL } from '$app/env/private';

if (!DATABASE_URL) throw new Error('DATABASE_URL is not set');

// DATABASE_URL looks like `file:local.db`: a SQLite file next to package.json.
const client = createClient({ url: DATABASE_URL });

export const db = drizzle(client, { schema });
