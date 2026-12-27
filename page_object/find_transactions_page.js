class FindTransactionsPage {

    constructor(page) {
        this.page = page;
        this.accountId = page.locator("#accountId");
        this.transactionId = page.locator("#transactionId");
        this.findTransactionById = page.locator("#findById");
        this.transactionDate = page.locator("#transactionDate");
        this.findTransactionByDate = page.locator("#findByDate");
        this.transactionFromDate = page.locator("#fromDate");
        this.transactionToDate = page.locator("#toDate");
        this.findTransactionByDateRange = page.locator("#findByDateRange");
        this.amount = page.locator("#amount");
        this.findTransactionByAmount = page.locator("#findByAmount");
    }

    async filterByTransactionId(id) {
        await this.transactionId.fill(id);
        await this.findTransactionById.click();
    }

    
    async filterByTransactionDate(date) {
        await this.transactionDate.fill(date);
        await this.findTransactionByDate.click();
    }

    
    async filterByTransactionDateRange(fromDate, toDate) {
        await this.transactionFromDate.fill(fromDate);
        await this.transactionToDate.fill(toDate);
        await this.findTransactionByDateRange.click();
    }

    async filterByTransactionAmount(amount) {
        await this.filterByTransactionAmount.fill(amount);
        await this.findTransactionById.click();
    }
}

module.exports = { FindTransactionsPage };