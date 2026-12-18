import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/ui/pages/HomePage.js';

test.use({ baseURL: 'https://automationexercise.com' });

test.describe('Automation Exercise home page', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
  });

  test('shows header, hero and featured items', async () => {
    await expect(home.header.homeLink).toBeVisible();
    await expect(home.hero.heading).toHaveText('AutomationExercise');
    await expect(home.featuredItems.heading).toBeVisible();
    expect(await home.featuredItems.count()).toBeGreaterThan(0);
  });

  test('adds a featured product to the cart', async () => {
    await home.addFeaturedProductToCart('Blue Top');
    await expect(home.cartModal.title).toHaveText('Added!');
    await home.cartModal.continueShopping();
  });
});
