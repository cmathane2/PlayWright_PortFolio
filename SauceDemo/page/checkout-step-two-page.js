class CheckoutStepTwoPage {
    constructor(page) {
        this.page = page;
        this.finishButton = page.getByRole('button', { name: 'Finish' });
    }

    async finishCheckout() {
        await this.finishButton.click();
    }
}

module.exports = CheckoutStepTwoPage;
