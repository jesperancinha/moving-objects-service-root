import { defineConfig } from "cypress";

const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("file:preprocessor", createBundler());
    },
    env: {
      TIMEOUT_CONFIG: {
        timeout: 10000
      }
    },
      includeShadowDom: true,
      video: true,
      screenshotOnRunFailure: true,
      screenshotsFolder: "cypress/screenshots",
      videosFolder: "cypress/videos",
      supportFile: `${__dirname}/cypress/support/e2e.ts`,
      specPattern: `${__dirname}/cypress/e2e/**/*.cy.{js,jsx,ts,tsx}`,
      retries: 9
  },
});
