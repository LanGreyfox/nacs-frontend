# NACS Frontend — Agent Guidelines

Frontend for the **Network Attached Client Storage (NACS)**: a Vue 3 + Vite + TypeScript single-page application that talks to the NACS backend API. See [README.md](README.md) for setup, environment variables, and scripts.

## Language

- **All code, comments, and documentation must be written in English.** This includes identifiers, test descriptions, commit messages, and markdown files — regardless of the language used in chat.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Type-check: `npm run type-check` (vue-tsc)
- Unit tests: `npm run test:unit -- run` (Vitest + jsdom)
- Lint: `npm run lint` (oxlint --fix, then eslint --fix)
- Format: `npm run format` (Prettier)
- Build: `npm run build` · E2E tests: `npm run test:e2e` (Playwright)

Verify changes with `npm run type-check`, `npm run test:unit -- run`, and `npm run lint` before considering a task done.

## Conventions

- **Environment access**: only via the typed config module `src/config/env.ts` (`env.apiBaseUrl`) — never `import.meta.env` directly. It validates fail-fast at import time; `VITE_API_BASE_URL` is required in development, while production uses the current page origin.
- **HTTP**: native `fetch`, no axios. API modules live in `src/api/`, with their types defined directly in the module (e.g. `HealthData` in `src/api/health.ts`).
- **Import alias**: `@/` maps to `src/` (configured in `vite.config.ts` + `tsconfig.app.json`).
- **Structure**: composables in `src/composables/`, Pinia stores in `src/stores/`, routes in `src/router/`, views in `src/views/`, reusable components in `src/components/`.
- **Authentication**: the backend needs Basic Auth. `useAuthStore` (`src/stores/auth.ts`) stores username/password in `sessionStorage`; the `beforeEach` guard in `src/router/index.ts` sends unauthenticated users to `login`. `LoginView` verifies credentials via `GET /api/v1/status` before storing them and redirecting home; `src/api/backend.ts` attaches Basic Auth to `/api/v1/*` calls. When authenticated, `App.vue` renders a header with the username and a logout button that clears the credentials and navigates to `login`.
- **Branding & styling**: `public/icon.svg` is the single logo/favicon source. Design tokens live in `src/assets/base.scss` (colors derived from the icon: deep navy backgrounds and cyan/teal accents) and shared class primitives (`.card`, `.card-header`, `.eyebrow`, `.card-title`, `.endpoint`, `.connection-state`, `.detail-list`, `.detail-row`, `.btn-primary`, `.btn-ghost`, `.text-input`, `.alert-error`) live in `src/assets/main.scss`. `BackgroundDecor.vue` renders the decorative, `aria-hidden` background illustration behind the app; it respects `prefers-reduced-motion`.
- **Home view polling**: `HomeView` renders `HealthInfo` (`useHealth` → `fetchHealth`), `StatusInfo` and `PeersInfo` (`useStatus`/`usePeers` → `fetchStatus`/`fetchPeers` from `src/api/backend.ts`). All composables poll every 10 s via recursive `setTimeout` and set their data to `null` on errors. `PeersInfo` renders peers generically via `Object.entries` because the peer item fields are still unknown (`Peer = Record<string, unknown>`). `FilesInfo` (`useFiles` → `fetchFiles`) sits below the fixed cards in normal flow and renders a collapsible tree built from `path` by `buildFileTree` (`src/utils/fileTree.ts`); resource paths start with `/`, `kind` is `file` or `folder`. `useFiles` loads pages of 200 and exposes `loadMore()`; `FilesInfo` emits `load-more` when its bottom sentinel becomes visible (`IntersectionObserver`), and each poll reloads at least the already loaded entries.
- **Backend**: dev API at `http://10.0.0.178:3000` (`.env.development`); `GET /health` returns `{ status, version, uptime_seconds }`.

## Testing

- Vitest + jsdom; unit tests live in `__tests__/` folders next to the code they cover.
- Env-dependent modules: use `vi.stubEnv` + `vi.resetModules()` + dynamic import (see `src/config/__tests__/env.spec.ts`).
- Mock `fetch` via `vi.stubGlobal`. The oxlint rule `vitest/require-mock-type-parameters` requires type parameters on `vi.fn()`, e.g. `vi.fn<typeof fetch>()`; cast partial Response mocks with `as Response`.
- Lifecycle-dependent composables: mount a host component with `defineComponent` + `h()` render (no `template:` string — Vite uses the runtime-only build without a compiler) via @vue/test-utils.
- Fake timers: `vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })` — leave `setImmediate` real, otherwise `flushPromises()` hangs.
- Router guard tests: `vi.resetModules()` + dynamic import of `@/router`, with a fresh Pinia via `setActivePinia(createPinia())` and the view components mocked (see `src/router/__tests__/index.spec.ts`).
- Mock modules in composable/view tests via `vi.mock('@/api/health', ...)` `vi.mock('@/api/backend', ...)`, or `vi.mock('@/composables/useHealth', ...)` / `useStatus`; use `vi.mocked()` for type safety.
