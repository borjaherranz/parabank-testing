class BillPayPage {

    constructor(page) {
        this.page = page;
        this.payeeName = page.locator("#billpayForm input[name*=name]");
        this.address = page.locator("#billpayForm input[name*=street]");;
        this.city = page.locator("#billpayForm input[name*=city]");
        this.state = page.locator("#billpayForm input[name*=state]");
        this.zipCode = page.locator("#billpayForm input[name*=zipCode]");
        this.phoneNumber = page.locator("#billpayForm input[name*=phoneNumber]");
        this.account = page.locator("#billpayForm input[name*=accountNumber]");
        this.verifyAccount = page.locator("#billpayForm input[name*=zipCode]");
        this.amount = page.locator("#billpayForm input[name*=amount]");;
        this.fromAccount = page.locator("#billpayForm select[name*=fromAccountId]");
        this.sendPayment = page.getByRole("button", { name: "Send Payment" });
    }

    async checkBillPayMandatoryFields() {
        await this.sendPayment.click();
    }

    async enterPaymentInfo(data) {
        const fieldsToPayee = [
            [this.payeeName, data.payeeName],
            [this.address, data.address],
            [this.city, data.city],
            [this.state, data.state],
            [this.zipCode, data.zipCode],
            [this.phoneNumber, data.phoneNumber],
            [this.account, data.account],
            [this.verifyAccount, data.verifyAccount],
        ]

        for (const [locator, value] of fieldsToPayee) {
            await locator.fill(value);
        }

        this.fromAccount.selectOption({ index: 0 });
        this.sendPayment.click();
    }
}

module.exports = { BillPayPage };