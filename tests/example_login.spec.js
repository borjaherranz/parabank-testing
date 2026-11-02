const {expect, test} = require('@playwright/test');

test('First playwright test', async ({ browser })=> {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://google.es')
});

test.only("Page playwright test", async ({ page })=>  {

    // Variables
    const username = page.locator("#username");
    const password = page.locator("#password");
    const radioButton = page.locator("#usertype");
    const checkBox = page.locator("#terms");
    const signInButton = page.locator("#signInBtn");
    const locatorErrorMessage = page.locator("[style*='block']");
    const products = page.locator(".card-body a");

    // Navigation
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")

    // Trigger the error login
    await username.fill("rahulshettyacademy");
    await password.fill("learning")
    await signInButton.click();

    await expect(locatorErrorMessage).toContainText("Incorrect");

    // Access to the private area
    await username.fill("rahulshettyacademy");
    await password.fill("learning")
    await signInButton.click();

    // Get the first product
    const iphone = await products.first().textContent();
    console.log(iphone)
 
});
