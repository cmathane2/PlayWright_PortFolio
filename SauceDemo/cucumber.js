module.exports = {
    default: {
        paths: ['SauceDemo/sauce-demo-purchase.feature'],
        require: ['SauceDemo/stepdefination/**/*.js'],
        format: [
            'progress',
            'html:SauceDemo/cucumber-report.html'
        ],
        parallel: 1
    }
};
