import { expect, test } from './fixtures.js';

const SUCCESS = 'You have been successfully subscribed!';

test.describe('Subscription', () => {
  test('TC10: Verify Subscription in home page', async ({ app }) => {
    const { home } = app;

    await home.goto();
    await expect(home.hero.heading).toBeVisible();
    await home.footer.heading.scrollIntoViewIfNeeded();
    await expect(home.footer.heading).toBeVisible();

    await home.footer.subscribe('subscriber@example.com');
    await expect(home.footer.successAlert).toHaveText(SUCCESS);
  });

  test('TC11: Verify Subscription in Cart page', async ({ app }) => {
    const { home, cart } = app;

    await home.goto();
    await home.header.cartLink.click();
    await expect(app.page).toHaveURL(/\/view_cart/);

    await cart.footer.heading.scrollIntoViewIfNeeded();
    await expect(cart.footer.heading).toBeVisible();
    await cart.footer.subscribe('subscriber@example.com');
    await expect(cart.footer.successAlert).toHaveText(SUCCESS);
  });
});
