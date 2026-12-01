
# Changelog

All notable changes to this project are documented here. And do not forget to mention your name.

This project uses [Semantic Versioning](https://semver.org/) (MAJOR.MINOR.PATCH). See "Versioning" in the README.

## [1.1.0] - 2026-12-01

### Added - Temur Erkinov (230058)
- "Sort by" option on the Projects page: newest first, highest return, lowest amount or highest amount. Works together with the search and filters, and the choice stays in the URL (`?sort=return`).
- Tests for project sorting (`tests/sort-projects.test.ts`).

### Changed - Temur Erkinov (230058)
- Started using Semantic Versioning: added a Versioning section to the README, git tags (`v1.0.0`, `v1.1.0`) and GitHub releases.

### Fixed - Temur Erkinov (230058)
- `package.json` version was still 0.1.0; it now follows the changelog.

### Removed - Temur Erkinov (230058)
- File `h -u origin nihola` that was committed by mistake.

## [1.0.0] - 2026-12-01

### Added - Abdurahmon
- Initial project release.
- Investment platform functionality.
- User authentication.

[1.1.0]: https://github.com/Komil484/investment-platform/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Komil484/investment-platform/releases/tag/v1.0.0
