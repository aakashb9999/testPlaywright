# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: calendar.spec.ts >> Select the CalendarDate
- Location: tests\calendar.spec.ts:4:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html", waiting until "domcontentloaded"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - iframe [ref=e5]:
    
  - generic [ref=e19]:
    - banner [ref=e20]:
      - generic [ref=e26]:
        - heading [level=1] [ref=e28]:
          - link "Selenium Practise" [ref=e29] [cursor=pointer]:
            - /url: https://seleniumpractise.blogspot.com/
        - generic:
          - paragraph
    - generic [ref=e46]:
      - heading "Tuesday, August 9, 2016" [level=2] [ref=e47]
      - heading "How to handle calendar in Selenium Webdriver" [level=3] [ref=e51]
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
  12 | this.month = page.locator('.ui-datepicker-month')
  13 | this.year = page.locator('.ui-datepicker-year')
  14 | }
  15 | 
  16 | 
  17 | async gotoCalendarUrl(): Promise<void> {
> 18 |     await this.page.goto('/2016/08/how-to-handle-calendar-in-selenium.html', {
     |                     ^ Error: page.goto: Test timeout of 30000ms exceeded.
  19 |         waitUntil: 'domcontentloaded'
  20 |     });
  21 | }
  22 | 
  23 | 
  24 | async selectCalendarDate(date:string){
  25 |     await this.calendarTextBox.click()
  26 |     let month = await this.month.textContent()
  27 |     let Year =  await this.year.textContent()
  28 |     let currentMonthYear = `${month} ${Year}`.trim()
  29 |     console.log("current month year is " + currentMonthYear)
  30 |     console.log("expected month year is" + date)
  31 | 
  32 | }
  33 | 
  34 | 
  35 | }
```