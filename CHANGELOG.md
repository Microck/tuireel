# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- Polish meta-demo config to production quality

### Fixed
- Fix 13 ESLint warnings across the monorepo

## [1.2.0] - 2026-03-10

### Added
- **Human pacing engine**: cadence profiles, beat resolution, and pacing provenance for natural-feeling demo playback (phases 26, 29–30)
- **Timing contracts**: delivery profile resolution, timing contract persistence, and recomposite enforcement (phases 25)
- **Capture fidelity**: recorder artifact proofs, final output continuity gates, and readable 1080p defaults (phases 31–32, 34)
- **Acceptance stability**: repeated stability entrypoint with CI enforcement (phase 35)
- **Pacing provenance in inspect**: saved pacing provenance shown in CLI and inspect reports
- **WebReel research**: documented recording pipeline and comparison with Tuireel
- **Terminal capability responder** for TUI framework compatibility
- **Meta demo video**: self-referential demo video created with Tuireel itself
- **Brand system**: drift verification script, v1.15 palette and logo regeneration, theme alignment
- **Delivery profile scaffolding** in `init` command

### Fixed
- Remove stale recorder capture helper
- Validate `deliveryProfile` in config schema
- Add scoped compositor timeout for CI reliability
- Remove empty catch in sound asset resolution
- Improve dark logo outline contrast
- Simplify meta demo script (remove unnecessary wait steps)

### Changed
- Switch to MIT license
- Collapse branding to single logo asset with filter-based outline
- Normalize Mintlify favicon config
- Lock dark-mode theme with cyan dominant, red for accents/buttons
- Remove `logo-light` variant and associated drift checks

## [1.1.0] - 2026-03-06

### Added
- Preset sound portability with installed record smoke tests and audio assertions
- Bun publish smoke gate with determinism assertions and export-surface probes
- Brand refresh milestone (v1.15 palette, social/icon asset regeneration)

### Fixed
- Normalize audit coverage row tokens for phases 10–12
- Add bun core export-surface probe and cleanup hardening
- Pin bun smoke installs to packed core tarball
- Execute bun smoke checks through bun runtime

### Changed
- Archive v1.1 milestone documentation
