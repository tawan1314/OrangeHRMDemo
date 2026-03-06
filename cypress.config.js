const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
  video: false,
  screenshotOnRunFailure: true,
  defaultCommandTimeout: 10000,
  pageLoadTimeout: 60000,
  requestTimeout: 20000,
  responseTimeout: 30000,
  viewportWidth: 1280,
  viewportHeight: 720,
  chromeWebSecurity: false,
  retries: {
    runMode: 1,
    openMode: 0,
  }
});
