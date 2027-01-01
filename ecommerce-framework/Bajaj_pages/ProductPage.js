class ProductPage {
    constructor(page) {
        this.page = page;
        this.productTitle = page.getByRole('heading', { level: 1 });
        this.pinCodeInput = page.getByRole('textbox', { name: '411014' });
        this.dealershipSearchButton = page.getByText('SEARCH', { exact: true });
        this.dealershipAvailabilityStatus = page.getByText(
            /No dealers available at your location|Choose a store you wish to shop from/
        );
    }

    async getProductTitle() {
        return await this.productTitle.innerText();
    }

    async searchDealerships(pinCode) {
        await this.pinCodeInput.fill(pinCode);
        await this.dealershipSearchButton.click();
    }
}

module.exports = ProductPage;
