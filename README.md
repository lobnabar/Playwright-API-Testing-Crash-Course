# Playwright API Testing Crash Course

A learning project for testing the [Restful Booker](https://restful-booker.herokuapp.com) API with Playwright. The test suite exercises booking creation, retrieval, updates, deletion, authentication, and query parameters using Playwright's API request fixture.

## Tech stack

- Node.js and npm
- TypeScript Playwright test files, with a JavaScript utility module
- `@playwright/test`
- Restful Booker demo API

## Project structure

```text
.
├── .github/workflows/       # GitHub Actions test workflow
├── test-data/               # JSON request bodies and demo auth payload
├── tests/                   # API tests (GET, POST, PUT, PATCH, DELETE, query params)
├── utilis/                  # Shared helpers (for example, string formatting)
├── playwright.config.ts     # Test discovery, base URL, browser project, and reporter
├── package.json             # Dependencies
└── package-lock.json        # Locked dependency versions
```

The project does not currently use the Page Object Model: tests call the API directly through Playwright's `request` fixture, with shared payloads and a small helper in `utilis/`.

## Prerequisites

- Node.js LTS and npm
- Access to the Restful Booker demo API

## Install

From the project root:

```sh
npm ci
npx playwright install chromium
```

## Run tests

Run the full suite:

```sh
npx playwright test
```

Run a single spec:

```sh
npx playwright test tests/patch-request-08.spec.ts
```

Playwright is configured to run the Chromium project and write an HTML report.

## View the HTML report

After running tests, open the report with:

```sh
npx playwright show-report
```

The generated report is written to `playwright-report/`. Test results are written to `test-results/`; both directories are excluded from Git.

## GitHub Actions

The workflow in `.github/workflows/playwright.yml` runs the test suite on pushes and pull requests targeting `main` or `master`, and uploads the HTML report as a workflow artifact.
