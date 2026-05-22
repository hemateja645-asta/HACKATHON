class HomePage {
    constructor(page) {
        this.page = page;
        this.loginSignupLink = "//a[normalize-space()='Login / Signup']";
        this.hospitalsLink = "//a[normalize-space()='Search for hospitals']";
        this.doctorsLink = "//a[normalize-space()='Search for doctors']";
        this.diagnosticsLink = "//a[normalize-space()='Book Diagnostic Tests']";
        this.corporateLink = "text='For Corporates'";
        this.practoProfileLink = "//a[normalize-space()='Practo Profile']";
    }

    async gotowebsite() {
        await this.page.goto("https://www.practo.com/");
        await this.page.waitForLoadState('domcontentloaded');
    }

    async clickLoginSignup() {
        await this.page.locator(this.loginSignupLink).click();
    }

    async openPractoProfileTab() {
        const pagePromise = this.page.context().waitForEvent('page');
        await this.page.locator(this.practoProfileLink).first().click();
        return await pagePromise;
    }
}
module.exports = { HomePage };