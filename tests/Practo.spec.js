import{test,expect} from '@playwright/test'
import { HomePage } from '../pages/homePage'
import { LoginPage } from '../pages/LoginPage'
import { HospitalsPage } from '../pages/HospitalPage'
import { CorporatePage } from '../pages/corporate'
import { doctorPage } from '../pages/Doctor'
import { LabTestPage } from '../pages/LabTestPage'

test.setTimeout(70000);
//hooks to perform action before each test
test.beforeEach(async ({ page }) => {
    let home=new HomePage(page);
    await home.gotowebsite();
  
});

//Test for Login
test('Login fails with invalid credentials', async ({ page }) => {
    let homePage=new HomePage(page);
    let login=new LoginPage(page);
    await homePage.gotoLogin();
    //Entering invalid credentials
    await login.login('invalidUser999','WrongPassword123');
    //Asserting the error
    const errorMessage = await login.getErrorMessage();
    await expect(errorMessage).toBeVisible();
    await expect(errorMessage).toContainText('Email/Mobile is not valid');
    //Catching the error
    await login.printErrorMessage();
});

//Extracting hospitals with rating>3.5 && has parking && open 24/7
test('finding hospitals with specific filters and data gathering', async ({ page }) => {
  const homePage = new HomePage(page);
  const hospitalsPage = new HospitalsPage(page);

  // 1. Setup & Navigation
  await page.goto('https://www.practo.com/');
  await homePage.gotoHospital();

  // 2. Execution of Business Flow
  await hospitalsPage.searchHospitals('Bangalore', 'hospital');
  
  const hospitalCount = await hospitalsPage.getHospitalCount();
  console.log("==========================================");
  console.log(`Total Hospitals Loaded: ${hospitalCount}`);
  console.log("==========================================");

  const printedHospitals = new Set();

  // 3. Process data logic 
  for (let i = 0; i < hospitalCount; i++) {
    try {
      const cardData = await hospitalsPage.getHospitalCardData(i);
      if (!cardData || isNaN(cardData.rating)) continue;

      // Filter Logic: Rating greater than 3.5 and open 24x7
      if (cardData.rating > 3.5 && cardData.isOpen24) {
        
        const hasParking = await hospitalsPage.checkParkingAmenity(cardData.link);

        if (!printedHospitals.has(cardData.name)) {
          printedHospitals.add(cardData.name);

          console.log('\n----------------------');
          console.log(`Name    : ${cardData.name}`);
          console.log(`Rating  : ${cardData.rating}`);
          console.log(`Open    : 24x7`);
          console.log(`Parking : ${hasParking ? 'Yes' : 'No'}`);
        }
      }
    } catch (e) {
      console.log(`Skipping hospital index ${i} due to structural parsing error.`);
    }
  }
});



//Test for registering corporate schemes
test('corporate wellness', async ({ page }) => {
    let homePage=new HomePage(page);
    let corporate = new CorporatePage(page);

    await homePage.gotocorporate();
    await corporate.fillForm(
        'Gnana',
        'cognizant',
        '9834567895',
        'Gnana@gmail.com'
    );
    await corporate.selectOptions();

    const isDisabled = await corporate.isButtonDisabled();
    if (isDisabled) {
        console.log("==========================================");
        console.log("Button not invoked (Element is disabled)");
        console.log("==========================================");
    }
    await expect(corporate.scheduleBtn).toBeDisabled();
});

//Checking slot for appointment
test('Select an appointment time slot', async ({ page }) => {
    let home = new HomePage(page);
    let doctor = new doctorPage(page);
    await home.gotoHospital();
    await doctor.searchDoctor('chennai', 'dentist');
    await doctor.bookFirstDoctor();
    const slot = await doctor.getAvailableSlot();
    await slot.waitFor({ state: 'visible', timeout: 7000 });
    await expect(slot).toBeVisible();
    await slot.click();
    const checkout = await doctor.getCheckoutText();
    await expect(checkout).toBeVisible();
});

//adding labtest to our cart
test('young India health checkup package to cart', async ({ page }) => {
    let test=new LabTestPage(page);
    let homePage=new HomePage(page);
    await homePage.gotoLabTest();
    await test.addTest();
});

//Test to print the top cities in the diagnostic page 
test('top cities',async({page})=>{
    let homePage=new HomePage(page);
    await homePage.gotodiagnostic();
    await page.locator("div .u-margint--standard.o-f-color--primary").first().waitFor();
    const cities=await page.locator("div .u-margint--standard.o-f-color--primary").allTextContents();
    for(let i=0;i<cities.length;i++){
        console.log(`${i}.${cities[i]}`);
    }
});

//Test for doctor profile creation page
test('Doctor profile creation page',async({page})=>{
    let home=new HomePage(page);
    const pagePromise=page.context().waitForEvent('page');
    await home.gotoProfileCreation();
    const newPage=await pagePromise;
    await expect(newPage).toHaveURL(/doctors/);
    await newPage.close();
});

