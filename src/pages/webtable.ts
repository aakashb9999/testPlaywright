import { Page,Locator } from "@playwright/test";
import { BasePage } from "./basePage";


export class webtable extends BasePage{
    private readonly dataTable:Locator
    private readonly nextBtn : Locator

    constructor(page:Page){
        super(page)
        this.dataTable = page.locator("#tableBody tr").filter({hasText:"hayden_stone"}).locator("input[type='checkbox']");
        this.nextBtn = page.getByRole('button',{name:'›',exact:true})
    }

    
    async selectData(){
      
        while(true){
        const expectedValue = await this.dataTable.isVisible();
        if(expectedValue){
           await this.dataTable.check();
           break;
        }     
        else{
            await this.nextBtn.click();
            await this.page.waitForTimeout(3000)
            let ab = await this.nextBtn.isDisabled();
            if(ab){
                console.log("Pagination is over")
            break;
            }

        }
        
        }
        
    }
    async navigateToUrl(){
     this.page.goto('/opencart/ui/webtable-pagination.html')
    }

}