## [1.6.2](https://github.com/ericthayer/agents-config/compare/v1.6.1...v1.6.2) (2026-12-20)


### Bug Fixes

* publish presets under the [@agentsconfig](https://github.com/agentsconfig) npm scope ([#25](https://github.com/ericthayer/agents-config/issues/25)) ([21ffaf3](https://github.com/ericthayer/agents-config/commit/21ffaf3d1981b8c68c393b9cadb10e71ae44ef0b))

## [1.6.1](https://github.com/ericthayer/agents-config/compare/v1.6.0...v1.6.1) (2026-10-04)


### Bug Fixes

* publish checkout by normalizing release tag inputs ([#21](https://github.com/ericthayer/agents-config/issues/21)) ([7eefa21](https://github.com/ericthayer/agents-config/commit/7eefa21ff2034570bc5496b209ca35f7efdd0665))

# [1.6.0](https://github.com/ericthayer/agents-config/compare/v1.5.0...v1.6.0) (2026-09-24)


### Features

* add React, Angular, and Vue agent configuration packages ([#17](https://github.com/ericthayer/agents-config/issues/17)) ([1e7ba98](https://github.com/ericthayer/agents-config/commit/1e7ba98edb3e703257350497b7d6ebccc67749e9))

# Unreleased

### Added

- Separate `@agents-config/react`, `@agents-config/angular`, and
  `@agents-config/vue` packages backed by a shared configuration engine.
- Stack selection through installed packages or `--stack`, with native Angular
  and Vue scaffolding, routing, forms, state, testing, and codebase analysis.
- Explicit unattended initialization and analysis with `--yes`.
- Synchronized package releases with artifact-verified retries and protection
  against downgrading newer default installations.

### Fixed

- Preserve nested consumer skill files unless `--force` is requested, retain
  custom configuration and rule content, and report retained stack-switch files.
- Generate adapter references from the selected assets with correct relative
  paths; prevent framework-specific guidance from leaking into other presets.

The existing `agents-config` package remains a compatible React entry point.
No package is deprecated, and this change does not publish to npm.

# [1.5.0](https://github.com/ericthayer/agents-config/compare/v1.4.3...v1.5.0) (2026-06-14)


### Features

* add external agent-skills integration guidance and CLI hints ([77cb9a3](https://github.com/ericthayer/agents-config/commit/77cb9a35a138f0f8823a66e5c471caaaee09501c))
* remove ABOUT.md and update README with rationale for agents-config ([60300af](https://github.com/ericthayer/agents-config/commit/60300af60d5ae20416162b60ef73aea3efe88e08))
* resolve Semantic Release EOTP failure by decoupling npm publish ([cfbe1c6](https://github.com/ericthayer/agents-config/commit/cfbe1c6ac99a6df1446d23f7224c12f9a88a9c2b))

# [1.6.0](https://github.com/ericthayer/agents-config/compare/v1.5.0...v1.6.0) (2026-06-14)


### Features

* remove ABOUT.md and update README with rationale for agents-config ([60300af](https://github.com/ericthayer/agents-config/commit/60300af60d5ae20416162b60ef73aea3efe88e08))

# [1.5.0](https://github.com/ericthayer/agents-config/compare/v1.4.3...v1.5.0) (2026-06-14)


### Features

* add external agent-skills integration guidance and CLI hints ([77cb9a3](https://github.com/ericthayer/agents-config/commit/77cb9a35a138f0f8823a66e5c471caaaee09501c))

## [1.4.3](https://github.com/ericthayer/agents-config/compare/v1.4.2...v1.4.3) (2026-02-08)


### Bug Fixes

* remove prompt references ([#12](https://github.com/ericthayer/agents-config/issues/12)) ([b8db16a](https://github.com/ericthayer/agents-config/commit/b8db16a5ce2bc1947c44b4fbba028d4e3654e9e6))


### Reverts

* remove release trigger from static.yml (revert fd4a42c) ([819d5d9](https://github.com/ericthayer/agents-config/commit/819d5d930613c15e9990fa05b98781cd486573b6))

## [1.4.2](https://github.com/ericthayer/agents-config/compare/v1.4.1...v1.4.2) (2026-02-03)


### Bug Fixes

* clarify multi-agent maintenance challenge in documentation ([aa75032](https://github.com/ericthayer/agents-config/commit/aa75032f472a9cf5571c2f8c7288f1fb85f37289))
* use git reset to ensure release runs against latest main ([8d7e3a1](https://github.com/ericthayer/agents-config/commit/8d7e3a1e8b23da7628a508613f015bc6b06709db))

## [1.4.1](https://github.com/ericthayer/agents-config/compare/v1.4.0...v1.4.1) (2026-02-03)


### Bug Fixes

* add concurrency control to release workflow ([609bbb4](https://github.com/ericthayer/agents-config/commit/609bbb415ffe7583295d1ede97dd8a1bf7fbf25b))
* pull latest before semantic-release to avoid behind-remote issues ([bba2cbb](https://github.com/ericthayer/agents-config/commit/bba2cbb95d5eb14e59841a8f291344041750d354))

# [1.4.0](https://github.com/ericthayer/agents-config/compare/v1.3.1...v1.4.0) (2026-02-03)


### Features

* add agents-analyze CLI for codebase analysis and guided customization ([#11](https://github.com/ericthayer/agents-config/issues/11)) ([d350113](https://github.com/ericthayer/agents-config/commit/d3501133c71dca2c7eeec45c2d1bff041f19ecac))

## [1.3.1](https://github.com/ericthayer/agents-config/compare/v1.3.0...v1.3.1) (2026-02-03)


### Bug Fixes

* add release on publish ([009284c](https://github.com/ericthayer/agents-config/commit/009284cb35514ad094279b0c8a4411a734ffe7e3))
* trigger GitHub Pages deployment on release publish ([fd4a42c](https://github.com/ericthayer/agents-config/commit/fd4a42c4dd6b8d8e5b07985c3b0b1205bfc6b55a))

# [1.3.0](https://github.com/ericthayer/agents-config/compare/v1.2.2...v1.3.0) (2026-02-03)


### Features

* include .github templates and workflows in npx agents-init ([#9](https://github.com/ericthayer/agents-config/issues/9)) ([f12dfc9](https://github.com/ericthayer/agents-config/commit/f12dfc9574a5884d4970a03d201a0819112ee9ab))

## [1.2.2](https://github.com/ericthayer/agents-config/compare/v1.2.1...v1.2.2) (2026-02-01)


### Bug Fixes

* use unique temp file for PR creation to prevent conflicts ([8d504f5](https://github.com/ericthayer/agents-config/commit/8d504f5b912789563ef4a6c7bddf68a754a95255))

## [1.2.1](https://github.com/ericthayer/agents-config/compare/v1.2.0...v1.2.1) (2026-02-01)


### Bug Fixes

* add ABOUT document ([5ec04bc](https://github.com/ericthayer/agents-config/commit/5ec04bc3ad8d7e496274c70623570a7c5945e6ec))

# [1.2.0](https://github.com/ericthayer/agents-config/compare/v1.1.2...v1.2.0) (2026-02-01)


### Features

* export prompts folder and sync documentation for v1.2.0 ([9377379](https://github.com/ericthayer/agents-config/commit/937737917c961bca8a25bc88476c16c04d392a47))

## [1.1.2](https://github.com/ericthayer/agents-config/compare/v1.1.1...v1.1.2) (2026-02-01)


### Bug Fixes

* remove .npmrc ([06e65b2](https://github.com/ericthayer/agents-config/commit/06e65b2a8ddfb4b4dddd9b6155bd12db4cb28454))

## [1.1.1](https://github.com/ericthayer/agents-config/compare/v1.1.0...v1.1.1) (2026-01-31)


### Bug Fixes

* remove vercel-react-best-practices from package ([dd9975a](https://github.com/ericthayer/agents-config/commit/dd9975ae2fb2ff3d6d25f2dbdac74f75181d1c4e))
* remove vercel-react-best-practices from package ([45d330d](https://github.com/ericthayer/agents-config/commit/45d330d1dffec146db962a932e6ba9133b3bf9da))
* update readme with correct information ([e7146fd](https://github.com/ericthayer/agents-config/commit/e7146fd3db134b498568358cede4b868e34cdbe1))

# 1.0.0 (2026-01-31)


### Performance Improvements

* generalized documentation, updated core set of files ([b152c6a](https://github.com/ericthayer/agents-config/commit/b152c6a4582898aec90891e533fb9e4b983ffd06))
* setup semantic release ([a59f934](https://github.com/ericthayer/agents-config/commit/a59f93463772e4042da97eef128f36d62b1d7c0c))

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-01-31

### Added
- Web Interface Guidelines now included as core instruction for all installs
- Optional skills section in CLI completion message
- Support for `npx add-skill vercel-labs/agent-skills` for Vercel React best practices

### Changed
- Vercel React best practices no longer auto-included (now optional via add-skill)

## [1.0.0] - 2026-01-31

### Added
- Initial release
- Core rules: accessibility, component-architecture, spec-driven-development, web-performance
- Core skills: accessibility-audit, scaffold-component, integrate-gemini
- Core instructions: development-standards, web-interface-guidelines
- Support for 6 AI agents: Copilot, Claude, Cursor, Gemini, Codex, Windsurf
- Interactive CLI with project detection
- Framework/styling/database auto-detection
