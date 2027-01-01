class ProductPage {
    constructor(page) {
        this.page = page;
        this.productTitle = page.getByRole('heading', { level: 1 });
    }

    async getProductTitle() {
        return await this.productTitle.innerText();
    }
}

module.exports = ProductPage;
