# AM I C00KED? 🔥

Tell a story, get a playful heat score, and leave with a small recovery move. The default experience is a French/English, mobile-first React app. The score uses lightweight rules, not an AI model or a serious judgment.

## Run locally

```sh
npm ci
npm run dev
npm run build
node --test tests/kitchen.test.mjs
```

The test command uses Node 22.18 or newer for TypeScript type stripping. No API key, server or environment file is required. Deploy as a static Vite project with `npm run build` and publish `dist`.

The scenario stays in memory in the current tab. The app persists only language and theme settings. Copying a verdict includes its tier and score, not the scenario. The legacy Netlify AI handler remains in the repository for compatibility; the browser no longer calls it or sends scenario analytics. Do not copy a provider API key into a `VITE_*` environment variable.

The scoring rules live in `src/kitchen.ts`. Adjust the weights or bilingual examples there. Keep the verdict entertaining, never diagnostic.
