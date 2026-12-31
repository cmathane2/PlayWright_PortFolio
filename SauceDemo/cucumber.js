module.exports = {
    default: {
        paths: ['SauceDemo/sauce-demo-purchase.feature'],
        require: ['SauceDemo/stepdefination/**/*.js'],
        format: [
            '@cucumber/pretty-formatter',
            'html:SauceDemo/cucumber-report.html'
        ],
        parallel: 1
    }
};
