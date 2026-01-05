exports.productsPage = class productsPage {
    constructor(page) {
        this.page = page;
        this.firstProduct = page.locator('[data-test="inventory-item-name"]').first();

        this.secondProduct =  page.getByText('Test.allTheThings() T-Shirt (Red)');
        this.cartIcon = page.getByRole('button', { name: 'Add to cart' });
    }
    async addFirstProductToCart() {
        await this.firstProduct.click();
        await this.cartIcon.click();
        await this.page.goBack();
    } 
    async addSecondProductToCart() {
        await this.secondProduct.click();
        await this.cartIcon.click();
    }
}