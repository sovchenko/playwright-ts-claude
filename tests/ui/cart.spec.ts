import { expect, test } from './fixtures.js';

test.describe('Cart', () => {
  test('TC12: Add Products in Cart', async ({ app }) => {
    const { products, cart } = app;

    await products.goto();
    await products.products.at(0).addToCart();
    await app.home.cartModal.continueShopping();
    await products.products.at(1).addToCart();
    await app.home.cartModal.viewCart();

    await expect(cart.rows).toHaveCount(2);
    // Prices, quantities and totals for the first two catalogue products.
    await expect(cart.price('Blue Top')).toHaveText('Rs. 500');
    await expect(cart.quantity('Blue Top')).toHaveText('1');
    await expect(cart.total('Blue Top')).toHaveText('Rs. 500');
    await expect(cart.price('Men Tshirt')).toHaveText('Rs. 400');
    await expect(cart.quantity('Men Tshirt')).toHaveText('1');
    await expect(cart.total('Men Tshirt')).toHaveText('Rs. 400');
  });

  test('TC13: Verify Product quantity in Cart', async ({ app }) => {
    const { home, productDetail, cart } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.featuredItems.at(0).openDetails();
    await expect(app.page).toHaveURL(/\/product_details\/\d+/);

    const name = await productDetail.name.innerText();
    await productDetail.addToCart(4);
    await home.cartModal.viewCart();

    await expect(cart.quantity(name)).toHaveText('4');
  });

  test('TC17: Remove Products From Cart', async ({ app }) => {
    const { home, cart } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.addFeaturedProductToCart('Blue Top');
    await home.cartModal.viewCart();
    await expect(cart.row('Blue Top')).toBeVisible();

    await cart.remove('Blue Top');
    await expect(cart.row('Blue Top')).toHaveCount(0);
    await expect(cart.emptyMessage).toBeVisible();
  });

  test('TC20: Search Products and Verify Cart After Login', async ({ app, registeredUser }) => {
    const { products, cart, login, home } = app;

    await products.goto();
    await products.search('Top');
    await expect(products.heading).toHaveText('Searched Products');

    const names = await products.products.allNames();
    expect(names.length).toBeGreaterThan(0);
    // Add the first two matches to keep the scenario quick.
    const selected = names.slice(0, 2);
    for (const name of selected) {
      await products.products.byName(name).addToCart();
      await home.cartModal.continueShopping();
    }

    await home.header.cartLink.click();
    for (const name of selected) await expect(cart.row(name)).toBeVisible();

    await home.header.signupLoginLink.click();
    await login.login(registeredUser.email, registeredUser.password);
    await expect(home.header.loggedInAs(registeredUser.name)).toBeVisible();

    await home.header.cartLink.click();
    for (const name of selected) await expect(cart.row(name)).toBeVisible();
  });
});
