class LoginPage {
    constructor(page) {
        this.page = page;
        this.username = "#username";
        this.password = "#password";
        this.loginBtn = "//button[normalize-space()='Login']";
        this.errorBlock = "#usernameErrorBlock";
    }

    async login(user, password) {
        await this.page.locator(this.username).fill(user);
        await this.page.locator(this.password).fill(password);
        await this.page.locator(this.loginBtn).click();
    }

    async getErrorMessage() {
        return this.page.locator(this.errorBlock);
    }
}
module.exports = { LoginPage };