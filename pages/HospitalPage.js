class HospitalsPage {
    constructor(page) {
        this.page = page;
        this.searchLocationInput = "//input[@placeholder='Search location']";
        this.searchFacilityInput = "//input[@placeholder='Search doctors, clinics, hospitals, etc.']";
        this.hospitalCards = "div.c-estb-card";
        this.hospitalRating = "div.c-feedback span.u-bold";
        this.hospitalNameLink = "a[href*='/hospital/']";
    }

    async searchFor(location, facility) {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.locator(this.searchLocationInput).fill(location);
        await this.page.locator(`text=${location}`).first().click();
        await this.page.locator(this.searchFacilityInput).fill(facility);
        await this.page.keyboard.press('Enter');
        await this.page.waitForSelector(this.hospitalCards);
    }

    async printTop24x7HospitalsWithParking() {
        const hospitals = this.page.locator(this.hospitalCards);
        const hospitalCount = await hospitals.count();
        const maxItemsToCheck = Math.min(hospitalCount, 10); // Prevent 70s timeouts
        const printedHospitals = new Set();

        for (let i = 0; i < maxItemsToCheck; i++) {
            try {
                const hospital = hospitals.nth(i);
                const nameLocator = hospital.locator(this.hospitalNameLink).first();
                if (await nameLocator.count() === 0) continue;

                const hospitalName = (await nameLocator.textContent())?.trim();
                const hospitalLink = await nameLocator.getAttribute('href');
                if (!hospitalName || !hospitalLink) continue;

                let rating = 0;
                const ratingLocator = hospital.locator(this.hospitalRating);
                if (await ratingLocator.count() > 0) {
                    const text = await ratingLocator.first().textContent();
                    rating = parseFloat(text?.trim() || '0');
                }

                const hospitalText = (await hospital.textContent())?.toLowerCase() || '';
                const isOpen24 = hospitalText.includes('open 24x7');

                if (rating > 3.5 && isOpen24) {
                    const detailPage = await this.page.context().newPage();
                    let hasParking = false;
                    try {
                              // 1. Wait for full page load, not just the DOM content
                              await detailPage.goto(`https://www.practo.com${hospitalLink}`, { waitUntil: 'load' });
                              
                              // 2. Give the React application 2 seconds to fetch and render the amenities API data
                              await detailPage.waitForTimeout(2000);
                              
                              // 3. Use textContent() instead of innerText(). 
                              // textContent grabs everything in the DOM, even if it is out of view or requires scrolling.
                              const bodyText = (await detailPage.locator('body').textContent())?.toLowerCase() || '';
                              
                              // Note: Since you check for 'parking', you don't actually need to check for 
                              // 'car parking' or 'bike parking' as 'parking' will naturally catch those as well.
                              hasParking = bodyText.includes('parking') || bodyText.includes('valet');
                              
                          } catch (e) {
                                      console.log(`Error opening ${hospitalName}: ${e.message}`);
                                } finally {
                                    await detailPage.close();
                                }
                    if (!printedHospitals.has(hospitalName)) {
                        printedHospitals.add(hospitalName);
                        console.log(`\nName: ${hospitalName} | Rating: ${rating} | Open: 24x7 | Parking: ${hasParking ? 'Yes' : 'No'}`);
                    }
                }
            } catch (e) {
                console.log(`Skipping index ${i}`);
            }
        }
    }
}
module.exports = { HospitalsPage };