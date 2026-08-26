# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: calendar.spec.ts >> Select the CalendarDate
- Location: tests\calendar.spec.ts:4:5

# Error details

```
Error: locator.click: Error: strict mode violation: getByRole('link', { name: '21' }) resolved to 2 elements:
    1) <a class="post-count-link" href="https://seleniumpractise.blogspot.com/2021/">↵2021↵</a> aka getByRole('link', { name: '2021' })
    2) <a href="#" class="ui-state-default">21</a> aka getByRole('link', { name: '21', exact: true })

Call log:
  - waiting for getByRole('link', { name: '21' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - iframe [ref=e5]:
    - table [ref=f1e8]:
      - rowgroup [ref=f1e9]:
        - row [ref=f1e10]:
          - cell [ref=f1e11]:
            - link "Go to Blogger.com" [ref=f1e12] [cursor=pointer]:
              - /url: https://draft.blogger.com/
          - cell [ref=f1e13]:
            - table [ref=f1e16]:
              - rowgroup [ref=f1e17]:
                - row [ref=f1e18]:
                  - cell [ref=f1e19]:
                    - textbox [ref=f1e20]
                  - cell [ref=f1e21]:
                    - button "Search" [ref=f1e22] [cursor=pointer]
          - cell "More" [ref=f1e23]:
            - combobox "More options" [ref=f1e24]:
              - option "More" [selected]
              - option "Share by email"
              - option "Share with Facebook"
              - option "Share with Twitter"
              - option "Report Abuse"
          - cell [ref=f1e25]:
            - link "Create Blog" [ref=f1e26] [cursor=pointer]:
              - /url: ./onboarding
            - link "Sign In" [ref=f1e27] [cursor=pointer]:
              - /url: https://draft.blogger.com/
  - generic [ref=e19]:
    - banner [ref=e20]:
      - generic [ref=e26]:
        - heading [level=1] [ref=e28]:
          - link "Selenium Practise" [ref=e29] [cursor=pointer]:
            - /url: https://seleniumpractise.blogspot.com/
        - generic:
          - paragraph
    - generic [ref=e33]:
      - generic:
        - generic [ref=e44]:
          - generic [ref=e46]:
            - heading "Tuesday, August 9, 2016" [level=2] [ref=e47]
            - generic [ref=e49]:
              - generic [ref=e50]:
                - heading "How to handle calendar in Selenium Webdriver" [level=3] [ref=e51]
                - generic [ref=e52]:
                  - heading "Calendar Handle" [level=1] [ref=e54]
                  - paragraph [ref=e55]:
                    - text: "Date:"
                    - textbox [active] [ref=e56]
                - generic [ref=e58]:
                  - generic [ref=e59]:
                    - text: Posted by
                    - link "Mukesh Otwani" [ref=e61] [cursor=pointer]:
                      - /url: https://draft.blogger.com/profile/09647533981597714055
                  - generic [ref=e62]:
                    - text: at
                    - link "10:39 AM" [ref=e63] [cursor=pointer]:
                      - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html
                  - generic [ref=e64]:
                    - link "Email This" [ref=e65] [cursor=pointer]:
                      - /url: https://draft.blogger.com/share-post.g?blogID=4418638268846869874&postID=2633212108852578826&target=email
                    - link "BlogThis!" [ref=e67] [cursor=pointer]:
                      - /url: https://draft.blogger.com/share-post.g?blogID=4418638268846869874&postID=2633212108852578826&target=blog
                    - link "Share to X" [ref=e69] [cursor=pointer]:
                      - /url: https://draft.blogger.com/share-post.g?blogID=4418638268846869874&postID=2633212108852578826&target=twitter
                    - link "Share to Facebook" [ref=e71] [cursor=pointer]:
                      - /url: https://draft.blogger.com/share-post.g?blogID=4418638268846869874&postID=2633212108852578826&target=facebook
                    - link "Share to Pinterest" [ref=e73] [cursor=pointer]:
                      - /url: https://draft.blogger.com/share-post.g?blogID=4418638268846869874&postID=2633212108852578826&target=pinterest
              - generic [ref=e75]:
                - heading "No comments:" [level=4] [ref=e76]
                - paragraph
                - generic [ref=e77]:
                  - heading "Post a Comment" [level=4] [ref=e78]
                  - paragraph
                  - link:
                    - /url: https://draft.blogger.com/comment/frame/4418638268846869874?po=2633212108852578826&hl=en&saa=85391&origin=https%3A%2F%2Fseleniumpractise.blogspot.com&blogspotRpcToken=6896296
                  - iframe [ref=e79]:
                    - generic [ref=f2e7]:
                      - paragraph [ref=f2e8]: To leave a comment, click the button below to sign in with Google.
                      - button "Sign in with Google" [ref=f2e9] [cursor=pointer]
                - paragraph
          - generic [ref=e80]:
            - link "Newer Post" [ref=e82] [cursor=pointer]:
              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-handle-autocomplete-feature-in.html
            - link "Older Post" [ref=e84] [cursor=pointer]:
              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-use-explicit-wait-in-selenium.html
            - link "Home" [ref=e85] [cursor=pointer]:
              - /url: https://seleniumpractise.blogspot.com/
          - generic [ref=e87]:
            - text: "Subscribe to:"
            - link "Post Comments (Atom)" [ref=e88] [cursor=pointer]:
              - /url: https://seleniumpractise.blogspot.com/feeds/2633212108852578826/comments/default
        - generic:
          - generic:
            - complementary
        - complementary [ref=e91]:
          - generic [ref=e92]:
            - generic [ref=e93]:
              - heading "About Me" [level=2] [ref=e94]
              - generic [ref=e95]:
                - term [ref=e97]:
                  - link "Mukesh Otwani" [ref=e98] [cursor=pointer]:
                    - /url: https://draft.blogger.com/profile/09647533981597714055
                - link "View my complete profile" [ref=e99] [cursor=pointer]:
                  - /url: https://draft.blogger.com/profile/09647533981597714055
            - generic [ref=e100]:
              - heading "Blog Archive" [level=2] [ref=e101]
              - generic [ref=e104]:
                - list [ref=e105]:
                  - listitem [ref=e106]:
                    - link "►" [ref=e107] [cursor=pointer]:
                      - /url: javascript:void(0)
                    - link "2025" [ref=e108] [cursor=pointer]:
                      - /url: https://seleniumpractise.blogspot.com/2025/
                    - text: (3)
                - list [ref=e109]:
                  - listitem [ref=e110]:
                    - link "►" [ref=e111] [cursor=pointer]:
                      - /url: javascript:void(0)
                    - link "2021" [ref=e112] [cursor=pointer]:
                      - /url: https://seleniumpractise.blogspot.com/2021/
                    - text: (2)
                - list [ref=e113]:
                  - listitem [ref=e114]:
                    - link "►" [ref=e115] [cursor=pointer]:
                      - /url: javascript:void(0)
                    - link "2019" [ref=e116] [cursor=pointer]:
                      - /url: https://seleniumpractise.blogspot.com/2019/
                    - text: (5)
                - list [ref=e117]:
                  - listitem [ref=e118]:
                    - link "►" [ref=e119] [cursor=pointer]:
                      - /url: javascript:void(0)
                    - link "2018" [ref=e120] [cursor=pointer]:
                      - /url: https://seleniumpractise.blogspot.com/2018/
                    - text: (2)
                - list [ref=e121]:
                  - listitem [ref=e122]:
                    - link "►" [ref=e123] [cursor=pointer]:
                      - /url: javascript:void(0)
                    - link "2017" [ref=e124] [cursor=pointer]:
                      - /url: https://seleniumpractise.blogspot.com/2017/
                    - text: (6)
                - list [ref=e125]:
                  - listitem [ref=e126]:
                    - link "▼" [ref=e127] [cursor=pointer]:
                      - /url: javascript:void(0)
                    - link "2016" [ref=e128] [cursor=pointer]:
                      - /url: https://seleniumpractise.blogspot.com/2016/
                    - text: (11)
                    - list [ref=e129]:
                      - listitem [ref=e130]:
                        - link "►" [ref=e131] [cursor=pointer]:
                          - /url: javascript:void(0)
                        - link "December" [ref=e132] [cursor=pointer]:
                          - /url: https://seleniumpractise.blogspot.com/2016/12/
                        - text: (1)
                    - list [ref=e133]:
                      - listitem [ref=e134]:
                        - link "►" [ref=e135] [cursor=pointer]:
                          - /url: javascript:void(0)
                        - link "November" [ref=e136] [cursor=pointer]:
                          - /url: https://seleniumpractise.blogspot.com/2016/11/
                        - text: (1)
                    - list [ref=e137]:
                      - listitem [ref=e138]:
                        - link "►" [ref=e139] [cursor=pointer]:
                          - /url: javascript:void(0)
                        - link "September" [ref=e140] [cursor=pointer]:
                          - /url: https://seleniumpractise.blogspot.com/2016/09/
                        - text: (2)
                    - list [ref=e141]:
                      - listitem [ref=e142]:
                        - link "▼" [ref=e143] [cursor=pointer]:
                          - /url: javascript:void(0)
                        - link "August" [ref=e144] [cursor=pointer]:
                          - /url: https://seleniumpractise.blogspot.com/2016/08/
                        - text: (7)
                        - list [ref=e145]:
                          - listitem [ref=e146]:
                            - link "Bootstrap Dropdown Example for Selenium" [ref=e147] [cursor=pointer]:
                              - /url: https://seleniumpractise.blogspot.com/2016/08/bootstrap-dropdown-example-for-selenium.html
                          - listitem [ref=e148]:
                            - link "How to handle autocomplete feature in Selenium Web..." [ref=e149] [cursor=pointer]:
                              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-handle-autocomplete-feature-in.html
                          - listitem [ref=e150]:
                            - link "How to handle calendar in Selenium Webdriver" [ref=e151] [cursor=pointer]:
                              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-handle-calendar-in-selenium.html
                          - listitem [ref=e152]:
                            - link "How to use explicit wait in Selenium" [ref=e153] [cursor=pointer]:
                              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-use-explicit-wait-in-selenium.html
                          - listitem [ref=e154]:
                            - link "How to perform mouse hover in Selenium Webdriver" [ref=e155] [cursor=pointer]:
                              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-perform-mouse-hover-in-selenium.html
                          - listitem [ref=e156]:
                            - link "How to automate tooltip in Selenium webdriver" [ref=e157] [cursor=pointer]:
                              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-automate-tooltip-in-selenium.html
                          - listitem [ref=e158]:
                            - link "How to automate radio button in Selenium Webdriver" [ref=e159] [cursor=pointer]:
                              - /url: https://seleniumpractise.blogspot.com/2016/08/how-to-automate-radio-button-in.html
    - contentinfo [ref=e160]:
      - generic [ref=e163]:
        - table:
          - rowgroup:
            - row:
              - cell
              - cell
        - generic [ref=e166]:
          - text: Simple theme. Powered by
          - link "Blogger" [ref=e167] [cursor=pointer]:
            - /url: https://draft.blogger.com
          - text: .
  - generic [ref=e168]:
    - generic [ref=e169]:
      - generic "Prev" [ref=e170]
      - generic "Next" [ref=e172]
      - generic [ref=e174]: December 2026
    - table [ref=e175]:
      - rowgroup [ref=e176]:
        - row [ref=e177]:
          - columnheader "Su" [ref=e178]
          - columnheader "Mo" [ref=e179]
          - columnheader "Tu" [ref=e180]
          - columnheader "We" [ref=e181]
          - columnheader "Th" [ref=e182]
          - columnheader "Fr" [ref=e183]
          - columnheader "Sa" [ref=e184]
      - rowgroup [ref=e185]:
        - row [ref=e186]:
          - cell
          - cell
          - cell [ref=e187]:
            - link "1" [ref=e188] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e189]:
            - link "2" [ref=e190] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e191]:
            - link "3" [ref=e192] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e193]:
            - link "4" [ref=e194] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e195]:
            - link "5" [ref=e196] [cursor=pointer]:
              - /url: "#"
        - row [ref=e197]:
          - cell [ref=e198]:
            - link "6" [ref=e199] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e200]:
            - link "7" [ref=e201] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e202]:
            - link "8" [ref=e203] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e204]:
            - link "9" [ref=e205] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e206]:
            - link "10" [ref=e207] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e208]:
            - link "11" [ref=e209] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e210]:
            - link "12" [ref=e211] [cursor=pointer]:
              - /url: "#"
        - row [ref=e212]:
          - cell [ref=e213]:
            - link "13" [ref=e214] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e215]:
            - link "14" [ref=e216] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e217]:
            - link "15" [ref=e218] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e219]:
            - link "16" [ref=e220] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e221]:
            - link "17" [ref=e222] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e223]:
            - link "18" [ref=e224] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e225]:
            - link "19" [ref=e226] [cursor=pointer]:
              - /url: "#"
        - row [ref=e227]:
          - cell [ref=e228]:
            - link "20" [ref=e229] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e230]:
            - link "21" [ref=e231] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e232]:
            - link "22" [ref=e233] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e234]:
            - link "23" [ref=e235] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e236]:
            - link "24" [ref=e237] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e238]:
            - link "25" [ref=e239] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e240]:
            - link "26" [ref=e241] [cursor=pointer]:
              - /url: "#"
        - row [ref=e242]:
          - cell [ref=e243]:
            - link "27" [ref=e244] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e245]:
            - link "28" [ref=e246] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e247]:
            - link "29" [ref=e248] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e249]:
            - link "30" [ref=e250] [cursor=pointer]:
              - /url: "#"
          - cell [ref=e251]:
            - link "31" [ref=e252] [cursor=pointer]:
              - /url: "#"
          - cell
          - cell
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
  8  | private readonly nextBtn : Locator
  9  | 
  10 | 
  11 | constructor(page : Page){
  12 | super(page);
  13 | this.calendarTextBox=page.locator('#datepicker')
  14 | this.month = page.locator('.ui-datepicker-month')
  15 | this.year = page.locator('.ui-datepicker-year')
  16 | this.nextBtn = page.getByText('Next',{exact:true})
  17 | }
  18 | 
  19 | 
  20 | async gotoCalendarUrl(): Promise<void> {
  21 |     await this.page.goto('/2016/08/how-to-handle-calendar-in-selenium.html', {
  22 |         waitUntil: 'domcontentloaded'
  23 |     });
  24 | }
  25 | 
  26 | 
  27 | async selectCalendarDate(date:string){
  28 |     await this.calendarTextBox.click()
  29 |     let month = await this.month.textContent()
  30 |     let Year =  await this.year.textContent()
  31 |     let currentMonthYear = `${month?.trim()} ${Year?.trim()}`
  32 |     console.log("current month year is " + currentMonthYear)
  33 |     console.log("expected month year is " + date)
  34 | 
  35 |     while(true){
  36 |    if(currentMonthYear === date){
> 37 |    await this.page.getByRole('link',{name:'21'}).click()
     |                                                  ^ Error: locator.click: Error: strict mode violation: getByRole('link', { name: '21' }) resolved to 2 elements:
  38 |    break;
  39 |    }
  40 |    else{
  41 |     await this.nextBtn.click();
  42 |     await this.page.waitForTimeout(500);
  43 |     month = await this.month.textContent()
  44 |     Year =  await this.year.textContent()
  45 |     currentMonthYear = `${month?.trim()} ${Year?.trim()}`
  46 |    }
  47 |     }
  48 | }
  49 | 
  50 | 
  51 | }
```