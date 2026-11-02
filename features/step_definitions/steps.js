const {Given, When, Then} = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');
const {chromium} = require('@playwright/test');
const { PageObjectManager } = require('../../page_object/page_object_manager');

// Import the data for the register
const [userData] = require('../../utils/RegisterUserTestData.json')

// Constants
const newAccountLocator = '#leftPanel > ul > li:nth-child(1) > a';
const accountOverviewLocator = '#leftPanel > ul > li:nth-child(2) > a';
const transferFundsLocator = '#leftPanel > ul > li:nth-child(3) > a';
const billPayLocator = '#leftPanel > ul > li:nth-child(4) > a';
const findTransactionsLocator = '#leftPanel > ul > li:nth-child(5) > a';
const updateContactInfoLocator = '#leftPanel > ul > li:nth-child(6) > a';
const requestLoanLocator = '#leftPanel > ul > li:nth-child(7) > a';
const logOutLocator = '#leftPanel > ul > li:nth-child(8) > a';

Given('a new customer with unique registration data', async function() {
    // Instantiate the browser    
    const homePage = this.pageObjectManager.getHomePage();
    await homePage.goToRegisterNewUser();
});

When('the customer registers', async function() {
    const registerUser = this.pageObjectManager.getRegisterNewUserPage();
    await registerUser.registerNewUser(userData);
});

Then('the customer account is created', async () => {
    const registerUser = this.pageObjectManager.getRegisterNewUserPage();
    await expect(registerUser.successMessage).toBeVisible();
    await expect(registerUser.successMessage).toContainText('Your account was created successfully. You are now logged in.');
});

When('the customer logs in', async () => {
    const homePage = this.pageObjectManager.getHomePage();
    await homePage.navigateToHomePage();
});

When('the customer selects to open a new account', async () => {
    const homePage = this.pageObjectManager.getHomePage();
    const newAccountPage = this.pageObjectManager.getNewAccountPage();

    await homePage.navigateToAccountService(newAccountLocator);
});

Then('a default account exists', async () => {});

When('the customer updates their contact information', async () => {});

Then('the updated information is displayed', async () => {});

When('the customer opens a new account with the minimum deposit', async () => {});

Then('the new account appears in the account overview', async () => {});

Then('the account has the required minimum balance', async () => {});

When('the customer pays a bill', async () => {});

Then('the bill payment is confirmed', async () => {});

Then('the transaction can be found by its ID, date, and amount', async () => {});

When('the customer transfers money between accounts', async () => {});

Then('the transfer is confirmed', async () => {});

When('the customer requests a loan with a down payment greater than the source balance', async () => {});

Then('the loan is denied', async () => {});

When('the customer requests a loan with a down payment equal to or less than the source balance', async () => {});

Then('the loan is approved', async () => {});

Then('a new account is created with the requested loan amount', async () => {});

When('the customer logs out', async () => {});

Then('the customer is logged out', async () => {});