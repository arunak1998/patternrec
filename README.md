# Pattern Recognition: HashMap Partner Lookup

Spot the second loop, find the partner, turn O(n²) into O(n).
A mobile-first cheat sheet built with Vite + React. No backend, no tracking.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build and preview:

```bash
npm run build
npm run preview    # http://localhost:4173
```

## Tests

Every Python snippet on the page lives in `solutions/` and is imported into the site with
Vite's `?raw` import, so the page always shows exactly the code the tests run.

```bash
npm test           # same as: python3 -m pytest -q
```

## Deploy to Vercel

Option A, CLI:

```bash
npm i -g vercel
vercel             # first time: answer the prompts, framework is detected as Vite
vercel --prod
```

Option B, GitHub: push this folder to a repo, then on vercel.com choose
**Add New → Project → Import** that repo and click **Deploy**. No settings to change.

## Project layout

```
solutions/      Python solutions (shown on the page + tested)
tests/          pytest suite
src/
  sections/     One component per page section
  components/   Stepper, CodeBlock, ArrayStrip, MapView, navigation
  data/         Section list, practice problems, snippet imports
  lib/          Python highlighter, step traces for the walkthroughs
  hooks/        Scroll-spy and chalk heading reveal
```

## Note for WSL users

Keep this project on the Linux filesystem (for example `~/workspaces/`), not under `/mnt/c`.
npm installs on `/mnt/c` can come out corrupted under WSL.
