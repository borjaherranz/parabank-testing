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

    getFirstAccountId() {
        return this.accountsTable.getByRole('link').first();
    }

    getFirstAccountBalance() {
        return this.accountsTable.locator('tbody tr').first().locator('td').nth(1);
    }
}

module.exports = { AccountsOverviewPage };