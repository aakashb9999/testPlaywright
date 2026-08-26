import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv'
const Env = (process.env.Env||'qa').trim()
const result = dotenv.config({
  path:`config/.env.${Env}`
})

if(result.error){
  console.log(result.error)
}
else{
  console.log("Base Url is " ,process.env.nestedFrame);
  console.log(`Running on enviroment ` ,Env)
}

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,
  reporter: [
   ['allure-playwright',{
    outputfolder:'allure-result',
    suiteTitle:true
   }]
  ],
  use: {
     trace: 'on-first-retry',
     headless:false,
     baseURL: process.env.webpagination
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

});
