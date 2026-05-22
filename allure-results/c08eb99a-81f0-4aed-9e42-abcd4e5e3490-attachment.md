# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Practo.spec.js >> young India health checkup package to cart
- Location: tests\Practo.spec.js:119:5

# Error details

```
Error: page.goto: Target page, context or browser has been closed
Call log:
  - navigating to "https://www.practo.com/", waiting until "load"

```

# Test source

```ts
  1  | export class HomePage{
  2  |     
  3  |     constructor(page){
  4  |         this.page=page
  5  |         this.signinBtn={role:'link',name:'Login / Signup'}
  6  |         this.labTests=".product-tab__title"
  7  |         this.diagnosticLink={role:'link',name:'Book Diagnostic Tests'}
  8  |         this.searchHospitalsLink={role:'link',name:'Search for hospitals'}
  9  |         this.searchDoctorsLink={role:'link',name:'Search for doctors'}
  10 |         this.practoProfile={role:'link',name:'Practo Profile', exact: true}
  11 |         this.ForCorporates='For Corporates'
  12 |         this.HealthAndWellness='Health & Wellness Plans'
  13 |     }
  14 |     async gotowebsite(){
> 15 |         await this.page.goto("https://www.practo.com/");
     |                         ^ Error: page.goto: Target page, context or browser has been closed
  16 |         await this.page.waitForLoadState('domcontentloaded');
  17 |     }
  18 |     async gotoLogin(){
  19 |         await this.page.getByRole(this.signinBtn.role,{name:this.signinBtn.name}).click();
  20 |     }
  21 |     async gotoHospital(){
  22 |         await this.page.getByRole(this.searchHospitalsLink.role,{name:this.searchHospitalsLink.name}).click();
  23 |         await this.page.waitForLoadState('domcontentloaded');
  24 |     }
  25 |     async gotoLabTest(){
  26 |         await this.page.locator(this.labTests).nth(2).click();
  27 |     }
  28 |     async gotoProfileCreation(){
  29 |         await this.page.getByRole(this.practoProfile.role, { name: this.practoProfile.name,exact:this.practoProfile.exact}).first().click();
  30 |     }
  31 |     async gotodiagnostic(){
  32 |         await this.page.getByRole(this.diagnosticLink.role,{name:this.diagnosticLink.name}).click();
  33 |     }
  34 |     async gotocorporate(){
  35 |         await this.page.getByText(this.ForCorporates).first().click();
  36 |         await this.page.getByText(this.HealthAndWellness).click();
  37 |     }
  38 | 
  39 | }
```