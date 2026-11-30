# Changelog

## [0.1.3]

### Added

- Added a logout button to the home view that clears the session credentials and redirects to the login page.

## [0.1.2]

### Security

- Fixed reported CVEs in transitive dependencies by updating and overriding `glob` to 14.0.2 and `minimatch` to 11.0.6.
- Updated related transitive dependencies, including `path-scurry` to 3.0.0 and `brace-expansion` to 5.0.12.
- Verified the updated dependency tree with `npm audit`; no vulnerabilities were reported.
