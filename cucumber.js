module.exports = {
    default: {
        tags: process.env.npm_config_TAGS || "",
        paths: ["ecommerce-framework/bajaj_features/TractorJourney.feature"],
        require: [
            "ecommerce-framework/bajaj_step-definitions/cucumber-steps.js"
        ],
        format: [
            "progress",
            "html:cucumber-report.html"
        ],
        parallel: 1
    }
};
