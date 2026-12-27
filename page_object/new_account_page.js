class NewAccountPage {

    constructor(page) {
        this.page = page;
        this.accountType = page.locator('#type');
        this.accountId = page.locator('#fromAccountId');
        this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
        this.newAccountId = page.locator('#newAccountId')
    }

    async openNewAccount(accountType) {
        await this.accountType.selectOption(accountType);
        await this.accountId.selectOption({ index: 0 })
        await this.openAccountButton.click();
    }

    async getNewAccountId() {
        return await this.newAccountId.textContent().trim();
    }
}

module.exports = { NewAccountPage };