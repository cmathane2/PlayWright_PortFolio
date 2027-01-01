const {
    After,
    Before,
    Given,
    When,
    Then,
    setDefaultTimeout
} = require('@cucumber/cucumber');
const { chromium, expect } = require('@playwright/test');
const { mkdirSync } = require('node:fs');
const path = require('node:path');
const LoginPage = require('../page/login-page');
const ProductPage = require('../page/product-page');
const CartPage = require('../page/cart-page');
const CheckoutStepOnePage = require('../page/checkout-step-one-page');
const CheckoutStepTwoPage = require('../page/checkout-step-two-page');

setDefaultTimeout(60000);

Before(async function () {
    this.artifactDirectory = path.join(__dirname, '..', 'test-results');
    mkdirSync(path.join(this.artifactDirectory, 'screenshots'), { recursive: true });
    mkdirSync(path.join(this.artifactDirectory, 'traces'), { recursive: true });
    this.browser = await chromium.launch({ headless: process.env.HEADED !== 'true' });
    this.page = await this.browser.newPage();
    await this.page.context().tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true
    });
    this.tracingStarted = true;
});

After(async function ({ pickle }) {
    if (!this.browser || !this.page) {
        return;
    }

    const scenarioName = pickle.name.replace(/[^a-zA-Z0-9_-]/g, '-');
    const artifactName = `${scenarioName}-${pickle.id}`;

    try {
        await this.page.screenshot({
            path: path.join(this.artifactDirectory, 'screenshots', `${artifactName}.png`)
        });
    } finally {
        try {
            if (this.tracingStarted) {
                await this.page.context().tracing.stop({
                    path: path.join(this.artifactDirectory, 'traces', `${artifactName}.zip`)
                });
            }
        } finally {
            await this.browser.close();
        }
    }
});

Given('I open the SauceDemo login page', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.open();
});

When('I log in with the configured SauceDemo credentials', async function () {
    const username = process.env.SAUCEDEMO_STANDARD_USERNAME;
    const password = process.env.SAUCEDEMO_STANDARD_PASSWORD;
    if (!username || !password) {
        throw new Error('Set SAUCEDEMO_STANDARD_USERNAME and SAUCEDEMO_STANDARD_PASSWORD before running SauceDemo scenarios.');
    }
    await this.loginPage.login(username, password);
});

When('I add the first product to my cart', async function () {
    this.productPage = new ProductPage(this.page);
    await this.productPage.addFirstProductToCart();
});

When('I add the second product to my cart', async function () {
    this.productPage = new ProductPage(this.page);
    await this.productPage.addSecondProductToCart();
});

When('I open the cart', async function () {
    await this.productPage.openCart();
});

When('I sort products by {string}', async function (sortOrder) {
    this.productPage = new ProductPage(this.page);
    await this.productPage.sortProducts(sortOrder);
});

Then('I should see the product titles {string}, {string}, and {string}', async function (first, second, third) {
    await expect(this.page.getByRole('button', { name: `View details for ${first}`, exact: true }).last()).toBeVisible();
    await expect(this.page.getByRole('button', { name: `View details for ${second}`, exact: true }).last()).toBeVisible();
    await expect(this.page.getByRole('button', { name: `View details for ${third}`, exact: true }).last()).toBeVisible();
});

Then('the products should be displayed in this order', async function (dataTable) {
    await expect(await this.productPage.getProductTitles()).toEqual(dataTable.raw().flat());
});

Then('I should see {string} in the cart', async function (productName) {
    await expect(this.page.getByRole('button', {
        name: `View details for ${productName}`,
        exact: true
    }).last()).toBeVisible();
});

When('I proceed to checkout', async function () {
    this.cartPage = new CartPage(this.page);
    await this.cartPage.checkout();
});

When('I enter first name {string}, last name {string}, and zip code {string}', async function (firstName, lastName, postalCode) {
    this.checkoutStepOnePage = new CheckoutStepOnePage(this.page);
    await this.checkoutStepOnePage.enterInformationAndContinue(firstName, lastName, postalCode);
});

Then('I should see the checkout overview', async function () {
    await expect(this.page).toHaveURL(/checkout-step-two\.html$/);
    await expect(this.page.getByRole('button', { name: 'Finish' })).toBeVisible();
});

When('I finish checkout', async function () {
    this.checkoutStepTwoPage = new CheckoutStepTwoPage(this.page);
    await this.checkoutStepTwoPage.finishCheckout();
});

Then('I should see the order confirmation', async function () {
    await expect(this.page).toHaveURL(/checkout-complete\.html$/);
    await expect(this.page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
});
