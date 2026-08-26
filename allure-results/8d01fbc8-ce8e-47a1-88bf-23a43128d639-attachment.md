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
  - waiting for locator('#iframe1').contentFrame().getByRole('button', { name: 'Click Here' })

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
                    - generic [ref=e88]: 
                - listitem [ref=e91]:
                  - link "Cucumber BDD Automation" [ref=e92] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/learn-cucumber-bdd/
                    - generic [ref=e93]: 
                - listitem [ref=e96]:
                  - link "Rest API Automation" [ref=e97] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/rest-api-automation-using-restassured/
                    - generic [ref=e98]: 
                - listitem [ref=e101]:
                  - link "Automation Framework Design" [ref=e102] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/learn-automation-framework-design-using-testng/
                    - generic [ref=e103]: 
                - listitem [ref=e106]:
                  - link "Java for Beginner" [ref=e107] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/learn-java/
                    - generic [ref=e108]: 
                - listitem [ref=e111]:
                  - link "Master XPath and CSS Selectors" [ref=e112] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/master-xpath-and-css-selectors/
                    - generic [ref=e113]: 
                - listitem [ref=e116]:
                  - link "Master JavaScript with Node.js" [ref=e117] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/master-javascript-with-nodejs/
                    - generic [ref=e118]: 
            - generic [ref=e122]:
              - heading "Certifications" [level=4] [ref=e125]
              - list [ref=e128]:
                - listitem [ref=e129]:
                  - link "Selenium WebDriver with Java Automation Certification" [ref=e130] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/selenium-webdriver-certification/
                    - generic [ref=e131]: 
                - listitem [ref=e134]:
                  - link "REST API Automation Certification" [ref=e135] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/rest-api-automation-certification/
                    - generic [ref=e136]: 
                - listitem [ref=e139]:
                  - link "Cucumber BDD Automation Certification" [ref=e140] [cursor=pointer]:
                    - /url: https://www.dezlearn.com/certifications/cucumber-bdd-automation-certification/
                    - generic [ref=e141]: 
            - generic [ref=e145]:
              - heading "Connect" [level=4] [ref=e148]
              - list [ref=e151]:
                - listitem [ref=e152]:
                  - link "LinkedIn" [ref=e153] [cursor=pointer]:
                    - /url: http://www.linkedin.com/in/dezlearn
                    - generic [ref=e154]: 
                - listitem [ref=e157]:
                  - link "Facebook" [ref=e158] [cursor=pointer]:
                    - /url: https://www.facebook.com/dezlearn
                    - generic [ref=e159]: 
                - listitem [ref=e162]:
                  - link "YouTube" [ref=e163] [cursor=pointer]:
                    - /url: https://www.youtube.com/c/DezlearnEducation
                    - generic [ref=e164]: 
                - listitem [ref=e167]:
                  - link "FB Group" [ref=e168] [cursor=pointer]:
                    - /url: http://www.facebook.com/groups/dezlearn/
                    - generic [ref=e169]: 
                - listitem [ref=e172]:
                  - link "Instagram" [ref=e173] [cursor=pointer]:
                    - /url: https://www.instagram.com/dezlearn/
                    - generic [ref=e174]: 
            - generic [ref=e187]:
              - textbox "email" [ref=e191]:
                - /placeholder: Email
              - button "SUBSCRIBE" [ref=e193] [cursor=pointer]
          - generic [ref=e197]:
            - generic [ref=e198]: Copyright © 2026 Dezlearn
            - paragraph [ref=e203]:
              - generic [ref=e204]:
                - link "Privacy Policy |" [ref=e205] [cursor=pointer]:
                  - /url: https://www.dezlearn.com/legal/privacy-policy/
                - link "Terms and Conditions" [ref=e206] [cursor=pointer]:
                  - /url: https://www.dezlearn.com/legal/terms-and-conditions/
  - generic [ref=e207]: desktop
  - iframe [ref=e209]:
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
  46 |     await this.page.goto('/nested-iframes-example/');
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
> 61 |     await this.childFrame.getByRole('button',{name:'Click Here'}).click()
     |                                                                   ^ Error: locator.click: Test timeout of 30000ms exceeded.
  62 |     let message = await this.childFrame.locator('#processing').innerText()
  63 |     console.log("Message Displayed is " + message)
  64 |     return message
  65 | }
  66 | 
  67 | }
```