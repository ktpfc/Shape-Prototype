# Luxury Trip Planner prototype ("Shape")

Local copy of the Figma Make file **Luxury Trip Planner**
(https://www.figma.com/make/TQQQQHRTnjtxHdtkxnzJHq/Luxury-Trip-Planner), pulled on 2026-12-07.

Run it:

```sh
cd docs/features/luxury-trip-planner/prototype
npm install
npx vite            # http://localhost:5190
```

Build it, as Vercel does (output in `dist/`):

```sh
npm run build
npm run preview     # serves the build at http://localhost:5190
```

### Hosting on Vercel

`vercel.json` has the settings: Vite, `npm run build`, output `dist`, and every path sent to the app, so `/task-2` and the facilitator link work. Set the Vercel project's **Root Directory** to `docs/features/luxury-trip-planner/prototype`. If the project is connected to the aurora-ta repo, set **Ignored Build Step** to `git diff --quiet HEAD^ HEAD -- .`, so it only redeploys when the prototype changes. To deploy from a laptop instead, run `npx vercel --prod` in this folder.

Images, video and fonts are in `public/` (`public/assets/`, `public/fonts/`). They're served at `/assets/...` and `/fonts/...`, and copied into the build as they are.

Links:

- `/`: Task 1, the Japan page, view only. This is the home link participants get first.
- `/task-2`: Task 2, search already open. Below the phone there's a "Go back to the start of Task 2" link in case people get stuck.
- The facilitator link (ask the team for it): the facilitator view, with the screen list and links to both tasks. It isn't linked from anywhere participants can see. It's hidden, not password-protected, so share it only with the team.

Any other path opens Task 1. There's no free-roam participant link.

**What's changed since the Figma version: see [CHANGELOG.md](./CHANGELOG.md).**

- `index.html` + `src/` is the React app (search → trip planner → itinerary → advisor). The left nav jumps to any screen.
- The Make file also bundled a snapshot of the search enhancements prototype (`search.html`, `desktop.html`). It was removed in version 5 because the app doesn't use it. The current search prototype is in `docs/features/search-enhancements/prototype/`.
- Version 1 of `src/` was a byte-for-byte copy of the Make source. Version 2 changes it (see the change log). `vite.config.ts` and `package.json` are simplified, because the Make config loads Figma-internal plugins that aren't exported.
- Most images, the Mt Fuji video and the fonts are the same files as the search prototype's (spot-checked by hash). `public/assets/shape/` came from the Make file. Version 2 assets are listed in the change log.
