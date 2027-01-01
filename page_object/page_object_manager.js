const { HomePage } = require('./home_page');
const { RegisterUserPage } = require('./register_user_page');
const { AccountMenuPage } = require('./account_menu_page');
const { NewAccountPage } = require('./new_account_page');
const { AccountsOverviewPage } = require('./accounts_overview_page');
const { AccountDetailsPage } = require('./account_details_page');
const { BillPayPage } = require('./bill_pay_page');
const { FindTransactionsPage } = require('./find_transactions_page');
const { RequestLoanPage } = require('./request_loan_page');
const { TransferFundsPage } = require('./transfer_funds_page');
const { TransactionDetailsPage } = require('./transaction_details_page');
const { UpdateContactInfoPage } = require('./update_contact_info_page');

class PageObjectManager {

    constructor(page) {
        this.page = page;
        this._homePage = null;
        this._registerUserPage = null;
        this._accountMenuPage = null;
        this._newAccountPage = null;
        this._accountsOverviewPage = null;
        this._accountDetailsPage = null;
        this._billPayPage = null;
        this._findTransactionsPage = null;
        this._newAccountPage = null;
        this._requestLoanPage = null;
        this._transferFundsPage = null;
        this._transactionDetailsPage = null;
        this._updateContactInfoPage = null;
    }

    getHomePage() {
        this._homePage ??= new HomePage(this.page);
        return this._homePage;
    }

    getRegisterNewUserPage() {
        this._registerUserPage ??= new RegisterUserPage(this.page);
        return this._registerUserPage;
    }

    getAccountMenuPage() {
        this._accountMenuPage ??= new AccountMenuPage(this.page);
        return this._accountMenuPage;
    }

    getNewAccountPage() {
        this._newAccountPage ??= new NewAccountPage(this.page);
        return this._newAccountPage;
    }

    getAccountsOverviewPage() {
        this._accountsOverviewPage ??= new AccountsOverviewPage(this.page);
        return this._accountsOverviewPage;
    }

    getAccountDetailsPage() {
        this._accountDetailsPage ??= new AccountDetailsPage(this.page);
        return this._accountDetailsPage;
    }

    getBillPage() {
        this._billPayPage ??= new BillPayPage(this.page);
        return this._billPayPage;
    }

    getFindTransactionsPage() {
        this._findTransactionsPage ??= new FindTransactionsPage(this.page);
        return this._findTransactionsPage;
    }

    getTransactionDetailsPage() {
        this._transactionDetailsPage ??= new TransactionDetailsPage(this.page);
        return this._transactionDetailsPage;
    }

    getRequestLoanPage() {
        this._requestLoanPage ??= new RequestLoanPage(this.page);
        return this._requestLoanPage;
    }

    getTransferFundsPage() {
        this._transferFundsPage ??= new TransferFundsPage(this.page);
        return this._transferFundsPage;
    }

    getUpdateContactInfoPage() {
        this._updateContactInfoPage ??= new UpdateContactInfoPage(this.page);
        return this._updateContactInfoPage;
    }

}

module.exports = { PageObjectManager }; 