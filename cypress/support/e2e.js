// Cypress support file
// Add custom commands and global configuration here

// Suppress uncaught exceptions from third-party cross-origin scripts
// loaded by the application, while preserving other failures.
Cypress.on('uncaught:exception', (err, runnable) => {
  const message = err && err.message ? err.message.toLowerCase() : '';

  // Ignore cross-origin script errors that Cypress cannot inspect.
  if (message.includes('script error')) {
    return false;
  }

  // Allow other uncaught errors to fail the test normally.
  return true;
});