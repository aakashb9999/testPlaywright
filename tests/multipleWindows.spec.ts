import { test, expect } from "../src/fixtures/pageFixtures";

test("Handle multiple windows", async ({ multipleWindows, page }) => {

    await multipleWindows.navigateToOrangeHRM();

    const childWindowPage = await multipleWindows.openAboutUs();

    const allPages = await multipleWindows.getAllPages();

    console.log("Total number of pages:", allPages.length);

    await multipleWindows.bringToFront(childWindowPage);

    console.log(
        "Child window title:",
        await multipleWindows.getPageTitle(childWindowPage)
    );

    await multipleWindows.closeWindow(childWindowPage);

    await multipleWindows.bringToFront(page);

    console.log(
        "Parent window title:",
        await multipleWindows.getPageTitle(page)
    );

   // await page.pause();
});

 test('test multiple window',async({multipleWindows1,page})=>{
       await multipleWindows1.navigateToOrangeHRM();
       const childWindows = await multipleWindows1.navigateToAboutUs();
       await multipleWindows1.bringToFront(childWindows);
       let childpagetitle = await multipleWindows1.getPageTitle(childWindows)
       console.log(" Child page title is " + childpagetitle)
       await multipleWindows1.closepage(childWindows)
       let title = await multipleWindows1.getPageTitle(page);
       console.log(" Parent Page Title is " + title)

})



