# NACS Frontend — Branding & UI Modernization Plan

Status: draft, nothing implemented yet.

Source asset: [`icon.svg`](./icon.svg) (currently untracked in the project root).

## Icon analysis

| Role             | Color / value                                            |
| ---------------- | -------------------------------------------------------- |
| Background       | gradient `#172c46` → `#091524` (diagonal)                |
| Surface / nodes  | `#10243a`                                                |
| Accent (primary) | gradient `#72e5df` → `#27a4cc`, flat `#70dedb`           |
| Shape language   | rounded square (`rx=54` on 256), 7–8 px strokes, round caps, network/storage-topology motif |

This gives a **dark, deep-navy UI with cyan/teal accents**, which fits the existing dark monitor/ops-console use case and replaces the default Vue scaffold theme.

## 1. Add the icon to README.md

- Place the icon at the top of [`README.md`](./README.md), centered above the `# NACS Frontend` title, using a plain HTML block (GitHub-compatible):

  ```html
  <p align="center">
    <img src="./public/icon.svg" alt="NACS logo" width="128" height="128" />
  </p>
  ```

- Add a short project tagline/description line below the title if it improves the header (optional, keep existing intro paragraph).
- Ensure the icon path used in README matches the final location of the asset after step 2 (if the icon stays in the repo root, use `./icon.svg`).
- README is documentation only; no validation needed beyond checking the rendered path.

## 2. Set the icon in the project (favicon)

- Move/copy the icon into [`public/`](./public) as `public/icon.svg` (Vite copies `public/` to the dist root, so it is served at `/icon.svg` in dev and production and stays usable by README).
- Update [`index.html`](./index.html):
  - Replace `<link rel="icon" href="/favicon.ico">` with `<link rel="icon" type="image/svg+xml" href="/icon.svg" />`.
  - Add `<meta name="theme-color" content="#172c46" />` (matches icon background and mobile browser chrome).
  - Fix leftover Vite scaffold metadata while touching the file: `<title>NACS App</title>` (or `NACS — Network Attached Client Storage`), set `<html lang="en">`.
- Delete the obsolete Vite `public/favicon.ico` (or, as an optional fallback, generate `favicon.ico` / `apple-touch-icon.png` from the SVG; not required since all target browsers support SVG favicons).
- Verify the built `dist/` contains `icon.svg` and `index.html` references it.
- Keep `icon.svg` as the single source of truth for the logo (reuse it in the app header / login screen via import or `/icon.svg`).

## 3. UI overhaul based on the icon colors

Goal: replace the Vue starter styling with a coherent NACS design system, without changing application behavior, API calls, or existing accessible structure/text that tests rely on.

### 3.1 Design tokens and global styles

- Rewrite [`src/assets/base.scss`](./src/assets/base.scss):
  - Remove the Vue scaffold palette (`--vt-*`, Vue green links, `prefers-color-scheme` switching) and define NACS tokens:
    - Backgrounds: `--nacs-bg-deep: #091524`, `--nacs-bg: #172c46`, `--nacs-surface: #10243a`, translucent card surfaces.
    - Accents: `--nacs-accent: #70dedb`, `--nacs-accent-start: #72e5df`, `--nacs-accent-end: #27a4cc`, accent gradient.
    - Text: light `#e8f1f8`, muted `#9fb3c8`, inverted text on accent.
    - Semantic status: online/success derived from cyan-green, warning/offline amber/red that remain readable on dark navy.
    - Radius, spacing, shadow/glow, transition tokens.
  - Keep a readable sans-serif system font stack (no external font requests).
  - Set dark navy background, light text, `color-scheme: dark`, sensible focus-visible styles for accessibility.
- Rewrite [`src/assets/main.scss`](./src/assets/main.scss):
  - Remove the Vite starter `#app` grid (`1fr 1fr`), body flex-centering and green link styles.
  - Use a centered, responsive max-width container with fluid padding.
  - Provide shared utility/component classes for cards, eyebrows, headings, endpoint chips, status badges and buttons so the duplicated per-component CSS can be reduced.

### 3.2 App shell and navigation

