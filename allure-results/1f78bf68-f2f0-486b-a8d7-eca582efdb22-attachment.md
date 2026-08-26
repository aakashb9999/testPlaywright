# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: webpagination.spec.ts >> Select Data
- Location: tests\webpagination.spec.ts:4:5

# Error details

```
Error: page.waitForTimeout: Test ended.
```

# Test source

```ts
  1  | import { Page,Locator } from "@playwright/test";
  2  | import { BasePage } from "./basePage";
  3  | 
  4  | 
  5  | export class webtable extends BasePage{
  6  |     private readonly dataTable:Locator
  7  |     private readonly nextBtn : Locator
  8  | 
  9  |     constructor(page:Page){
  10 |         super(page)
  11 |         this.dataTable = page.locator("#tableBody tr").filter({hasText:"hayden_stone"}).locator("input[type='checkbox']");
  12 |         this.nextBtn = page.getByRole('button',{name:'›',exact:true})
  13 |     }
  14 | 
  15 |     
  16 |     async selectData(){
  17 |       
  18 |         while(true){
  19 |         const expectedValue = await this.dataTable.isVisible();
  20 |         if(expectedValue){
  21 |            await this.dataTable.check();
  22 |            break;
  23 |         }     
  24 |         else{
  25 |             await this.nextBtn.click();
> 26 |             await this.page.waitForTimeout(3000)
     |                             ^ Error: page.waitForTimeout: Test ended.
  27 |             let ab = await this.nextBtn.isDisabled();
  28 |             if(ab){
  29 |                 console.log("Pagination is over")
  30 |             break;
  31 |             }
  32 | 
  33 |         }
  34 |         
  35 |         }
  36 |         
  37 |     }
  38 |     async navigateToUrl(){
  39 |      this.page.goto('/opencart/ui/webtable-pagination.html')
  40 |     }
  41 | 
  42 | }
```