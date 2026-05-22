class DiagnosticsPage {
    constructor(page) {
        this.page = page;
        this.productTabs = ".product-tab__title";
        this.locationOptions = "div[class='ReactModalPortal'] li:nth-child(1)";
        this.bookNowLinks = "//a[normalize-space()='Book Now']";
        this.cartBadge = "span[class='o-font-size--12']";
        this.topCitiesLocators = "div .u-margint--standard.o-f-color--primary";
    }

    async addYoungIndiaPackage() {
        await this.page.locator(this.productTabs).nth(2).click();
        await this.page.locator(this.locationOptions).click();
        await this.page.locator(this.bookNowLinks).nth(2).click();
        
        // FIX: Wait for background API cart update to process before checking text
        await this.page.waitForTimeout(3500);
        await this.page.waitForSelector(this.cartBadge, { state: 'visible' });
    }

    async getCartItemCount() {
        const badgeText = await this.page.locator(this.cartBadge).textContent();
        return badgeText ? badgeText.split(" ")[0] : '0';
    }

    async getTopCities() {
    // 1. Ensure the container is visible/loaded
    const container = this.page.locator(this.topCitiesLocators).first();
    await container.waitFor({ state: 'visible', timeout: 10000 });

    // 2. Extract all texts
    const cities = await this.page.locator(this.topCitiesLocators).allTextContents();
    
    // 3. Clean up the data (trim whitespace and remove empty entries)
    return cities
        .map(city => city.trim())
        .filter(city => city.length > 0);
}
}
module.exports = { DiagnosticsPage };