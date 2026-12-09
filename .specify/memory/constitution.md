# 01Cloud UI Constitution

This constitution describes how 01Cloud UI is already built and the rules every change follows.
It applies to all specs, plans, tasks and code produced for this repository.

## Core Principles

### I. Established Stack First

- New code MUST use the existing stack: React 16 with TypeScript or JavaScript, Material-UI v4,
  Redux with redux-saga, React Router v5 and i18next, built with Vite 8 on Node.js 26 LTS
  (pinned in `.nvmrc`).
- New code MUST follow the existing layout in `src/`: feature screens in `pages/<area>/` with
  their actions, reducers and sagas in `pages/<area>/redux/`; reusable UI in `components/`;
  API clients in `services/`; shared models in `models/`; helpers in `helpers/`.
- Adding another UI framework, state library, router or build tool MUST go through a
  constitution amendment.

Rationale: a single, predictable stack keeps a large codebase (about 900 source files) reviewable
and lets any contributor find and change code quickly.

### II. Tests Accompany Every Change (NON-NEGOTIABLE)

- Every feature and bug fix MUST ship with Jest tests under `src/test/`, mirroring the path of
  the code under test, written with Enzyme or React Testing Library.
- `npm test` MUST pass before a change is merged.
- Tests MUST NOT be deleted, skipped or weakened to make a change pass; a stale test is fixed
  so it asserts the intended behaviour.

Rationale: the UI drives real infrastructure (clusters, environments, billing); regressions are
costly, and the test suite is the main safety net.

### III. Quality Gates

- `npm run lint` (ESLint 9 flat config) MUST report 0 errors.
- `npm run build` MUST succeed.
- `npm run typecheck` MUST NOT gain new errors compared with the target branch.
- The pre-commit hooks (YAML check, codespell, gitleaks, stylelint) MUST pass.

Rationale: automated gates catch defects before review and keep the main branch releasable.

### IV. Runtime Configuration and Security

- Environment-specific values (API and websocket endpoints, OAuth clients, Auth0, reCAPTCHA keys)
  MUST come from `public/config.js` through `window.config`; they MUST NOT be hardcoded or baked
  into the bundle.
- Secrets, tokens and credentials MUST NOT be committed; `public/config.sample.js` holds only
  placeholders.
- HTTP calls MUST go through the shared axios setup in `src/services/configureAxios.js`, which
  applies auth headers, response unwrapping, session-expiry handling and retries.

Rationale: one image is deployed to several environments, and central request handling keeps
authentication and error behaviour consistent.

### V. Consistent UX and Internationalization

- User-facing text MUST use react-i18next translation keys with entries in `src/locales/`.
- Screens MUST reuse the shared building blocks (toast notifications, confirmation popups,
  loaders, skeletons) and the theme in `src/theme/` instead of one-off styles or widgets.

Rationale: shared components and translations give users a coherent product and keep future
localisation possible.

### VI. Minimal, Current Dependencies

- New dependencies MUST be justified in the plan; prefer the existing libraries and the
  platform (for example, native `WebSocket` and `fetch`).
- `package-lock.json` MUST be committed; installs MUST use `npm ci` and MUST NOT need
  `--legacy-peer-deps` or `--force`.
- Deprecated packages SHOULD be upgraded or replaced rather than pinned; any package that is
  knowingly kept on a deprecated line MUST be listed with its reason in the plan.

Rationale: fewer, maintained dependencies mean fewer vulnerabilities and easier upgrades.

## Technology and Security Constraints

- Runtime: Node.js 26 LTS for development, CI and the Docker build stages.
- Browser support follows the `browserslist` entry in `package.json`.
- The production image serves the static `build/` output through nginx; `public/service-worker.js`
  is a self-destroying worker that MUST stay deployed and be served with `Cache-Control: no-cache`.
- Known legacy constraints, kept until a dedicated migration spec: React 16, Material-UI v4,
  Enzyme with the React 16 adapter, recharts 2 and Carbon Charts v10.

## Development Workflow

- Work is done on short-lived branches with Conventional Commit messages that follow
  `commitlint.config.cjs`, and is merged through pull requests.
- Non-trivial features follow Spec Kit: `/speckit-specify` → (`/speckit-clarify`) →
  `/speckit-plan` → `/speckit-tasks` → (`/speckit-analyze`) → `/speckit-implement`. Each plan
  includes a Constitution Check against these principles.
- Reviewers verify the quality gates (Principle III) and tests (Principle II) before approving.

## Governance

- This constitution supersedes ad-hoc practices. Where a guide or habit conflicts with it,
  the constitution wins.
- Amendments are made by pull request that updates this file, explains the change and its
  impact, and bumps the version: MAJOR for removing or redefining a principle, MINOR for adding
  a principle or section or materially expanding guidance, PATCH for clarifications and wording.
- Every pull request review MUST confirm compliance; any justified exception MUST be recorded
  in the plan's Complexity Tracking section.

**Version**: 1.0.0 | **Ratified**: 2026-12-07 | **Last Amended**: 2026-12-07
