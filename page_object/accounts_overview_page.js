class AccountsOverviewPage {
    
    constructor(page) {
        this.page = page;
        this.accountsPanel = page.locator("#rightPanel");
        this.accountsTable = page.locator('#accountTable');
        this.welcomeUserLocator = page.locator("#leftPanel > p");
    }

    async navigateToAccountDetail(accountId) {
        await this.accountsTable.getByRole('link', { name: String(accountId) }).click();
    }
}

module.exports = { AccountsOverviewPage };