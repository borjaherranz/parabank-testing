class NewAccountPage {

    constructor(page) {
        this.page = page;
        this.accountType = page.locator('#type');
        this.accountId = page.locator('#fromAccountId');
        this.openAccountButton = page.getByRole('button', { name: 'Open New Account' });
    }

    async openNewAccount(accountType, accountId) {
        await this.accountType.selectOption(accountType);
        await this.accountId.selectOption(accountId);
        await this.openAccountButton.click();
    }
}

module.exports = { NewAccountPage };