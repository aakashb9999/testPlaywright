import {test} from '../src/fixtures/pageFixtures'
test('Frame Handling Scenario',async({page,frameHandling})=>{
await frameHandling.goToFrameHandlingPage()
await frameHandling.clickOnImage()
await frameHandling.enterValueinFrame();
await frameHandling.selectChoice()
await page.pause()
})



test('Nested Frame Handling Scenario',async({frameHandling,page})=>{
await frameHandling.goToNestedFrame();
await frameHandling.parentFramegetValue();
await frameHandling.childFramegetValue();
})