import {test} from '../src/fixtures/pageFixtures'

test('verify Login details', async({loginPage,page})=>{
await loginPage.gotoLogin();
await loginPage.filluserdetails(process.env.username1!,process.env.password1!)
await page.pause();
})