# Playwright Escalation

[![Playwright Tests](https://github.com/Samin-Zaman1/playwright-escalation/actions/workflows/playwright.yml/badge.svg)](https://github.com/Samin-Zaman1/playwright-escalation/actions/workflows/playwright.yml)

A Playwright + TypeScript suite I'm building up step by step, from first login test to a CI pipeline, in the way a real project's test framework grows. It tests the [SauceDemo](https://www.saucedemo.com) shop in the browser and the REST API of [learners-hub](https://github.com/Samin-Zaman1/learners-hub), my LMS test target.

## What it covers
| Area | Tests |
|---|---|
| **Login** | Valid sign-in lands on the inventory; a locked-out user sees the error and stays on the login page |
| **Inventory and cart** | The product list loads; adding a product puts it in the cart; checkout details move on to the next step |
| **Checkout, end to end** | Add to cart → checkout → overview → finish → order confirmed |
| **API: authentication** | Health check; student login returns a token and role; a wrong password returns 401 with no token |
| **API: authorization** | The upcoming schedule with a valid token, and 401 with an invalid one |
| **API: basics** | GET and POST against JSONPlaceholder |

The UI tests run in Chromium, Firefox and WebKit on every push. The wrong-password test first documented a bug: learners-hub answered with `201 { ok: false }` instead of 401, so the test was marked `test.fail()` as a known defect. Once the API was fixed, it became a normal test expecting the 401.

## How it's built
- **Page Object Model:** one class per page in `pages/` (login, inventory, cart, checkout, overview, complete), with locators by role, placeholder and `data-test` id.
- **Custom fixtures:** `fixtures/fixtures.ts` gives each test the page objects it asks for, ready to use.
- **Log in once:** a `setup` project signs in and saves the session (`storageState`). The browser tests depend on it and start already logged in.
- **Projects:** `setup`, `api` (with its own `baseURL`), `chromium`, `firefox` and `webkit`.
- **Secrets:** credentials come from `.env` locally and from repository secrets in CI, through `utils/env.ts`, which fails fast and names any variable that's missing.
- **Debugging:** traces, screenshots and videos are kept for failed tests, and CI uploads the HTML report.

## Run it
```
npm ci
npx playwright install
cp .env.example .env          # then fill it in
npm test                      # browser tests, all three browsers
npm run test:api              # API tests (needs learners-hub running on localhost:4000)
npm run report                # open the last HTML report
```

## Layout
```
pages/      page objects
fixtures/   test fixtures that provide the page objects
tests/      UI specs, auth.setup.ts, and api/ specs
utils/      environment variables, checked at start-up
.github/    CI: the browser tests on every push and pull request
```

## Next
- Mobile viewports and more negative paths (empty cart, missing checkout fields)
- The API tests in CI, against a learners-hub container
