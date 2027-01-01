const {Given, When, Then} = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');

// Import the data for the register
const [userData] = require('../../utils/RegisterUserTestData.json');

// Variables
let newAccountId = null;
let initialAccount = 515.50;

Given('a new customer with unique registration data', async function() {
    this.homePage = this.pageObjectManager.getHomePage();
    await this.homePage.goToRegisterNewUser();
});

When('the customer registers', async function() {
    // Randomize the `firstname` and `username`
    const id = Math.floor(Math.random()*10000);
    this.userData = {
        ...userData,
        firstName: `${userData.firstName}${id}`,
        username: `${userData.username}.${id}`
    };
    this.registerUser = this.pageObjectManager.getRegisterNewUserPage();
    await this.registerUser.registerNewUser(this.userData);
});

Then('the customer account is created', async function() {
    await expect(this.registerUser.successMessage).toHaveText('Your account was created successfully. You are now logged in.');
});

When('the customer selects to open a new account', async function() {
    this.accountMenuPage = this.pageObjectManager.getAccountMenuPage();
    await this.accountMenuPage.navigateToView('Open New Account');
});

When('the customer opens a new {string} account type', async function(accountType) {
    this.accountType = accountType;
    this.newAccountPage = this.pageObjectManager.getNewAccountPage();
    await this.newAccountPage.openNewAccount(accountType);
});

Then('a new account is created', async function() {
    await expect(this.newAccountPage.newAccountId).toHaveRole('link');
    await expect(this.newAccountPage.newAccountId).toHaveText(/^\d+$/);
    newAccountId = await this.newAccountPage.getNewAccountId();
});

When('the customer clicks on checking accounts overview', async function() {
    await this.accountMenuPage.navigateToView('Accounts Overview');
});

Then('the already created account appeared in the contracts overview', async function() {
    this.accountsOverviewPage = this.pageObjectManager.getAccountsOverviewPage();
});

Then('the expected account information for all accounts matches', async function() {
    const discount = 100.00;
    const balance = `$${(initialAccount - discount).toFixed(2)}`;
    
    await expect(this.accountsOverviewPage.getFirstAccountId()).not.toHaveText(newAccountId);
    await expect(this.accountsOverviewPage.getFirstAccountBalance()).toHaveText(balance);
});

When('the customer access to the account details', async function() {
    await this.accountsOverviewPage.navigateToAccountDetail(newAccountId);
});

Then('the account detail matches', async function() {
    this.accountDetailPage = this.pageObjectManager.getAccountDetailsPage();
    await expect(this.accountDetailPage.accountNumber).toHaveText(newAccountId);
    await expect(this.accountDetailPage.accountType).toHaveText(this.accountType);
});

When('the customer access to the fund transactions associated' , async function() {
    this.transferFundsPage = this.pageObjectManager.getTransactionDetailsPage();
    await this.accountDetailPage.navigateToAccountDetail();
});

Then('the information about the fund transactions matches', async function() {
    await expect(this.transferFundsPage.description).toContainText('Funds Transfer Received');
    await expect(this.transferFundsPage.type).toHaveText('Credit');
    await expect(this.transferFundsPage.amount).toHaveText('$100,00');    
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