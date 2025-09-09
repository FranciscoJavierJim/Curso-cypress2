import { defineConfig } from 'cypress'

export default defineConfig({
  fixturesFolder: "cypress/fixtures",
  e2e: {
    setupNodeEvents(on, config) {},
    baseUrl: 'http://localhost:8888',
  },
})



// primeramente estaba:         fixturesFolder: false,

