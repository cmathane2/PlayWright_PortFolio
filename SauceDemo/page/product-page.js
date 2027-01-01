class ProductPage {
    constructor(page) {
        this.page = page;
        this.addToCartButtons = page.getByRole('button', { name: 'Add to cart' });
        this.cartButton = page.getByRole('button', { name: /^Cart(?:,|$)/ });
        this.productSort = page.getByRole('combobox', { name: 'Sort products' });
        this.productTitles = page.getByRole('button', { name: /^View details for / });
    }

    async addFirstProductToCart() {
        await this.addToCartButtons.first().click();
    }

    async addSecondProductToCart() {
        await this.addToCartButtons.nth(1).click();
    }

    async sortProducts(option) {
        await this.productSort.selectOption({ label: option });
    }

    async getProductTitles() {
        const titles = await this.productTitles.allTextContents();
        return titles.map((title) => title.trim()).filter(Boolean);
    }

    async openCart() {
        await this.cartButton.click();
    }
}

module.exports = ProductPage;
