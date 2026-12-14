# Money Folders

A home-screen expense tracker for iPhone. Every month gets its own folder, money in is green and money out is red, and a pixel garden grows when you stay under your daily limit.

Everything is stored on the phone (IndexedDB). There is no server and no account.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/home.png" width="240" alt="Home: a folder for every month, with pixel stickers"><br><sub>Home: a folder per month</sub></td>
    <td align="center"><img src="docs/screenshots/month.png" width="240" alt="A month: money in and out, entries by day"><br><sub>A month, entries by day</sub></td>
    <td align="center"><img src="docs/screenshots/add.png" width="240" alt="Adding an entry with the keypad"><br><sub>Add an entry</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/garden.png" width="240" alt="Pixel garden: a flower for every day under the daily limit"><br><sub>Pixel garden</sub></td>
    <td align="center"><img src="docs/screenshots/insights.png" width="240" alt="Insights: six months of money in and out, top categories"><br><sub>Insights</sub></td>
    <td align="center"><img src="docs/screenshots/fd.png" width="240" alt="Fixed deposit: money put aside, kept apart from the months"><br><sub>Fixed deposit</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/home-dark.png" width="240" alt="Home in dark mode"><br><sub>Dark mode</sub></td>
    <td align="center"><img src="docs/screenshots/garden-dark.png" width="240" alt="Garden in dark mode"><br><sub>Garden, dark</sub></td>
    <td align="center"><img src="docs/screenshots/welcome.png" width="240" alt="Welcome screen"><br><sub>Welcome</sub></td>
  </tr>
</table>

<sub>Screenshots use made-up demo data.</sub>

## Tech stack

| Area      | Choice                                                                        |
| --------- | ----------------------------------------------------------------------------- |
| Framework | Next.js 16 (App Router), exported as a static site (`output: 'export'`)       |
| UI        | React 19, TypeScript (strict), CSS Modules with design tokens                 |
| Storage   | IndexedDB, through a small typed repository (`src/lib/db`)                    |
| Offline   | Service worker in `public/sw.js`, web app manifest from `src/app/manifest.ts` |
| Font      | Nunito, self-hosted with `@fontsource-variable/nunito` (works offline)        |
| Quality   | ESLint 9 (Next core-web-vitals + TypeScript), Prettier, Vitest, Playwright    |

## Getting started

Requires Node 20.9 or newer (`.nvmrc` pins 22).

```bash
npm install
npm run dev        # http://localhost:3000
```

### Scripts

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                            |
| `npm run build`     | Production build into `out/` (plain static files)             |
| `npm start`         | Serves `out/` locally, as it will run in production           |
| `npm run typecheck` | TypeScript, no output                                         |
| `npm run lint`      | ESLint                                                        |
| `npm run format`    | Prettier, writes changes (`format:check` only checks)         |
| `npm test`          | Unit tests (Vitest)                                           |
| `npm run test:e2e`  | End-to-end tests against `out/` (run `npm run build` first)   |
| `npm run icons`     | Renders the PNG app icons from the SVGs in `assets/icon`      |
| `npm run check`     | Typecheck, lint, format check, unit tests and build in one go |

The first time you run the end-to-end tests, install the browser with `npx playwright install chromium`.

## Project structure

```
src/
├── app/                 Routes only. Each page.tsx renders one feature screen.
│   ├── (tabs)/          Home, Month, Insights, Settings: share the bottom tab bar
│   ├── layout.tsx       Fonts, metadata, theme boot script, providers, AppGate
│   └── manifest.ts      Web app manifest
├── features/            One folder per screen or capability
│   ├── home/  month/  add/  entry/  search/  insights/  budgets/  fd/
│   ├── settings/  categories/  export/  garden/  onboarding/  lock/
│   ├── stickers/  entries/  flower/        (shared by several screens)
│   └── shell/           AppGate: loading, onboarding redirect, PIN lock
├── components/
│   ├── ui/              Design-system primitives: Button, Sheet, Chip, Card, ListRow…
│   ├── layout/          TabBar, MissingPage, service worker registration
│   ├── folder/  icons/  pixel/
├── state/               React context: data, toast, PIN lock, theme
├── hooks/               Small cross-feature hooks (useMoney, useReplaceQuery)
├── lib/                 Pure TypeScript, no React. Dates, money, CSV, garden rules, IndexedDB
├── config/              Constants: routes, default categories, pixel art, settings
├── styles/globals.css   Design tokens (colours, shadows, radii) for light and dark
└── types/               Domain types (Entry, Category, Settings, Sticker)
e2e/                     Playwright journey through the whole app
docs/screenshots/        Screenshots used in this README
assets/icon/             SVG sources for the app icons (light, dark, Android maskable)
scripts/                 Small dev scripts (rendering icons)
public/                  Rendered icons and the service worker
```

