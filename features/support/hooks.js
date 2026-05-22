const { Before, After, BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

// Set a global timeout for Cucumber steps (e.g., 70 seconds)
setDefaultTimeout(70000);

BeforeAll(async function () {
    // Launch the browser once for all tests
    global.browser = await chromium.launch({ headless: false });
});

AfterAll(async function () {
    // Close the browser after all tests
    await global.browser.close();
});

Before(async function () {
    // Create a new context and page for each scenario to ensure isolation
    this.context = await global.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function () {
    // Close the page and context after the scenario
    await this.page.close();
    await this.context.close();
});