# 01Cloud UI

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

A React-based frontend for the 01Cloud platform. This application provides the user interface for managing organizations, projects, applications, environments, clusters, billing, support workflows, and related day-to-day cloud operations.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Runtime Configuration](#runtime-configuration)
- [Available Scripts](#available-scripts)
- [Docker and Make Targets](#docker-and-make-targets)
- [Testing and Code Quality](#testing-and-code-quality)
- [Spec-Driven Development (Spec Kit)](#spec-driven-development-spec-kit)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [Security](#security)
- [License](#license)

---

## Overview

`01cloud` is a frontend app written primarily in React, TypeScript, and JavaScript. It integrates with the 01Cloud backend APIs and websocket endpoints to support workflows such as:

- Authentication
- Organization and Project management
- Application and Environment lifecycle management
- Cluster provisioning and infrastructure visibility
- CI/CD, Logs, Monitoring, and Alerts
- Billing and payment flows
- Support ticketing and Notifications

The repository also includes unit tests, linting, Docker targets, issue templates, pull request templates, and pre-commit automation to support collaborative open source development.

---

## Key Features

- Multi-area product UI spanning projects, apps, environments, clusters, organizations and notifications. 
- Runtime-configurable frontend endpoints loaded through `public/config.js`.
- Redux and saga based state management across major application modules.
- Internationalization support with locale resources under `src/locales/`.
- Extensive component and page-level test coverage using Jest and React Testing Library.
- Contributor safeguards through `pre-commit`, `codespell`, `gitleaks`, YAML validation, and stylelint.

---

## Tech Stack

- React 16
- TypeScript and JavaScript
- React Router v5
- Redux and Redux Saga
- Material-UI v4
- Jest 30, Enzyme, and React Testing Library
- Vite 8 (dev server and production build)
- ESLint 9 (flat config)
- Node.js 26 LTS
- GitHub Spec Kit for spec-driven development

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js 26 LTS (see [`.nvmrc`](./.nvmrc); with nvm run `nvm use`)
- npm 11+
- Docker (optional, for containerized lint/test/build workflows)
- `pre-commit` (optional, but recommended for contributors)

### Installation

1. Clone the repository.
2. Install dependencies from the lockfile:

```bash
npm ci
```

3. Create the runtime config file used by the app shell:

```bash
cp public/config.sample.js public/config.js
```

4. Review and update the values in `public/config.js` for your environment.
5. Start the development server:

```bash
npm start
```

The app will usually be available at `http://localhost:3000`.

---

## Runtime Configuration

This project loads runtime settings from `public/config.js`, which `index.html` loads as a plain (non-module, unbundled) script before the React application boots, so it can be swapped per environment without rebuilding.

Typical values include:

- API base URL
- websocket endpoint
- OAuth provider endpoints and client IDs
- reCAPTCHA site key
- payment provider URL
- message origin URL

Recommended practices:

- Treat `public/config.js` as environment-specific configuration.
- Do not commit production secrets or sensitive values.
- Prefer safe placeholder values in sample files.
- Keep `public/config.sample.js` as the template contributors can copy locally.

---

## Available Scripts

The following npm scripts are defined in [`package.json`](./package.json):

- `npm start`: Run the Vite development server on port 3000.
- `npm run build`: Create a production build in `build/` (runs `generate-build-meta` first).
- `npm run preview`: Serve the production build locally.
- `npm test`: Run the Jest test suite.
- `npm run test:coverage`: Run tests with coverage output (`coverage/lcov.info`).
- `npm run typecheck`: Type-check the TypeScript sources with `tsc --noEmit`.
- `npm run lint`: Run ESLint against `src/**/*.js`.
- `npm run lint:fix`: Run ESLint with autofixes.
- `npm run generate-build-meta`: Write `public/meta.json`, which `react-clear-cache` uses to detect new deployments.

### Service worker

Older builds (Create React App) registered a caching service worker at `/service-worker.js`. The app no longer uses one: `public/service-worker.js` is a self-destroying worker that clears those caches and unregisters itself for returning users. Serve it with `Cache-Control: no-cache` and keep it deployed.

---

## Docker and Make Targets

The repository includes a multi-stage [`Dockerfile`](./Dockerfile) and a small [`Makefile`](./Makefile).

Use Docker targets directly:

```bash
docker build . --target lint
docker build . --target test
docker build . --target build
```

Or use the provided Make targets:

```bash
make lint
make unit-test
```

---

## Testing and Code Quality

Before opening a pull request, it is a good idea to run the core checks locally:

```bash
npm run lint
npm test
npm run typecheck
npm run build
```

This repository also includes a [`pre-commit` configuration](./.pre-commit-config.yaml) with checks such as:

- YAML validation
- large file detection
- codespell
- gitleaks secret scanning
- stylelint for CSS/SCSS files

To enable the hooks locally:

```bash
pre-commit install
pre-commit run --all-files
```

---

## Spec-Driven Development (Spec Kit)

This repository is set up with [GitHub Spec Kit](https://github.com/github/spec-kit) for Claude Code.
The project principles live in [`.specify/memory/constitution.md`](./.specify/memory/constitution.md), and the
`/speckit-*` skills are in `.claude/skills/`.

Typical flow for a new feature, run inside Claude Code from the repository root:

1. `/speckit-specify <what and why>` writes `specs/NNN-feature/spec.md`.
2. `/speckit-clarify` (optional) resolves ambiguities.
3. `/speckit-plan <tech choices>` writes `plan.md`.
4. `/speckit-tasks` writes `tasks.md`.
5. `/speckit-analyze` (optional) checks consistency.
6. `/speckit-implement` builds it.

To upgrade: `specify self upgrade` then `specify integration upgrade claude`.

---

## Project Structure

A simplified view of the repository:

```text
.
|-- .github/                 # GitHub workflows, issue templates, PR template
|-- public/                  # Static assets and runtime config template
|-- src/
|   |-- components/          # Reusable UI components
|   |-- containers/          # App-level containers and route wrappers
|   |-- constants/           # Shared constants and route definitions
|   |-- helpers/             # Utility helpers
|   |-- locales/             # i18n translation resources
|   |-- models/              # Frontend data models
|   |-- pages/               # Feature and route-level pages
|   |-- redux/               # Store setup
|   |-- services/            # API/service integrations
|   |-- test/                # Unit and integration-style tests
|   `-- theme/               # Theming and UI overrides
|-- Dockerfile
|-- Makefile
|-- package.json
`-- README.md
```

---

## Contributing

Contributions are welcome! Please read the [Contributing Guidelines](CONTRIBUTING.md) before submitting a pull request. By participating in this project, you agree to abide by its terms.

If you have an idea, found a bug, or want to improve the project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push to your branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## Security

If you discover a security vulnerability, please do **not** open a public issue. Instead, refer to our [Security Policy](SECURITY.md) for responsible disclosure instructions.

---

## License

This project is licensed under the [Apache 2.0 License](LICENSE).

Copyright © 2026 BerryBytes and 01cloud-ui contributors.