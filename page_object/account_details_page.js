class AccountDetailsPage {

    constructor(page) {
        this.page = page;
        this.accountNumber = page.locator("#accountId");
        this.accountType = page.locator("#accountType");
        this.transaction = page.getByRole('link', { name: 'Funds Transfer Received' });
    }

    async navigateToTransaction() {
        await this.transaction.click();
    }

}

module.exports = { AccountDetailsPage };