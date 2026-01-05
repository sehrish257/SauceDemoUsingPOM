const { test, expect } = require('@playwright/test');
const { loginPage } = require('../pages/loginPage');
const { productsPage } = require('../pages/productsPage');
const { cartPage } = require('../pages/cartPage');
const { checkoutPage } = require('../pages/checkoutPage');
const loginData = require('./Fixtures/loginFixture.json');
const checkoutData = require('./Fixtures/checkoutInfo.json');

 test('Complete E2E purchase', async ({ page }) => {
     //objects creation
    const login = new loginPage(page);
    const products = new productsPage(page);
    const cart = new cartPage(page);
    const checkout = new checkoutPage(page);
 
    await page.goto('https://www.saucedemo.com/');

    await login.login(loginData.validUser);
    await page.waitForURL('**/inventory.html');
    await products.addFirstProductToCart();
    await products.addSecondProductToCart();
    await cart.goToCart();
    await cart.checkoutButton.click();
    await checkout.enterCheckoutInformation(
        checkoutData.checkoutInfo.firstName,
        checkoutData.checkoutInfo.lastName,
        checkoutData.checkoutInfo.postalCode
    );
    await checkout.completeCheckout();
});