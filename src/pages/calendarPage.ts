import { BasePage } from "./basePage";
import {Locator, Page} from '@playwright/test';

export class CalendarPage extends BasePage{
private readonly calendarTextBox : Locator
private readonly month:Locator
private readonly year : Locator
private readonly nextBtn : Locator


constructor(page : Page){
super(page);
this.calendarTextBox=page.locator('#datepicker')
this.month = page.locator('.ui-datepicker-month')
this.year = page.locator('.ui-datepicker-year')
this.nextBtn = page.getByText('Next',{exact:true})
}


async gotoCalendarUrl(): Promise<void> {
    await this.page.goto('/2016/08/how-to-handle-calendar-in-selenium.html', {
        waitUntil: 'domcontentloaded'
    });
}


async selectCalendarDate(Date:string,day:string){
 await this.calendarTextBox.click()
 let month = await this.month.innerText()
 let year = await this.year.innerText()
 let currentMonthYear = `${month.trim()} ${year.trim()}`
 let expectedMonthYear = Date

  while(true){
    if(currentMonthYear===expectedMonthYear){
        await this.page.getByRole('link',{name:day,exact:true}).click()
        break;
    }
    else{
        await this.nextBtn.click();
        await this.page.waitForTimeout(500);
        month = await this.month.innerText()
        year = await this.year.innerText()
        currentMonthYear = `${month.trim()} ${year.trim()}`
    }
  }

}


}