### How the layers depend on each other

```
app  →  features  →  components, state, hooks  →  lib, config, types
```

Imports only point to the right. `lib/` never imports React, so all money, date, CSV and garden rules can be unit tested on their own. A feature may use another feature's components (for example, `garden` uses `entries/EntryList`), but never the other way round inside the same pair.

## Conventions

- **One component per file**, with its styles next to it in a `*.module.css` file. Colours, shadows and radii come from the tokens in `styles/globals.css`, so dark mode works everywhere without extra code.
- **Data access goes through `useData()` and `useDataActions()`** from `state/data/DataProvider`. Actions write to IndexedDB first, then update React state. The state transitions themselves are a pure reducer (`state/data/reducer.ts`) with tests.
- **Money is stored as integer paise.** Format it with `useMoney()`; never with `toFixed` in a component.
- **URLs are built with `ROUTES`** in `config/routes.ts`. Pages that need an id take it as a query parameter (`/month/?key=2026-11`, `/entry/?id=…`) because a static export can't have open-ended dynamic paths. Screen state worth keeping on Back, like month filters, search and the selected garden month, also lives in the query string.
- **Business rules live in plain functions** next to the feature (`features/insights/insights.ts`, `features/month/filter.ts`) or in `lib/`, each with a test in a `__tests__` folder beside it.
- **Accessibility:** icon-only buttons always have an `aria-label`; toggles use `aria-pressed`, `role="switch"` or `role="radio"`. The end-to-end tests find elements by these roles and names, so they double as an accessibility check.

### Adding a screen

1. Add its path to `ROUTES` in `src/config/routes.ts`.
2. Create `src/features/<name>/<Name>Screen.tsx`, plus a `.module.css` file and any pure logic in `<name>.ts` with tests.
3. Add `src/app/<name>/page.tsx` that renders the screen. If the screen reads `useSearchParams`, wrap it in `<Suspense>` as the existing pages do.
4. Add the path to `PAGES` in `public/sw.js` so it opens offline.

## Data and compatibility

The data format is unchanged from v1, so people who already use the app keep everything when this version is deployed to the same domain.

| Where                         | What                                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| IndexedDB `money-folders`, v2 | Stores `entries`, `categories`, `kv` (keys `settings` and `stickers`), and `deposits` (FD, added in v2) |
| `localStorage['mf-theme']`    | Theme choice, read before first paint so dark mode never flashes                                        |
| PIN                           | Only a SHA-256 hash is stored (`'mf:' + pin`)                                                           |
| Service worker cache          | `money-folders-v9`. Activating it removes v1's cache                                                    |

If you ever change the stored shapes, bump `DB_VERSION` in `src/lib/db/database.ts` and migrate in `onupgradeneeded`.

## App icon

There is a light and a dark home-screen icon. iOS can't switch a web app's icon after it is added, so the app points `apple-touch-icon` at the version that matches the phone's appearance (light or dark mode) and iOS keeps whichever is current when you tap **Add to Home Screen**. To change an icon, edit the SVG in `assets/icon` and run `npm run icons` (uses Playwright's Chromium: `npx playwright install chromium` once).

## Deploying on Vercel

1. In the Vercel project, open **Settings → Build and Deployment** and set **Framework Preset** to **Next.js**. Leave the build command and output directory on their defaults.
2. Deploy to the **same project and domain** as before. IndexedDB belongs to the domain, so a new domain would start with empty data.
3. Pushing to `main` deploys production; every other branch gets a preview URL.

Bump the `CACHE` name in `public/sw.js` only when the service worker's own behaviour changes. App code updates reach phones on the next launch either way, because pages are fetched network-first.

## Notes

`AGENTS.md` is generated by `next dev` for AI coding tools. Next.js re-creates it on every run, so it is committed to keep the working tree clean.
