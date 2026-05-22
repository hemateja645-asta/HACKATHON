const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

const { HomePage } = require('../../pages/homePage');
const { LoginPage } = require('../../pages/LoginPage');
const { DiagnosticsPage } = require('../../pages/LabTestPage'); 
const { HospitalsPage } = require('../../pages/HospitalPage');  
const { DoctorsPage } = require('../../pages/Doctor');          
const { CorporatePage } = require('../../pages/corporate');     

Given('I am on the Practo home page', async function () {
    this.homePage = new HomePage(this.page);
    await this.homePage.gotowebsite();
});

When('I try to login with username {string} and password {string}', async function (username, password) {
    this.loginPage = new LoginPage(this.page);
    await this.homePage.clickLoginSignup();
    await this.loginPage.login(username, password);
});

Then('I should see the login error message {string}', async function (expectedMessage) {
    const errorMessage = await this.loginPage.getErrorMessage();
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText(expectedMessage);
    console.log((await errorMessage.textContent())?.trim());
});

When('I add the Young India health checkup package to the cart', async function () {
    this.diagnosticsPage = new DiagnosticsPage(this.page);
    await this.diagnosticsPage.addYoungIndiaPackage();
});

Then('the cart badge should show {string} item', async function (expectedCount) {
    const itemsCount = await this.diagnosticsPage.getCartItemCount();
    expect(itemsCount).toBe(expectedCount);
});

When('I search for {string} in {string}', async function (facility, location) {
    this.hospitalsPage = new HospitalsPage(this.page);
    await this.page.locator(this.homePage.hospitalsLink).click();
    await this.hospitalsPage.searchFor(location, facility);
});

Then('I should print the top 24x7 hospitals with a rating above 3.5 and parking availability', async function () {
    await this.hospitalsPage.printTop24x7HospitalsWithParking();
});

When('I search for {string} doctors in {string}', async function (specialty, location) {
    this.doctorsPage = new DoctorsPage(this.page);
    await this.page.locator(this.homePage.doctorsLink).click();
    await this.doctorsPage.searchFor(location, specialty);
});

Then('I verify and count the available slots for Today and Tomorrow', async function () {
    const counts = await this.doctorsPage.verifyTodayAndTomorrowSlots();
    const totalSlotsFound = counts.todaySlotsCount + counts.tomorrowSlotsCount;
    expect(totalSlotsFound).toBeGreaterThan(0);
});

When('I navigate to the Book Diagnostic Tests page', async function () {
    this.diagnosticsPage = new DiagnosticsPage(this.page);
    await this.page.locator(this.homePage.diagnosticsLink).click();
    await this.page.waitForLoadState('domcontentloaded');
});

Then('I should fetch and print all the top cities', async function () {
    const cities = await this.diagnosticsPage.getTopCities();
    console.log('\n');
    for(let i=0;i<cities.length;i++){
        console.log(`${i+1}.${cities[i]}`);
    }
});

When('I navigate to Corporate Health & Wellness Plans', async function () {
    this.corporatePage = new CorporatePage(this.page);
    await this.page.locator(this.homePage.corporateLink).first().click();
    await this.corporatePage.navigateToWellnessPlans();
});

When('I fill the demo form with invalid contact details', async function () {
    await this.corporatePage.fillDemoForm(
        'Gnana', 
        'Cognizant', 
        '9834567895', 
        'Gnana@gmail.com', 
        '10001+', 
        'Taking a demo'
    );
});

Then('the {string} button should be disabled', async function (buttonName) {
    const isDisabled = await this.corporatePage.isScheduleButtonDisabled();
    expect(isDisabled).toBeTruthy();
});

When('I click on the Practo Profile link', async function () {
    this.newTab = await this.homePage.openPractoProfileTab();
});

Then('a new tab should open with the doctor profile URL', async function () {
    await expect(this.newTab).toHaveURL(/doctors/);
    await this.newTab.close();
});