# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: calendar.spec.ts >> Select the CalendarDate
- Location: tests\calendar.spec.ts:19:5

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { BasePage } from "./basePage";
  2  | import {Locator, Page} from '@playwright/test';
  3  | 
  4  | export class CalendarPage extends BasePage{
  5  | private readonly calendarTextBox : Locator
  6  | private readonly month:Locator
  7  | private readonly year : Locator
  8  | 
  9  | constructor(page : Page){
  10 | super(page);
  11 | this.calendarTextBox=page.locator('#datepicker')
  12 | this.month = page.locator('#ui-datepicker-month')
  13 | this.year = page.locator('#ui-datepicker-year')
  14 | }
  15 | 
  16 | 
  17 | async gotoCalendarUrl(): Promise<void> {
> 18 |     await this.page.goto('/2016/08/how-to-handle-calendar-in-selenium.html', {
     |                     ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  19 |         waitUntil: 'domcontentloaded'
  20 |     });
  21 | }
  22 | 
  23 | 
  24 | async selectCalendarDate(date:string){
  25 |     let month = await this.month.textContent()
  26 |     let Year =  await this.year.textContent()
  27 |     console.log("year is " + Year)
  28 |     console.log("month is " + month)
  29 | 
  30 | }
  31 | 
  32 | 
  33 | }
```