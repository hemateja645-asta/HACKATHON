class CorporatePage {
    constructor(page) {
        this.page = page;
        this.wellnessPlansLink = "text='Health & Wellness Plans'";
        this.nameInput = "//input[@id='name' or @placeholder='Name']";
        this.orgInput = "//input[@id='organizationName' or @placeholder='Organization Name']";
        this.contactInput = "//input[@id='contactNumber' or @placeholder='Contact Number']";
        this.emailInput = "//input[@id='officialEmailId' or @placeholder='Official Email ID']";
        this.orgSizeDropdown = "#organizationSize:visible";
        this.interestDropdown = "#interestedIn:visible";
        this.scheduleBtn = "//button[normalize-space()='Schedule a demo']";
    }

    async navigateToWellnessPlans() {
        await this.page.locator(this.wellnessPlansLink).click();
    }

    async fillDemoForm(name, org, phone, email, size, interest) {
        // FIX: Attached .first() to handle Practo's duplicate id DOM elements 
        await this.page.locator(this.nameInput).first().fill(name);
        await this.page.locator(this.orgInput).first().fill(org);
        await this.page.locator(this.contactInput).first().fill(phone);
        await this.page.locator(this.emailInput).first().fill(email);

        await this.page.locator(this.orgSizeDropdown).first().selectOption(size);
        await this.page.locator(this.orgSizeDropdown).first().dispatchEvent('change');

        await this.page.locator(this.interestDropdown).first().selectOption(interest);
        await this.page.locator(this.interestDropdown).first().dispatchEvent('change');
    }

    async isScheduleButtonDisabled() {
        return await this.page.locator(this.scheduleBtn).first().isDisabled();
    }
}
module.exports = { CorporatePage };