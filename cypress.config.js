import { defineConfig } from 'cypress';
export default defineConfig({ e2e: { baseUrl: 'http://localhost:3000', specPattern: 'tests/web/**/*.cy.js', supportFile: false, video: false, screenshotOnRunFailure: true, viewportWidth: 1365, viewportHeight: 900 } });
