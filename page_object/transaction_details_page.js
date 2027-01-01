class TransactionDetailsPage {

    constructor(page) {
        this.page = page;
        this.description = page.getByRole('row', { name: 'Description:' }).getByRole('cell').nth(1);
        this.type = page.getByRole('row', { name: 'Type: '}).getByRole('cell').nth(1);
        this.amount = page.getByRole('row', { name: 'Amount' }).getByRole('cell').nth(1);
    }

}

module.exports = { TransactionDetailsPage };