import { FrameLocator, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";


export class FrameHandlingPage extends BasePage{
    private readonly imagetitle:Locator
    private readonly frameLocator : FrameLocator
    private readonly namefield:Locator
    private readonly dropDownfield : Locator
    private readonly parentFrame : FrameLocator
    private readonly childFrame : FrameLocator


    constructor(page:Page){
    super(page)
    this.imagetitle=page.getByTitle('Vehicle-Registration-Forms-and-Examples')
    this.frameLocator =page.frameLocator('#frame-one748593425');
    this.namefield = this.frameLocator.locator("input[name='RESULT_TextField-1']")
    this.dropDownfield = this.frameLocator.locator("#RESULT_RadioButton-13")
    this.parentFrame = page.frameLocator('#parent_iframe')
    this.childFrame = this.parentFrame.frameLocator('#iframe1')
      }

    async goToFrameHandlingPage() : Promise<void>{
    await this.page.goto('/templates/registration-form-templates/vehicle-registration-form/')
}

   async clickOnImage() : Promise<void>{
    await this.imagetitle.click()
   }

   async enterValueinFrame(){
      await this.namefield.fill("hello")
   }

   async selectChoice(){
    await this.dropDownfield.click({force:true});
    await this.dropDownfield.selectOption({ label: "Florida" });

   }

   async goToNestedFrame() :Promise<void>{
    await this.page.goto('/nested-iframes-example/');
   }

   async parentFrameClickHere():Promise<Locator>{
     return this.parentFrame.getByRole('button',{name:'Click Here'});
   }

   async parentFramegetValue(){
    let ab = this.parentFrameClickHere();
    (await ab).click();
    let message = await this.parentFrame.locator('#processing').innerText()
    console.log("Message Displayed is "+ message)
   }

   async childFrameClickHere():Promise<Locator>{
     return this.childFrame.getByRole('button',{name:'Click Here'});
   }

   async childFramegetValue(){
    let ab = this.childFrameClickHere();
    (await ab).click();
    let message = await this.childFrame.locator('#processing').innerText()
    console.log("Message Displayed is "+ message)
   }


}