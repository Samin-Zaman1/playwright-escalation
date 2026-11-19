import { Page, Locator } from "@playwright/test";
import { expect } from "@playwright/test";

export class CheckoutCompletePage {
    readonly page: Page;
    readonly title: Locator;
    readonly completeHeader: Locator;

    constructor(page: Page){
        this.page = page;
        this.title = page.getByTestId("title");
        this.completeHeader = page.getByTestId("complete-header");
    }

    async validateCompletion(){
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }
}