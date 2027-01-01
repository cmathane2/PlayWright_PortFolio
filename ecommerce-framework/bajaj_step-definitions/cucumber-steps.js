const {
    After,
    Before,
    Given,
    When,
    Then,
    setDefaultTimeout
} = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');
const HomePage = require('../Bajaj_pages/HomePage');
const PLPPage = require('../Bajaj_pages/PLPPage');
const ProductPage = require('../Bajaj_pages/ProductPage');
const TractorEmiCalculatorPage = require('../Bajaj_pages/TractorEmiCalculatorPage');

setDefaultTimeout(60000);

Before(async function () {
    this.browser = await chromium.launch({
        headless: process.env.CI === 'true' || process.env.HEADED !== 'true'
    });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
});

After(async function () {
    try {
        if (this.context) {
            await this.context.close();
        }
    } finally {
        if (this.browser) {
            await this.browser.close();
        }
    }
});

Given('I am on the Bajaj Mall homepage', async function () {
    this.homePage = new HomePage(this.page);
    await this.homePage.goto();
});

When('I open tractor listings', async function () {
    this.plpPage = new PLPPage(this.page);
    await this.plpPage.goto();
});

Then('I should see tractor listings', async function () {
    await expect(this.plpPage.listingTitle).toBeVisible();
    await expect(this.plpPage.pricingComparisonTable).toBeVisible();
});

When('I select the tractor {string}', async function (tractorName) {
    await this.plpPage.selectTractor(tractorName);
    this.productPage = new ProductPage(this.page);
});

Then('I should see product details for {string}', async function (tractorName) {
    await expect(this.productPage.productTitle).toHaveText(tractorName);
});

When('I open the tractor loan EMI calculator', async function () {
    this.calculatorPage = new TractorEmiCalculatorPage(this.page);
    await this.calculatorPage.goto();
    await this.calculatorPage.waitUntilReady();
});

When(
    'I calculate a loan of {string} at {string} percent for {string} months',
    async function (loanAmount, interestRate, tenureMonths) {
        await this.calculatorPage.calculate(loanAmount, interestRate, tenureMonths);
        await expect(
            this.calculatorPage.calculationTerm(interestRate, tenureMonths)
        ).toBeVisible();
    }
);

Then('I should see a monthly EMI of {string}', async function (amount) {
    // The external calculator updates the result asynchronously after changing inputs.
    await expect(this.calculatorPage.monthlyEmi(amount)).toBeVisible({ timeout: 30000 });
});

Then('I should see total interest payable of {string}', async function (amount) {
    await expect(this.calculatorPage.totalInterest(amount)).toBeVisible({ timeout: 30000 });
});

When('I search dealerships using PIN code {string}', async function (pinCode) {
    await this.productPage.searchDealerships(pinCode);
});

Then('I should see a dealership availability result', async function () {
    await expect(this.productPage.dealershipAvailabilityStatus).toBeVisible();
});
