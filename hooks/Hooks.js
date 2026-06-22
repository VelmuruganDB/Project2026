import  {After,Before} from "@cucumber/cucumber"
import BaseClass from "../UtilsBase/LigGlobal.js"
import test from "@playwright/test"

Before(async function () {
    console.log("Before...")
    this.base=new BaseClass()
    this.page=await this.base.launchBrowser("chrome")
    await this.base.loadUrl("https://adactinhotelapp.com/index.php")
})
After(async function (scenario) {
    console.log("After....")
    const screenshot = await this.base.screenShotPage(`./reports/${scenario.pickle.name}.png`)
    await this.attach(screenshot,"image/png")
    await this.base.closeBrowser()
})