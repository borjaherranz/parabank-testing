class RegisterUserPage {

    constructor(page) {
        this.page = page;
        this.firstName = page.locator('[id="customer.firstName"]');
        this.lastName = page.locator('[id="customer.lastName"]');
        this.address = page.locator('[id="customer.address.street"]');
        this.city = page.locator('[id="customer.address.city"]');
        this.state = page.locator('[id="customer.address.state"]');
        this.zipCode = page.locator('[id="customer.address.zipCode"]');
        this.phoneNumber = page.locator('[id="customer.phoneNumber"]');
        this.ssn = page.locator('[id="customer.ssn"]');
        this.username = page.locator('[id="customer.username"]');
        this.password = page.locator('[id="customer.password"]');
        this.confirmPassword = page.locator('[id="repeatedPassword"]');
        this.registerButton = page.locator('input[value="Register"]');
        this.successMessage = page.locator('#rightPanel > p');
    }

    async triggerMandatoryField() {
        await this.registerButton.click();
    }

    async registerNewUser(data) {
        const fieldsToRegister = [
            [this.firstName, data.firstName],
            [this.lastName, data.lastName],
            [this.address, data.address],
            [this.city, data.city],
            [this.state, data.state],
            [this.zipCode, data.zipCode],
            [this.phoneNumber, data.phoneNumber],
            [this.ssn, data.ssn],
            [this.username, data.username],
            [this.password, data.password],
            [this.confirmPassword, data.confirmPassword]
        ];

        for (const [locator, value] of fieldsToRegister) {
            await locator.fill(value);
        }

        await this.registerButton.click();
    }

    async getSuccessMessage() {
        await this.successMessage.waitForLoadState('networkidle');
        return this.successMessage.textContent();
    }

}

export default { RegisterUserPage };