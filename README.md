# LRHomelab

A marketplace-style start page for the homelab: one tile per app, with search, category filters and a status badge.

It also has a family **Cookbook** at `/recipes`, with accounts.

Built with SvelteKit, Tailwind CSS, SQLite (Drizzle) and Better Auth.

## Run it

Needs Node.js (LTS).

```sh
npm install
cp .env.example .env      # then fill in BETTER_AUTH_SECRET (see below)
npm run db:migrate        # creates local.db with all tables
npm run user:create       # make your login
npm run dev
```

Then open http://localhost:5173. Press `/` to jump to the search box and `Esc` to clear it.

For `BETTER_AUTH_SECRET`, any long random string works. One way to make one in PowerShell:

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Max 256 }))
```

## Accounts

Nobody can sign up from the website. To add someone (or reset a forgotten password), run:

```sh
npm run user:create
```

It asks for email, name and password. Anyone with an account can add, edit and delete recipes.

To make **every** page require signing in, set `REQUIRE_LOGIN=true` in `.env` and restart the server.

## Database

- The data lives in `local.db` (not committed to git). Back up that file to back up everything.
- After changing `src/lib/server/db/schema.ts`, run `npm run db:generate` to create a migration in `drizzle/`, then `npm run db:migrate` to apply it.
- `npm run db:studio` opens a browser view of the tables.

## Add or change apps

Every tile comes from `src/lib/apps.json`. Each entry looks like this:

```json
{
	"id": "jellyfin",
	"name": "Jellyfin",
	"description": "Stream movies, shows and music",
	"category": "Media",
	"url": "http://192.168.1.10:8096",
	"status": "online",
	"icon": "/icons/jellyfin.svg",
	"tags": ["video", "music"]
}
```

- `id` must be unique.
- `status` is `online`, `offline` or `planned`. Planned apps are shown dimmed and are not clickable.
- `icon` is optional. Put image files in `static/icons/` and reference them as `/icons/<file>`. Without an icon, the tile shows the app's initials.
- `tags` are optional extra words for search.
- Categories are built automatically from the `category` values, in the order they first appear.

The entries currently in the file are placeholders.

## Useful scripts

| Command           | What it does                   |
| ----------------- | ------------------------------ |
| `npm run dev`     | Start the dev server           |
| `npm run check`   | Type check the project         |
| `npm run build`   | Build for production           |
| `npm run preview` | Serve the production build     |
| `npm run format`  | Format all files with Prettier |
