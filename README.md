# Test-Automation

A sample end-to-end UI test project built with Playwright and TypeScript, with
Jenkins CI integration.

## Run locally

Requires Node.js 20 or newer.

```sh
npm ci
npx playwright install chromium
npm test
```

The sample test adds and completes a todo item in the public
[Playwright TodoMVC demo](https://demo.playwright.dev/todomvc/). JUnit results
are written to `test-results/junit.xml`.

## Run in Jenkins

Create a Pipeline job pointing at this repository and use the included
`Jenkinsfile`. The Jenkins controller/agent must support Docker-based Pipeline
agents (Docker Pipeline plugin and access to a Docker daemon). The pipeline
uses the `node:22-bookworm` image, installs Chromium and its Linux dependencies,
runs the tests, and publishes the JUnit results.
