# Changelog

## [0.2.0] - 2026-12-27

### Added

- Added the NACS icon to the README and configured it as the SVG favicon with a matching theme color.
- Added an authenticated app header with the username and a logout action.
- Added decorative, reduced-motion-aware background illustrations.

### Changed

- Overhauled the UI with a dark navy and cyan/teal theme derived from the icon, responsive card layout, and shared style primitives.
- Optimized the UI for readability and layout: long transfer metadata wraps cleanly, peer IDs are split into readable chunks, and the file tree scrolls in a bounded area with clearer disclosure markers.
- Removed unused Vue starter scaffold files and the `/about` route.
- Updated all dependencies to their latest compatible versions, including Vue 3.5.48, Pinia 4.1.1, Vue Router 5.7.7, Vite 8.4.6, Vitest 5.1.2, jsdom 31.3.0, ESLint 10.17.0, oxlint 1.99.0 and Prettier 3.10.3.
- Updated the Node.js engine requirement to `^22.22.2 || ^24.15.0 || >=26.0.0` to match the updated tooling.

### Security

- Updated `glob` to 15.0.16, `minimatch` to 11.0.28 and `postcss-selector-parser` to 7.2.1, and refreshed transitive dependencies such as `cross-spawn`, `parse5` and `semver`.
- Verified the updated dependency tree with `npm audit`; no vulnerabilities were reported.
