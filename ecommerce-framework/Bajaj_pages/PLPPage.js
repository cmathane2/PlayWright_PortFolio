class PLPPage {
    constructor(page) {
        this.page = page;
        this.listingTitle = page.getByRole('heading', {
            name: 'Tractors',
            exact: true
        });
        this.pricingComparisonTable = page.getByRole('table', {
            name: 'Pricing comparison table'
        });
        this.tractorPaths = {
            'Sonalika DI 35 (Blue)': '/bmall/sonalika-di-35-blue/p/84126'
        };
    }

    async goto() {
        await this.page.goto('https://www.bajajfinserv.in/bmall/tractors', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }

    async selectTractor(name) {
        const path = this.tractorPaths[name];
        if (!path) {
            throw new Error(`No product details page is configured for "${name}".`);
        }

        await this.page.goto(`https://www.bajajfinserv.in${path}`, {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }
}

module.exports = PLPPage;
