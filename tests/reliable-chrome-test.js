const { By, until } = require('selenium-webdriver');
const { strict: assert } = require('assert');
const { createDriver } = require('../config/webdriver-simple-config');

describe('SauceDemo Login', function () {
  this.timeout(30000);
  let driver;

  before(async function () {
    driver = await createDriver();
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it('should login successfully with valid credentials', async function () {
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();
    await driver.wait(until.urlContains('/inventory'), 10000);
    const currentUrl = await driver.getCurrentUrl();
    assert.ok(currentUrl.includes('/inventory'));
  });
});
