import { Page } from "@playwright/test";
import { BasePage } from "./basePage";


export class MultipleWindow1 extends BasePage{



    constructor(page:Page){
        super(page)
    }

     async navigateToOrangeHRM(){
    await this.page.goto('/contact-sales')
   }

   async navigateToAboutUs() : Promise<Page>{
    const [childwindow] = await Promise.all([
    this.page.context().waitForEvent('page'),
    this.page.getByRole("link", { name: "About Us" }).click()
    ])
    await childwindow.waitForLoadState();
    return childwindow
   }

   async closepage(page:Page){
    await page.close();
   }

   async bringToFront(page:Page){
    await page.bringToFront()
   }

   async getAllPages(){
     this.page.context().pages();
   }

      async getPageTitle(page: Page) {
        return await page.title();
    }

}