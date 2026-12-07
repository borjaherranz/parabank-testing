class AccountsOverviewPage {
    
    constructor(page) {
        this.page = page;
        this.accountsPanel = page.locator("#rightPanel");
        this.accountDetail = page.locator("#accountTable a[href*=activity.htm]")
        this.welcomeUserLocator = page.locator("#leftPanel > p");
    }

    async navigateAccountDetail() {
        await this.accountDetail.click();
    }

}

export default { AccountsOverviewPage };