- Update [`src/App.vue`](./src/App.vue):
  - Remove the hidden Vue scaffold header and unused scaffold imports.
  - Add a slim app header: NACS icon + name, and on authenticated pages the username and a logout action (uses `useAuthStore`, clears credentials and redirects to `login`).
  - Host the decorative background layer behind the router view (see 3.4).
- Clean up leftover scaffold only where it touches the UI: `HelloWorld`, `WelcomeItem`, `TheWelcome`, Vue icon components, `AboutView` route/component, `counter` store and `src/assets/logo.svg` — confirm via search that nothing else imports them before deleting. Keep this separate from visual changes so behavior changes stay reviewable (optional cleanup step).

### 3.3 Component and view restyling

Apply a consistent visual language (translucent navy cards, subtle cyan border/glow, accent gradient details, improved spacing and hierarchy) while keeping markup, props, emits, labels, roles and visible text intact:

- [`HomeView.vue`](./src/views/HomeView.vue): replace fixed `grid-template-columns: repeat(3, 24rem)` with responsive CSS grid (`repeat(auto-fit, minmax(18rem, 1fr))`); Files card spans full width.
- [`StatusInfo.vue`](./src/components/StatusInfo.vue), [`PeersInfo.vue`](./src/components/PeersInfo.vue), [`HealthInfo.vue`](./src/components/HealthInfo.vue):
  - Use shared card/header/eyebrow/endpoint/status styles instead of repeated scoped CSS.
  - Replace hardcoded status colors (`#8a5a00`, `#187448`) with theme tokens.
  - Style the transfer progress bar with the accent gradient and improve long-value wrapping.
- [`FilesInfo.vue`](./src/components/FilesInfo.vue) and [`FileTreeNode.vue`](./src/components/FileTreeNode.vue):
  - Style tree disclosure markers, hover/focus states, monospace paths, file metadata.
  - Add a subtle scroll area / max height for very long trees if it improves usability.
- [`LoginView.vue`](./src/views/LoginView.vue): centered card with icon, brand heading, styled inputs, visible focus states, accent primary button, error alert styled with warning tokens. Keep `h1` text `Login`, input names, `form` submit and `[role="alert"]` unchanged (tests depend on them).
- Keep existing component tests (`StatusInfo`, `PeersInfo`, `FilesInfo`, `HomeView`, `LoginView`) and e2e login redirect test passing; adjust tests only if accessible/documented behavior intentionally changes.

### 3.4 Background illustrations

- Add decorative, non-interactive background visuals inspired by the icon's network/storage motif, behind all content:
  - Option A (preferred): a dedicated `src/components/BackgroundDecor.vue` (or CSS-only in `App.vue`) containing inline SVG elements — connecting nodes/arcs, soft radial cyan/teal glows, subtle dotted grid — at low opacity and `aria-hidden="true"`, `pointer-events: none`, fixed/absolute positioned behind `#app`.
  - Ensure text contrast stays above WCAG AA; decorations must not reduce readability of cards.
  - Respect `prefers-reduced-motion`: disable any slow float/pulse animation and provide a static fallback.
  - No runtime image/network requests; keep SVG lightweight.
- Verify responsive behavior on mobile/tablet/desktop widths (background decorations clip cleanly, no horizontal scrollbar).

### 3.5 Documentation

- Update [`AGENTS.md`](./AGENTS.md) / README conventions if new shared style classes or components (`BackgroundDecor`, app header/logout) are introduced.
- Add a brief `CHANGELOG.md` entry under the unreleased section if the project convention expects UI changes there (optional).

## Verification

- `npm run type-check`
- `npm run test:unit -- run`
- `npm run lint`
- `npm run build` and inspect `dist/index.html` + `dist/icon.svg`
- `npm run test:e2e`
- Manual check in `npm run dev` (requires reachable backend): login page, home cards, file tree, header/logout, favicon in browser tab, responsive layout, reduced-motion mode, keyboard focus states.

## Open decisions to confirm before implementation

1. **Theme scope**: dark-only theme matching the icon (recommended), or additional light-theme variant?
2. **Scaffold cleanup**: include removal of unused Vue starter files (`HelloWorld`, `TheWelcome`, `AboutView`, `counter` store, etc.) in the same change, or keep the scope strictly to styling?
3. **App header**: add a top bar with icon, app name, username and logout (recommended), or keep the minimal page-only layout?
