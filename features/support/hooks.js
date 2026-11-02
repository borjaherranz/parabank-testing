const { Before, BeforeStep, After, AfterStep, Status } = require('@cucumber/cucumber');
const { chromium } = require('@playwright/test');
const { PageObjectManager } = require('../../page_object/page_object_manager.js');
const [userData] = require('../../utils/RegisterUserTestData.json');

Before({tags: '@e2e', timeout: 30_000}, async function() {
    console.log("I am first to execute");

    // Instantiate the login page
    this.browser = await chromium.launch({ headless: false });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    await this.page.goto("https://parabank.parasoft.com/parabank/index.htm"), {
        waitUntil: 'domcontentloaded'
    };

    this.pageObjectManager = new PageObjectManager(this.page);
});

BeforeStep(async()=>{
    // This steps will be executed before all steps in a secenario with tag.
    // Not needed for now
});

AfterStep(async function({result}) {
    // This hook will be executed after all steps, and take a screenshot on step failure
    if (result.status === Status.FAILED) {
      const screenshot = await this.page.screenshot({ fullPage: true });
      await this.attach(screenshot, 'image/png');
    }
  });

After(async function() {
    console.log("I am last to execute");
    if (this.context) {
        await this.context.close();
    }
    if (this.browser) {
        await this.browser.close();
    }
});