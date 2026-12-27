class RequestLoanPage {

    constructor(page) {
        this.page = page;
        this.loanAmount = page.locator("#amount");
        this.downPayment = page.locator("#downPayment");
        this.fromAccount = page.locator("#fromAccountId");
        this.applyBtn = page.getByRole("button", { name: "Apply Now" });
        this.loanStatus = page.locator("#loanStatus");
    }

    async requestLoan(loan, downPayment) {
        await this.loanAmount.fill(loan);
        await this.downPayment.fill(downPayment);
        await this.applyBtn.click();
    }
}

module.exports = { RequestLoanPage };