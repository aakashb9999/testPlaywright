# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginpage.spec.ts >> verify Login details
- Location: tests\loginpage.spec.ts:3:5

# Error details

```
Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
Call log:
  - navigating to "/opencart/index.php?route=account/login", waiting until "load"

```

# Test source

```ts
  1  | import { Locator ,Page} from "@playwright/test";
  2  | import { BasePage } from "./basePage";
  3  | 
  4  | export class LoginPage extends BasePage{
  5  | private readonly emailAddress : Locator
  6  | private readonly passwordtextbox:Locator
  7  | private readonly loginBtn :Locator
  8  | 
  9  | constructor(page: Page){
  10 | super(page);
  11 | this.emailAddress=page.getByRole('textbox',{name:'E-Mail Address'})
  12 | this.passwordtextbox = page.getByRole('textbox',{name:'password'})
  13 | this.loginBtn = page.getByRole('button',{name:'Login'})
  14 | }
  15 | 
  16 | async filluserdetails(email : string,password :string) :Promise<void>{
  17 | await this.emailAddress.fill(email);
  18 | await this.passwordtextbox.fill(password);
  19 | await this.loginBtn.click()
  20 | }
  21 | 
  22 | async gotoLogin() : Promise<void>{
> 23 |     await this.page.goto('/opencart/index.php?route=account/login');
     |                     ^ Error: page.goto: Protocol error (Page.navigate): Cannot navigate to invalid URL
  24 | }
  25 | 
  26 | }
```