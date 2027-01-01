const { existsSync, readFileSync } = require('node:fs');
const path = require('node:path');

const envFile = path.resolve(__dirname, '..', '.env');
if (existsSync(envFile)) {
    if (typeof process.loadEnvFile === 'function') {
        process.loadEnvFile(envFile);
    } else {
        for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
            const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
            if (!match) continue;

            const [, key, rawValue] = match;
            let value = rawValue;
            if ((value.startsWith('"') && value.endsWith('"')) ||
                (value.startsWith("'") && value.endsWith("'"))) {
                value = value.slice(1, -1);
            }
            if (process.env[key] === undefined) {
                process.env[key] = value;
            }
        }
    }
}

module.exports = {
    default: {
        paths: ['SauceDemo/sauce-demo-purchase.feature'],
        require: ['SauceDemo/stepdefination/**/*.js'],
        format: [
            'progress',
            'html:SauceDemo/cucumber-report.html'
        ],
        parallel: process.env.HEADED === 'true' ? 1 : 3
    }
};
