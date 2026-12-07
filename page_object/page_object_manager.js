const { HomePage } = require('./home_page').default;
const { RegisterUserPage } = require('./register_user_page');
const { newAccountPage } = require('./new_account');

class PageObjectManager {

    constructor(page) {
        this.page = page;
        this._homePage = null;
        this._productPage = null;
        this._registerUserPage = null;
    }

    getHomePage() {
        this._homePage ??= new HomePage(this.page);
        return this._homePage;
    }

    getRegisterNewUserPage() {
        this._registerUserPage ??= new RegisterUserPage(this.page);
        return this._registerUserPage;
    }
}

export default { PageObjectManager }