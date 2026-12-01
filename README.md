# LRHomelab

A marketplace-style start page for the homelab: one tile per app, with search, category filters and a status badge.

Built with SvelteKit and Tailwind CSS.

## Run it

Needs Node.js (LTS).

```sh
npm install
npm run dev
```

Then open http://localhost:5173. Press `/` to jump to the search box and `Esc` to clear it.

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
