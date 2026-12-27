class AccountMenuPage {
    
    constructor(page) {
        this.page = page;
        this.leftPanel = page.locator('#leftPanel');
    }

    getLink(name) {
        return this.leftPanel.getByRole('link', { name: name });
    }

    async navigateToView(name) {
        await this.getLink(name).click();
    }
    
}

module.exports = { AccountMenuPage };