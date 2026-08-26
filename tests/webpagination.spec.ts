import {test} from '../src/fixtures/pageFixtures'


test('Select Data',async({webTable,page})=>{
    webTable.navigateToUrl()
    webTable.selectData();
    await page.pause();

})