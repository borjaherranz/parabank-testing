class HomePage {
    
    constructor(page) {
        this.page = page;
        this.userName = page.locator("input[name='username']");
        this.password = page.locator("input[type='password']");
        this.loginButton = page.locator("input[value='Log In']");
        this.registerButton = page.locator("a[href*='register']")
    }

    async goToRegisterNewUser() {
        await this.registerButton.click();
    }

}

module.exports = { HomePage };