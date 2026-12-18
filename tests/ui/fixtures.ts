import { test as base, expect } from '@playwright/test';
import { App } from '../../src/ui/pages/App.js';
import { createUser, type UserData } from '../../src/ui/data/user.js';

const SITE_URL = 'https://automationexercise.com';
const AD_HOSTS = /(googlesyndication|doubleclick|googleadservices|adservice\.google|google-analytics|googletagmanager)/;

type Fixtures = {
  app: App;
  /** A freshly registered account; the browser is left logged out. */
  registeredUser: UserData;
  /** Marks an account for deletion once the test finishes. */
  trackUser: (user: UserData) => void;
};

export const test = base.extend<Fixtures>({
  baseURL: SITE_URL,

  page: async ({ page }, use) => {
    // Third-party ads inject overlays/iframes that intercept clicks.
    await page.route(AD_HOSTS, (route) => route.abort());
    // Dismiss the cookie consent dialog whenever it shows up.
    await page.addLocatorHandler(page.getByRole('button', { name: 'Consent' }), (button) => button.click());
    await use(page);
  },

  app: async ({ page }, use) => {
    await use(new App(page));
  },

  trackUser: [
    async ({ browser }, use) => {
      const users: UserData[] = [];
      await use((user) => users.push(user));

      for (const user of users) {
        const context = await browser.newContext({ baseURL: SITE_URL });
        try {
          const app = new App(await context.newPage());
          await app.login.goto();
          await app.login.login(user.email, user.password);
          // Login fails fast when the test already deleted the account.
          await app.home.header.logoutLink.waitFor({ timeout: 5_000 });
          await app.deleteAccount();
        } catch {
          // Cleanup is best effort: the test may already have deleted the account.
        } finally {
          await context.close().catch(() => {});
        }
      }
    },
    { timeout: 60_000 },
  ],

  registeredUser: async ({ app, trackUser }, use) => {
    const user = createUser();
    trackUser(user);
    await app.registerUser(user);
    await app.logout();
    await use(user);
  },
});

export { expect };
