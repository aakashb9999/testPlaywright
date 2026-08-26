import { Locator ,Page} from "@playwright/test";
import { BasePage } from "./basePage";

export class LoginPage extends BasePage{
private readonly emailAddress : Locator
private readonly passwordtextbox:Locator
private readonly loginBtn :Locator

constructor(page: Page){
super(page);
this.emailAddress=page.getByRole('textbox',{name:'E-Mail Address'})
this.passwordtextbox = page.getByRole('textbox',{name:'password'})
this.loginBtn = page.getByRole('button',{name:'Login'})
}

async filluserdetails(email : string,password :string) :Promise<void>{
await this.emailAddress.fill(email);
await this.passwordtextbox.fill(password);
await this.loginBtn.click()
}

async gotoLogin() : Promise<void>{
    await this.page.goto('/opencart/index.php?route=account/login');
}

}