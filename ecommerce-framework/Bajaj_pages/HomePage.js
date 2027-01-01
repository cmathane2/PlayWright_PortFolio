class HomePage {
    constructor(page) {
        this.page = page;
    }

    async goto() {
        await this.page.goto('https://www.bajajfinserv.in/bmall', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });
    }
}

module.exports = HomePage;
