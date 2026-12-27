<p align="center">
  <img src="./public/icon.svg" alt="NACS logo" width="128" height="128" />
</p>

# NACS Frontend

Frontend for the **Network Attached Client Storage (NACS)** — a single-page application built with Vue 3, Vite and TypeScript. It communicates with the NACS backend API; in production, the API is served from the same origin as the frontend.

## Tech Stack

- [Vue 3](https://vuejs.org/) + [Vue Router](https://router.vuejs.org/) + [Pinia](https://pinia.vuejs.org/)
- [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/) (type checking via `vue-tsc`)
- Unit tests with [Vitest](https://vitest.dev/), end-to-end tests with [Playwright](https://playwright.dev)
- Linting with [oxlint](https://oxc.rs/docs/guide/usage/linter.html) + [ESLint](https://eslint.org/), formatting with [Prettier](https://prettier.io/)

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (disable Vetur if installed). TypeScript cannot handle type information for `.vue` imports by default, so Volar makes the editor's language service aware of `.vue` types, while `vue-tsc` (`npm run type-check`) is used for type checking on the CLI.

## Environment Variables

Environment-specific configuration is provided via Vite [env files and modes](https://vite.dev/guide/env-and-mode). Only variables prefixed with `VITE_` are exposed to the client bundle.

| File                                               | Loaded when                         | Committed       |
| -------------------------------------------------- | ----------------------------------- | --------------- |
| `.env.development`                                 | `npm run dev`                       | yes             |
| `.env.production`                                  | `npm run build` / `npm run preview` | yes             |
| `.env.development.local` / `.env.production.local` | same mode, overrides the above      | no (gitignored) |
| `.env.example`                                     | template documenting all variables  | yes             |

Available variables:

- `VITE_API_BASE_URL` (development only): base URL of the NACS backend API. Local development points to `http://10.0.0.178:3000` (see `.env.development`). Production uses the current page's protocol, host, and port, so no API URL needs to be configured there.

Access variables in code only through the typed config module, never via `import.meta.env` directly:

```ts
import { env } from '@/config/env'

const response = await fetch(`${env.apiBaseUrl}/health`)
```

In development, a missing or empty `VITE_API_BASE_URL` throws an error at app startup. Local overrides and secrets belong in `.env.*.local` files, which are gitignored.

## Authentication

The API requires Basic Authentication. Users sign in on `/login` (`src/views/LoginView.vue`); the credentials are kept in `sessionStorage` by the auth store (`src/stores/auth.ts`) and are cleared when the tab is closed. A router guard in `src/router/index.ts` redirects unauthenticated users to `/login` and authenticated users away from it.

The login form verifies the credentials with `GET /api/v1/status` (`fetchStatus` in `src/api/backend.ts`). Only after a successful response are they stored and the user is redirected to the home view; otherwise an error is shown on the login page.

`src/api/backend.ts` sends the stored credentials as a Basic `Authorization` header with every call to the authenticated endpoints:

| Function      | Endpoint             | Parameters                               |
| ------------- | -------------------- | ---------------------------------------- |
| `fetchStatus` | `GET /api/v1/status` | none                                     |
| `fetchPeers`  | `GET /api/v1/peers`  | `limit`, `offset`                        |
| `fetchFiles`  | `GET /api/v1/files`  | `limit`, `offset`, `kind`, `path_prefix` |

Non-OK responses throw an `HttpError` carrying the HTTP `status`. The backend must allow the `Authorization` header via CORS for the frontend's origin.

## Home View

The home view shows three cards that poll the backend every 10 seconds: `HealthInfo` (`GET /health`, via `useHealth`), `StatusInfo` (`GET /api/v1/status`, via `useStatus`), which displays the sync state, queue length, connected peers and the current transfer, and `PeersInfo` (`GET /api/v1/peers`, via `usePeers`), which lists the connected peers with a `shown of total` counter. A failed request resets the corresponding card to its "unavailable" state.

The peer item fields are not known yet (only empty lists have been observed), so `Peer` is typed as `Record<string, unknown>` and `PeersInfo` renders each peer generically as key-value rows. Once the backend returns real peer objects, their fields appear automatically.

Below these cards, `FilesInfo` (`GET /api/v1/files`, via `useFiles`) shows the files and folders as a collapsible tree. The tree is built from the flat resource `path` values (`buildFileTree` in `src/utils/fileTree.ts`); folders are listed before files. Files are loaded in pages of 200 (the backend caps `limit` at 1000): further pages are fetched on demand when the "Loading more files…" marker at the end of the list scrolls into view (continuous scrolling). Each 10 s poll reloads at least as many entries as are already loaded.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Type-Check Only

```sh
npm run type-check
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Run End-to-End Tests with [Playwright](https://playwright.dev)

```sh
# Install browsers for the first run
npx playwright install

# When testing on CI, must build the project first
npm run build

# Runs the end-to-end tests
npm run test:e2e
# Runs the tests only on Chromium
npm run test:e2e -- --project=chromium
# Runs the tests of a specific file
npm run test:e2e -- e2e/vue.spec.ts
# Runs the tests in debug mode
npm run test:e2e -- --debug
```

### Lint with oxlint + [ESLint](https://eslint.org/)

```sh
npm run lint
```

### Format with [Prettier](https://prettier.io/)

```sh
npm run format
```
