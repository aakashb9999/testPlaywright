import { Page } from "@playwright/test";
import { BasePage } from "./basePage";


export class MultipleWindows extends BasePage{

    constructor (page : Page){
        super(page)
    }

   async navigateToOrangeHRM(){
    await this.page.goto('/contact-sales')
   }

  async openAboutUs(): Promise<Page> {
        const [childWindowPage] = await Promise.all([
            this.page.context().waitForEvent("page"),
            this.page.getByRole("link", { name: "About Us" }).click()
        ]);

        await childWindowPage.waitForLoadState();

        return childWindowPage;
    }

    async closeWindow(page: Page) {
        await page.close();
    }

    async bringToFront(page: Page) {
        await page.bringToFront();
    }

     async getAllPages() {
        return this.page.context().pages();
    }

    async getPageTitle(page: Page) {
        return await page.title();
    }


}