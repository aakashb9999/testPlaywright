# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: framehandling.spec.ts >> Nested Frame Handling Scenario
- Location: tests\framehandling.spec.ts:12:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.dezlearn.com/nested-iframes-example/
Call log:
  - navigating to "https://www.dezlearn.com/nested-iframes-example/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1  | import { FrameLocator, Locator, Page } from "@playwright/test";
  2  | import { BasePage } from "./basePage";
  3  | 
  4  | 
  5  | export class FrameHandlingPage extends BasePage{
  6  |     private readonly imagetitle:Locator
  7  |     private readonly frameLocator : FrameLocator
  8  |     private readonly namefield:Locator
  9  |     private readonly dropDownfield : Locator
  10 |     private readonly parentFrame : FrameLocator
  11 |     private readonly childFrame : FrameLocator
  12 |     private readonly clickHereBtn : Locator
  13 | 
  14 | 
  15 |     constructor(page:Page){
  16 |     super(page)
  17 |     this.imagetitle=page.getByTitle('Vehicle-Registration-Forms-and-Examples')
  18 |     this.frameLocator =page.frameLocator('#frame-one748593425');
  19 |     this.namefield = this.frameLocator.locator("input[name='RESULT_TextField-1']")
  20 |     this.dropDownfield = this.frameLocator.locator("#RESULT_RadioButton-13")
  21 |     this.parentFrame = page.frameLocator('#parent_iframe')
  22 |     this.childFrame = page.frameLocator('#iframe1')
  23 |     this.clickHereBtn = this.parentFrame.getByRole('button',{name:'Click Here'})
  24 |     this.clickHereBtn = this.childFrame.getByRole('button',{name:'Click Here'})
  25 |     }
  26 | 
  27 |     async goToFrameHandlingPage() : Promise<void>{
  28 |     await this.page.goto('/templates/registration-form-templates/vehicle-registration-form/')
  29 | }
  30 | 
  31 |    async clickOnImage() : Promise<void>{
  32 |     await this.imagetitle.click()
  33 |    }
  34 | 
  35 |    async enterValueinFrame(){
  36 |       await this.namefield.fill("hello")
  37 |    }
  38 | 
  39 |    async selectChoice(){
  40 |     await this.dropDownfield.click({force:true});
  41 |     await this.dropDownfield.selectOption({ label: "Florida" });
  42 | 
  43 |    }
  44 | 
  45 |    async goToNestedFrame() :Promise<void>{
> 46 |     await this.page.goto('/nested-iframes-example/');
     |                     ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.dezlearn.com/nested-iframes-example/
  47 |    }
  48 | 
  49 |    async parentFrameClickHere():Promise<Locator>{
  50 |      return this.parentFrame.getByRole('button',{name:'Click Here'});
  51 |    }
  52 | 
  53 |    async parentFramegetValue(){
  54 |     let ab = this.parentFrameClickHere();
  55 |     (await ab).click();
  56 |     let message = await this.parentFrame.locator('#processing').innerText()
  57 |     console.log("Message Displayed is "+ message)
  58 |    }
  59 | 
  60 | async getChildFrameValue() : Promise<string>{
  61 |    let value=  this.childFrame.getByRole('button',{name:'Click Here'});
  62 |     await value.click()
  63 |     let message = await this.childFrame.locator('#processing').innerText()
  64 |     console.log("Message Displayed is " + message)
  65 |     return message
  66 | }
  67 | 
  68 | }
```