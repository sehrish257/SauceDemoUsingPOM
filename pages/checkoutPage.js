exports.checkoutPage = class checkoutPage {
    constructor(page) {
        this.page = page;
        this.firstNameField = page.locator('[data-test="firstName"]');
        this.lastNameField = page.locator('[data-test="lastName"]');
        this.postalCodeField = page.locator('[data-test="postalCode"]');
        this.continueButton = page.getByRole('button', { name: 'Continue' });
    } 
    async enterCheckoutInformation(firstName, lastName, postalCode) {
        await this.firstNameField.fill(firstName);
        await this.lastNameField.fill(lastName);
        await this.postalCodeField.fill(postalCode);
        await this.continueButton.click();
    }
    async completeCheckout() {
        const finishButton = this.page.getByRole('button', { name: 'Finish' });
        await finishButton.click();
    }
}