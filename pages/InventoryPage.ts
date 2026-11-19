import { Page, Locator } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId("title");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
    this.cartLink = page.getByTestId("shopping-cart-link");
  }

  async addToCart(itemName: string) {
    const addToCartButton = this.page
      .getByTestId("inventory-item")
      .filter({ hasText: itemName })
      .getByRole("button", { name: "Add to cart" });
    await addToCartButton.click();
  }
  async openCart() {
    await this.cartLink.click();
  }
}
