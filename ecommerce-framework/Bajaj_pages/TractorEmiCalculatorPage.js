class TractorEmiCalculatorPage {
    constructor(page) {
        this.page = page;
        this.loanAmountInput = page.getByRole('textbox', { name: 'Enter amount' });
        this.tenureInput = page.getByRole('textbox', { name: 'Enter tenure' });
        this.interestRateInput = page.getByRole('textbox', { name: 'Enter rate' });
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

    monthlyEmi(amount) {
        return this.page.getByText(this.currencyPattern(amount));
    }

    totalInterest(amount) {
        return this.page.getByText(this.currencyPattern(amount));
    }

    calculationTerm(interestRate, tenureMonths) {
        return this.page.getByText(
            `for ${tenureMonths} months at ${interestRate}% p.a.`,
            { exact: true }
        );
    }

    currencyPattern(amount) {
        const formattedAmount = Number(amount).toLocaleString('en-IN');
        return new RegExp(`\\u20b9\\s*${formattedAmount}`);
    }
}

module.exports = TractorEmiCalculatorPage;
