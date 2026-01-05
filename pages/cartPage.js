exports.cartPage = class cartPage {    
    constructor(page) {
        this.page = page;
        this.cartIcon = page.locator('.shopping_cart_link');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
    }
    async goToCart() {
        await this.cartIcon.click();
    }
}