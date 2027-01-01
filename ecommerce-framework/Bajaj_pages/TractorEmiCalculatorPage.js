class TractorEmiCalculatorPage {
    constructor(page) {
        this.page = page;
        this.loanAmountInput = page.getByRole('textbox', { name: 'Enter amount' });
        this.tenureInput = page.getByRole('textbox', { name: 'Enter tenure' });
        this.interestRateInput = page.getByRole('textbox', { name: 'Enter rate' });
        this.monthlyEmiResult = page.getByText(
            new RegExp('Instalment\\s*\\u20b9[\\d,]+')
        );
        this.totalInterestResult = page.getByText(
            new RegExp('Total interest payable\\s*\\u20b9[\\d,]+')
        );
    }

    async goto() {
        await this.page.goto('https://www.bajajfinserv.in/tractor-loan-emi-calculator', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    async waitUntilReady() {
        // The calculator is hydrated client-side after the initial page navigation.
        await this.loanAmountInput.waitFor({ state: 'visible', timeout: 30000 });
    }

    async calculate(loanAmount, interestRate, tenureMonths) {
        await this.loanAmountInput.fill(loanAmount);
        await this.loanAmountInput.press('Tab');
        await this.tenureInput.fill(tenureMonths);
        await this.tenureInput.press('Tab');
        await this.interestRateInput.fill(interestRate);
        await this.interestRateInput.press('Tab');
    }

    async monthlyEmiAmount() {
        return this.readCurrencyAmount(this.monthlyEmiResult);
    }

    async totalInterestAmount() {
        return this.readCurrencyAmount(this.totalInterestResult);
    }

    calculationTerm(interestRate, tenureMonths) {
        return this.page.getByText(
            `for ${tenureMonths} months at ${interestRate}% p.a.`,
            { exact: true }
        );
    }

    async readCurrencyAmount(result) {
        await result.waitFor({ state: 'visible', timeout: 30000 });
        const text = await result.innerText();
        const match = text.match(/₹\s*([\d,]+(?:\.\d+)?)/);
        if (!match) {
            throw new Error(`Could not read a currency amount from calculator result: "${text}".`);
        }

        return Number(match[1].replace(/,/g, ''));
    }
}

module.exports = TractorEmiCalculatorPage;
