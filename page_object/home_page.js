class HomePage {
    
    constructor(page) {
        this.page = page;
        this.userName = page.locator("input[name='username']");
        this.password = page.locator("input[type='password']");
        this.loginButton = page.locator("input[value='Log In']");
        this.registerButton = page.locator("a[href*='register']")
        this.forgetLoginButton = page.locator('a:has-text("Forgot login info?")');
    }

    async goToRegisterNewUser() {
        await this.registerButton.click();
    }

    async navigateToAccountService(locator) {
        await locator.click();
    }
    
}

export default { HomePage };