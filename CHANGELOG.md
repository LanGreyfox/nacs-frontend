# Changelog

## [0.1.2] - UNRELEASED

### Added

- Added the NACS icon to the README and configured it as the SVG favicon with a matching theme color.
- Added an authenticated app header with the username and a logout action.
- Added decorative, reduced-motion-aware background illustrations.

### Changed

- Overhauled the UI with a dark navy and cyan/teal theme derived from the icon, responsive card layout, and shared style primitives.
- Removed unused Vue starter scaffold files and the `/about` route.

### Security

- Fixed reported CVEs in transitive dependencies by updating and overriding `glob` to 14.0.2 and `minimatch` to 11.0.6.
- Updated related transitive dependencies, including `path-scurry` to 3.0.0 and `brace-expansion` to 5.0.12.
- Verified the updated dependency tree with `npm audit`; no vulnerabilities were reported.
