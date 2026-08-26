# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: framehandling.spec.ts >> Nested Frame Handling Scenario
- Location: tests\framehandling.spec.ts:12:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#iframe1').contentFrame().getByRole('button', { name: 'Click Here' }).nth(1)

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - link "Skip to content" [ref=e3] [cursor=pointer]:
      - /url: "#content"
    - banner [ref=e4]:
      - generic [ref=e8]:
        - link [ref=e12] [cursor=pointer]:
          - /url: https://www.dezlearn.com/
          - img "Dezlearn" [ref=e13]
        - text: 
        - navigation "Site Navigation" [ref=e16]:
          - list [ref=e18]:
            - listitem [ref=e19]:
              - link "Home" [ref=e20] [cursor=pointer]:
                - /url: https://www.dezlearn.com/
            - listitem [ref=e21]:
              - link "Courses" [ref=e22] [cursor=pointer]:
                - /url: https://www.dezlearn.com/courses/
            - listitem [ref=e23]:
              - link "Certifications " [ref=e24] [cursor=pointer]:
                - /url: https://www.dezlearn.com/certifications/
              - list [ref=e25]:
                - listitem [ref=e26]:
                  - link "Selenium WebDriver Certification" [ref=e27] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/selenium-webdriver-certification/
                - listitem [ref=e28]:
                  - link "Cucumber BDD Automation Certification" [ref=e29] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/cucumber-bdd-automation-certification/
                - listitem [ref=e30]:
                  - link "Rest API Automation Certification" [ref=e31] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/rest-api-automation-certification/
            - listitem [ref=e32]:
              - link "Articles" [ref=e33] [cursor=pointer]:
                - /url: https://www.dezlearn.com/articles/
            - listitem [ref=e34]:
              - link "Contact" [ref=e35] [cursor=pointer]:
                - /url: https://www.dezlearn.com/contact/
            - listitem [ref=e36]:
              - button "Join" [ref=e38] [cursor=pointer]
    - main [ref=e42]:
      - article [ref=e43]:
        - generic [ref=e49]:
          - heading "Nested iFrames Example" [level=2] [ref=e52]
          - iframe [active] [ref=e60]:
            - generic [active] [ref=f1e1]:
              - heading "Parent iframe" [level=4] [ref=f1e2]
              - paragraph [ref=f1e4]: Hooray..! You clicked the button from iframe 1
              - iframe [ref=f1e6]:
                - generic [ref=f3e1]:
                  - heading "iframe 2" [level=4] [ref=f3e2]
                  - button "Click Here" [ref=f3e4]
    - contentinfo [ref=e69]:
      - contentinfo [ref=e72]:
        - generic [ref=e75]:
          - generic [ref=e77]:
            - generic [ref=e79]:
              - heading "Courses" [level=4] [ref=e82]
              - list [ref=e85]:
                - listitem [ref=e86]:
                  - link "Selenium WebDriver with Java" [ref=e87] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/learn-selenium-webdriver/
                - listitem [ref=e89]:
                  - link "Cucumber BDD Automation" [ref=e90] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/learn-cucumber-bdd/
                - listitem [ref=e92]:
                  - link "Rest API Automation" [ref=e93] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/rest-api-automation-using-restassured/
                - listitem [ref=e95]:
                  - link "Automation Framework Design" [ref=e96] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/learn-automation-framework-design-using-testng/
                - listitem [ref=e98]:
                  - link "Java for Beginner" [ref=e99] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/learn-java/
                - listitem [ref=e101]:
                  - link "Master XPath and CSS Selectors" [ref=e102] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/master-xpath-and-css-selectors/
                - listitem [ref=e104]:
                  - link "Master JavaScript with Node.js" [ref=e105] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/master-javascript-with-nodejs/
            - generic [ref=e108]:
              - heading "Certifications" [level=4] [ref=e111]
              - list [ref=e114]:
                - listitem [ref=e115]:
                  - link "Selenium WebDriver with Java Automation Certification" [ref=e116] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/selenium-webdriver-certification/
                - listitem [ref=e118]:
                  - link "REST API Automation Certification" [ref=e119] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/rest-api-automation-certification/
                - listitem [ref=e121]:
                  - link "Cucumber BDD Automation Certification" [ref=e122] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/cucumber-bdd-automation-certification/
            - generic [ref=e125]:
              - heading "Connect" [level=4] [ref=e128]
              - list [ref=e131]:
                - listitem [ref=e132]:
                  - link "LinkedIn" [ref=e133] [cursor=pointer]:
                    - /url: http://www.linkedin.com/in/dezlearn
                - listitem [ref=e135]:
                  - link "Facebook" [ref=e136] [cursor=pointer]:
                    - /url: https://www.facebook.com/dezlearn
                - listitem [ref=e138]:
                  - link "YouTube" [ref=e139] [cursor=pointer]:
                    - /url: https://www.youtube.com/c/DezlearnEducation
                - listitem [ref=e141]:
                  - link "FB Group" [ref=e142] [cursor=pointer]:
                    - /url: http://www.facebook.com/groups/dezlearn/
                - listitem [ref=e144]:
                  - link "Instagram" [ref=e145] [cursor=pointer]:
                    - /url: https://www.instagram.com/dezlearn/
            - generic [ref=e157]:
              - textbox "email" [ref=e161]:
                - /placeholder: Email
              - button "SUBSCRIBE" [ref=e163] [cursor=pointer]
          - generic [ref=e167]:
            - generic [ref=e168]: Copyright © 2026 Dezlearn
            - paragraph [ref=e173]:
              - generic [ref=e174]:
                - link "Privacy Policy |" [ref=e175] [cursor=pointer]:
                  - /url: https://www.dezlearn.com/legal/privacy-policy/
                - link "Terms and Conditions" [ref=e176] [cursor=pointer]:
                  - /url: https://www.dezlearn.com/legal/terms-and-conditions/
  - iframe [ref=e178]:
    - generic [ref=f2e5]:
      - button "Close" [ref=f2e6] [cursor=pointer]: ×
      - generic [ref=f2e7]:
        - generic [ref=f2e8]:
          - generic:
            - paragraph
        - generic [ref=f2e9]:
          - generic [ref=f2e12]:
            - heading "Learn It Easy" [level=1] [ref=f2e13]
            - heading "Together!" [level=1] [ref=f2e14]
            - paragraph [ref=f2e15]: Join Dezlearn Community
          - generic [ref=f2e22]:
            - generic [ref=f2e24]:
              - textbox "email" [ref=f2e27]:
                - /placeholder: Email
              - textbox "name" [ref=f2e30]:
                - /placeholder: Name
            - button "Join Now" [ref=f2e34] [cursor=pointer]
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
  12 | 
  13 | 
  14 |     constructor(page:Page){
  15 |     super(page)
  16 |     this.imagetitle=page.getByTitle('Vehicle-Registration-Forms-and-Examples')
  17 |     this.frameLocator =page.frameLocator('#frame-one748593425');
  18 |     this.namefield = this.frameLocator.locator("input[name='RESULT_TextField-1']")
  19 |     this.dropDownfield = this.frameLocator.locator("#RESULT_RadioButton-13")
  20 |     this.parentFrame = page.frameLocator('#parent_iframe')
  21 |     this.childFrame = page.frameLocator('#iframe1')
  22 |       }
  23 | 
  24 |     async goToFrameHandlingPage() : Promise<void>{
  25 |     await this.page.goto('/templates/registration-form-templates/vehicle-registration-form/')
  26 | }
  27 | 
  28 |    async clickOnImage() : Promise<void>{
  29 |     await this.imagetitle.click()
  30 |    }
  31 | 
  32 |    async enterValueinFrame(){
  33 |       await this.namefield.fill("hello")
  34 |    }
  35 | 
  36 |    async selectChoice(){
  37 |     await this.dropDownfield.click({force:true});
  38 |     await this.dropDownfield.selectOption({ label: "Florida" });
  39 | 
  40 |    }
  41 | 
  42 |    async goToNestedFrame() :Promise<void>{
  43 |     await this.page.goto('/nested-iframes-example/');
  44 |    }
  45 | 
  46 |    async parentFrameClickHere():Promise<Locator>{
  47 |      return this.parentFrame.getByRole('button',{name:'Click Here'});
  48 |    }
  49 | 
  50 |    async parentFramegetValue(){
  51 |     let ab = this.parentFrameClickHere();
  52 |     (await ab).click();
  53 |     let message = await this.parentFrame.locator('#processing').innerText()
  54 |     console.log("Message Displayed is "+ message)
  55 |    }
  56 | 
  57 | async getChildFrameValue() : Promise<string>{
  58 |    let value=  this.childFrame.getByRole('button',{name:'Click Here'}).nth(1);
> 59 |     await value.click()
     |                 ^ Error: locator.click: Test timeout of 30000ms exceeded.
  60 |     let message = await this.childFrame.locator('#processing').innerText()
  61 |     console.log("Message Displayed is " + message)
  62 |     return message
  63 | }
  64 | 
  65 | }
```