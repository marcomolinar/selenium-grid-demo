const { Builder } = require('selenium-webdriver');

async function createDriver() {
  const driver = await new Builder()
    .forBrowser('chrome')
    .usingServer('http://localhost:4444/wd/hub')
    .build();
  return driver;
}

module.exports = { createDriver };
