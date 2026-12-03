// Create a login account, or reset the password of an existing one.
//
//   npm run user:create
//
// Sign-up is turned off on the website, so this script is the only way to add
// people. It asks for a name, email and password, then writes them straight
// into the database (the password is hashed the same way Better Auth does it).
// If the email already exists it offers to set a new password instead.

import { createInterface } from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { createClient } from '@libsql/client';
import { hashPassword } from 'better-auth/crypto';

const MIN_PASSWORD_LENGTH = 8; // Better Auth's default minimum

process.loadEnvFile('.env');
const url = process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL is not set in .env');
const db = createClient({ url });

/** Read a line without echoing what is typed (for passwords). */
function readHidden(prompt: string): Promise<string> {
	return new Promise((resolve) => {
		stdout.write(prompt);
		stdin.setRawMode(true);
		stdin.resume();
		stdin.setEncoding('utf8');
		let value = '';
		const onData = (char: string) => {
			if (char === '\r' || char === '\n') {
				stdin.setRawMode(false);
				stdin.pause();
				stdin.off('data', onData);
				stdout.write('\n');
				resolve(value);
			} else if (char === '\u0003') {
				// Ctrl+C
				stdout.write('\n');
				process.exit(1);
			} else if (char === '\u007f' || char === '\b') {
				value = value.slice(0, -1);
			} else {
				value += char;
			}
		};
		stdin.on('data', onData);
	});
}

async function askPassword(): Promise<string> {
	while (true) {
		const first = await readHidden('Password: ');
		if (first.length < MIN_PASSWORD_LENGTH) {
			console.log(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
			continue;
		}
		const second = await readHidden('Repeat password: ');
		if (first !== second) {
			console.log('Passwords did not match, try again.');
			continue;
		}
		return first;
	}
}

const rl = createInterface({ input: stdin, output: stdout });
const email = (await rl.question('Email: ')).trim().toLowerCase();
if (!email.includes('@')) {
	console.log('That does not look like an email address.');
	process.exit(1);
}

const existing = await db.execute({
	sql: 'SELECT id, name FROM user WHERE email = ?',
	args: [email]
});

if (existing.rows.length > 0) {
	const { id, name } = existing.rows[0] as unknown as { id: string; name: string };
	const answer = await rl.question(`${name} <${email}> already exists. Set a new password? (y/N) `);
	rl.close();
	if (answer.trim().toLowerCase() !== 'y') process.exit(0);

	const hash = await hashPassword(await askPassword());
	const now = Date.now();
	const updated = await db.execute({
		sql: "UPDATE account SET password = ?, updated_at = ? WHERE user_id = ? AND provider_id = 'credential'",
		args: [hash, now, id]
	});
	if (updated.rowsAffected === 0) {
		await db.execute({
			sql: "INSERT INTO account (id, account_id, provider_id, user_id, password, created_at, updated_at) VALUES (?, ?, 'credential', ?, ?, ?, ?)",
			args: [crypto.randomUUID(), id, id, hash, now, now]
		});
	}
	// Sign the person out everywhere, so the old password stops working right away.
	await db.execute({ sql: 'DELETE FROM session WHERE user_id = ?', args: [id] });
	console.log(`Password updated for ${email}.`);
	process.exit(0);
}

const name = (await rl.question('Name: ')).trim();
rl.close();
if (!name) {
	console.log('Name cannot be empty.');
	process.exit(1);
}

const hash = await hashPassword(await askPassword());
const userId = crypto.randomUUID();
const now = Date.now();

await db.batch(
	[
		{
			sql: 'INSERT INTO user (id, name, email, email_verified, created_at, updated_at) VALUES (?, ?, ?, 1, ?, ?)',
			args: [userId, name, email, now, now]
		},
		{
			sql: "INSERT INTO account (id, account_id, provider_id, user_id, password, created_at, updated_at) VALUES (?, ?, 'credential', ?, ?, ?, ?)",
			args: [crypto.randomUUID(), userId, userId, hash, now, now]
		}
	],
	'write'
);

console.log(`Created account for ${name} <${email}>.`);
