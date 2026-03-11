// ***********************************************************
// This example support/e2e.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';

Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("Script error") ||
    err.message.includes("allMeta") ||
    err.message.includes("removeChild") ||
    err.message.includes("productPromotionDiv") ||
    err.message.includes("reading 'style'") ||
    err.message.includes("Installations: Create Installation request failed") ||
    err.message.includes("installations/request-failed")
  ) {
    return false;
  }
});