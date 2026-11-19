import { Page, Locator } from "@playwright/test";

export class CheckoutPageOverview{
    readonly page: Page;
    readonly title: Locator;
    readonly finishButton: Locator;
    readonly cartItems: Locator;

    constructor(page: Page){
        this.page = page;
        this.title = page.getByTestId("title");
        this.finishButton = page.getByTestId("finish");
        this.cartItems = page.getByTestId("inventory-item");
    }

    async clickFinish(){
        await this.finishButton.click();
    }
}