class TransferFundsPage {

    constructor(page) {
        this.page = page;
        this.amount = page.locator("#amount");
        this.fromAccount = page.locator("#fromAccountId");
        this.toAccount = page.locator("#toAccountId");
        this.transferBtn = page.getByRole("button", { name: "Transfer" })
    }

    async transferFunds(quantity, source, destination) {
        await this.amount.fill(quantity);
        await this.fromAccount.selectOption(source)
        await this.toAccount.selectOption(destination);
        await this.transferBtn.click();
    }

}

module.exports = { TransferFundsPage };