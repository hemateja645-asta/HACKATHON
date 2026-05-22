class DoctorsPage {
    constructor(page) {
        this.page = page;
        this.searchLocationInput = "//input[@placeholder='Search location']";
        this.searchSpecialtyInput = "//input[@placeholder='Search doctors, clinics, hospitals, etc.']";
        
        // FIX: Broaden selector to catch variations like "Book Appointment" and "Book Clinic Visit"
        this.bookClinicBtn = "button:has-text('Book')";
        this.availableSlots = ".c-day-session__slot:not(.is-disabled)";
        this.todayTab = "text='Today'";
        this.tomorrowTab = "text='Tomorrow'";
    }

    async searchFor(location, specialty) {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.locator(this.searchLocationInput).fill(location);
        
        // FIX: Click the location suggestion pop-up explicitly 
        await this.page.locator(`text=${location}`).first().click();
        
        await this.page.locator(this.searchSpecialtyInput).fill(specialty);
        await this.page.keyboard.press('Enter');
        
        // FIX: Wait for doctor results network load to complete
        await this.page.waitForTimeout(3000); 
    }

    async verifyTodayAndTomorrowSlots() {
        await this.page.locator(this.bookClinicBtn).first().click();
        await this.page.waitForSelector(this.availableSlots, { state: 'visible', timeout: 15000 });

        const todayTabLocator = this.page.locator(this.todayTab).first();
        if (await todayTabLocator.isVisible()) {
            await todayTabLocator.click();
            await this.page.waitForTimeout(1000); 
        }
        const todaySlotsCount = await this.page.locator(this.availableSlots).count();

        const tomorrowTabLocator = this.page.locator(this.tomorrowTab).first();
        let tomorrowSlotsCount = 0;
        if (await tomorrowTabLocator.isVisible()) {
            await tomorrowTabLocator.click();
            await this.page.waitForTimeout(1000);
            tomorrowSlotsCount = await this.page.locator(this.availableSlots).count();
        }
        return { todaySlotsCount, tomorrowSlotsCount };
    }
}
module.exports = { DoctorsPage };