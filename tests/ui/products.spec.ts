import { expect, test } from './fixtures.js';

test.describe('Products', () => {
  test('TC8: Verify All Products and product detail page', async ({ app }) => {
    const { home, products, productDetail } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.header.productsLink.click();
    await expect(app.page).toHaveURL(/\/products/);
    await expect(products.heading).toHaveText('All Products');
    expect(await products.products.count()).toBeGreaterThan(0);

    await products.products.at(0).openDetails();
    await expect(app.page).toHaveURL(/\/product_details\/\d+/);
    await expect(productDetail.name).toBeVisible();
    await expect(productDetail.category).toBeVisible();
    await expect(productDetail.price).toBeVisible();
    await expect(productDetail.availability).toBeVisible();
    await expect(productDetail.condition).toBeVisible();
    await expect(productDetail.brand).toBeVisible();
  });

  test('TC9: Search Product', async ({ app }) => {
    const { products } = app;
    const term = 'Top';

    await products.goto();
    await expect(products.heading).toHaveText('All Products');

    await products.search(term);
    await expect(products.heading).toHaveText('Searched Products');
    expect(await products.products.count()).toBeGreaterThan(0);
    // The site also matches on category/brand, so only assert a known product is in the results.
    expect(await products.products.allNames()).toContain('Blue Top');
  });

  test('TC18: View Category Products', async ({ app }) => {
    const { home, products } = app;

    await home.goto();
    await expect(home.categories.container).toBeVisible();

    await home.categories.openSubCategory('Women', 'Dress');
    await expect(app.page).toHaveURL(/\/category_products\/1/);
    await expect(products.heading).toHaveText('Women - Dress Products');

    await products.categories.openSubCategory('Men', 'Jeans');
    await expect(app.page).toHaveURL(/\/category_products\/6/);
    await expect(products.heading).toHaveText('Men - Jeans Products');
  });

  test('TC19: View & Cart Brand Products', async ({ app }) => {
    const { products } = app;

    await products.goto();
    await expect(products.brands.heading).toBeVisible();

    await products.brands.selectBrand('Polo');
    await expect(app.page).toHaveURL(/\/brand_products\/Polo/);
    await expect(products.heading).toHaveText('Brand - Polo Products');
    expect(await products.products.count()).toBeGreaterThan(0);

    await products.brands.selectBrand('H&M');
    await expect(app.page).toHaveURL(/\/brand_products\/H&M/);
    await expect(products.heading).toHaveText('Brand - H&M Products');
    expect(await products.products.count()).toBeGreaterThan(0);
  });

  test('TC21: Add review on product', async ({ app }) => {
    const { products, productDetail } = app;

    await products.goto();
    await expect(products.heading).toHaveText('All Products');
    await products.products.at(0).openDetails();

    await expect(productDetail.reviewHeading).toBeVisible();
    await productDetail.submitReview('John Tester', 'john.tester@example.com', 'Great quality, would buy again.');
    await expect(productDetail.reviewSuccess).toHaveText('Thank you for your review.');
  });

  test('TC22: Add to cart from Recommended items', async ({ app }) => {
    const { home, cart } = app;

    await home.goto();
    await home.recommendedItems.heading.scrollIntoViewIfNeeded();
    await expect(home.recommendedItems.heading).toBeVisible();

    const card = home.recommendedItems.visibleCard();
    const name = await card.getName();
    await card.addToCartButton.click();
    await home.cartModal.viewCart();

    await expect(app.page).toHaveURL(/\/view_cart/);
    await expect(cart.row(name)).toBeVisible();
  });
});
