import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage.js';
import {
  BrandsSidebar,
  CartModal,
  CategorySidebar,
  FeaturedItems,
  HeaderNav,
  HeroSlider,
  RecommendedItems,
  SubscriptionFooter,
} from '../components/index.js';

export class HomePage extends BasePage {
  protected readonly path = '/';

  readonly header: HeaderNav;
  readonly hero: HeroSlider;
  readonly categories: CategorySidebar;
  readonly brands: BrandsSidebar;
  readonly featuredItems: FeaturedItems;
  readonly recommendedItems: RecommendedItems;
  readonly cartModal: CartModal;
  readonly footer: SubscriptionFooter;
  readonly scrollUpArrow: Locator;

  constructor(page: Page) {
    super(page);
    this.header = new HeaderNav(page);
    this.hero = new HeroSlider(page);
    this.categories = new CategorySidebar(page);
    this.brands = new BrandsSidebar(page);
    this.featuredItems = new FeaturedItems(page);
    this.recommendedItems = new RecommendedItems(page);
    this.cartModal = new CartModal(page);
    this.footer = new SubscriptionFooter(page);
    this.scrollUpArrow = page.locator('#scrollUp');
  }

  async addFeaturedProductToCart(name: string): Promise<void> {
    await this.featuredItems.byName(name).addToCart();
  }
}
