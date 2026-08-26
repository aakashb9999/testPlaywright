import {test as baseTest} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { CalendarPage } from '../pages/calendarPage'
import { FrameHandlingPage } from '../pages/framehandlingPage'
import { MultipleWindows } from '../pages/multipleWindows'
import { MultipleWindow1 } from '../pages/multiplewindow1'
import { webtable } from '../pages/webtable'


type pageFixtures={
    loginPage : LoginPage
    calendarPage: CalendarPage
    frameHandling : FrameHandlingPage
    multipleWindows : MultipleWindows
    multipleWindows1 : MultipleWindow1
    webTable: webtable
}

export let test = baseTest.extend<pageFixtures>({

    loginPage : async({page},use)=>{
    let loginpage = new LoginPage(page);
    await use(loginpage)
    },

    calendarPage : async({page},use)=>{
        let calendarPage = new CalendarPage(page)
        await use(calendarPage)
    },

    frameHandling : async({page},use)=>{
        let frameHandling = new FrameHandlingPage(page)
        await use(frameHandling)
    },

    multipleWindows : async({page},use)=>{
    let multipleWindows = new MultipleWindows(page)
    await use(multipleWindows)
    },

    multipleWindows1:async({page},use)=>{
    let multiplewindow1 = new MultipleWindow1(page)
    await use(multiplewindow1)
    },

    webTable : async({page},use)=>{
    let ab = new webtable(page)
    await use(ab)
    }


})

export {expect} from '@playwright/test'