const {Given, When, Then} = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');

// Import the data for the register
const [userData] = require('../../utils/RegisterUserTestData.json')

// Variables
let newAccountId = null;

Given('a new customer with unique registration data', async function() {
    this.userData = {...userData, username: `user${Date.now()}`};

    this.homePage = this.pageObjectManager.getHomePage();
    await this.homePage.goToRegisterNewUser();
});

When('the customer registers', async function() {
    this.registerUser = this.pageObjectManager.getRegisterNewUserPage();
    await this.registerUser.registerNewUser(userData);
});

Then('the customer account is created', async function() {
    await expect(this.registerUser.successMessage).toHaveText('Your account was created successfully. You are now logged in.');
});

When('the customer selects to open a new account', async function() {
    this.accountMenuPage = this.pageObjectManager.getAccountMenuPage();
    await this.accountMenuPage.navigateToView('Open New Account');
});

When('the customer opens a new {string} account type', async function(accountType) {
    this.newAccountPage = this.pageObjectManager.getNewAccountPage();
    await this.newAccountPage.openNewAccount(accountType);
});

Then('a new account is created', async function() {
    await expect(this.newAccountPage.newAccountId).toHaveRole('link');
    await expect(this.newAccountPage.newAccountId).toHaveText('/^\d+$/');
});

When('the customer clicks on checking accounts overview', async function() {
    await this.accountMenuPage.navigateToView('Accounts Overview');
});

Then('the already created account appeared in the contracts overview', async function() {
    this.accountsOverviewPage = this.pageObjectManager.getAccountsOverviewPage();
    await this.accountsOverviewPage.navigateToAccountDetail(newAccountId);
});

When('the customer updates their contact information', async function() {});

Then('the updated information is displayed', async function() {});

When('the customer opens a new account with the minimum deposit', async function() {});

Then('the new account appears in the account overview', async function() {});

Then('the account has the required minimum balance', async function() {});

When('the customer pays a bill', async function() {});

Then('the bill payment is confirmed', async function() {});

Then('the transaction can be found by its ID, date, and amount', async function() {});

When('the customer transfers money between accounts', async function() {});

Then('the transfer is confirmed', async function() {});

When('the customer requests a loan with a down payment greater than the source balance', async function() {});

Then('the loan is denied', async function() {});

When('the customer requests a loan with a down payment equal to or less than the source balance', async function() {});

Then('the loan is approved', async function() {});

Then('a new account is created with the requested loan amount', async function() {});

When('the customer logs out', async function() {});

Then('the customer is logged out', async function() {});