import{test}from '../src/fixtures/pageFixtures'


test('Select the CalendarDate',async ({page,calendarPage})=>{
await calendarPage.gotoCalendarUrl();
await calendarPage.selectCalendarDate("December 2026","21");
await page.pause()
})
