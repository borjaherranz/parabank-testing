class UpdateContactInfoPage {

    constructor(page) {
        this.page = page;
        this.firstName = page.locator("#customer.firstName");
        this.lastName = page.locator("#customer.lasttName");
        this.address = page.locator("#customer.address.street");
        this.city = page.locator("#customer.address.city");
        this.state = page.locator("#customer.address.state");
        this.zipCode = page.locator("#customer.address.zipCode");
        this.phoneNumber = page.locator("#customer.phoneNumber");
        this.updateProfileBtn = page.getByRole("button", { name: "Update Profile" })
    }

    async updateProfile() {
        return;
    }
}

module.exports = { UpdateContactInfoPage };