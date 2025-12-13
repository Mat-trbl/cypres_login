const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // ESTO ES CLAVE: La URL base de la aplicación a testear
    baseUrl: 'https://www.saucedemo.com',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
