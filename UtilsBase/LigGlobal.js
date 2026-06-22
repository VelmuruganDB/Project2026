import { chromium, firefox, webkit } from "@playwright/test"
export default class BaseClass {
    constructor() {
        this.browser = null
        this.context = null
        this.page = null
    }
    async launchBrowser(browserType) {
        switch (browserType) {
            case "chrome":
                this.browser = await chromium.launch({ headless: false })
                break;
            case "firefox":
                this.browser = await firefox.launch({ headless: false })
                break;
            case "webkit":
                this.browser = await webkit.launch({ headless: false })
                break;
            default:
                throw new Error(`Invalid browser type:${browserType}`)
        }
        this.context = await this.browser.newContext()
        this.page = await this.context.newPage()
        return this.page
    }
    async loadUrl(appUrl) {
        await this.page.goto(appUrl, { waitUntil: "domcontentloaded" })
    }
    getPageUrl() {
        return this.page.url()
    }
    async getPageTitle() {
        return await this.page.title()

    }
    async naviagateBack() {
        await this.page.goBack()
    }
    async navigateForward() {
        await this.page.goForward()
    }
    async refreshPage() {
        await this.page.reload()
    }

    findLocator(selector) {
        return this.page.locator(selector)

    }
    async fillValue(selector, value) {
        await this.findLocator(selector).fill(value)
    }
    async elementClick(selector) {
        await this.findLocator(selector).click()
    }

    async getText(selector) {
        return await this.findLocator(selector).textContent()
    }
    async attribute(selector, attName) {
        return await this.findLocator(selector).getAttribute(attName)
    }
    async getInputValue(selector) {
        return await this.findLocator(selector).inputValue()

    }

    async mouseHover(selector) {
        await this.findLocator(selector).hover()
    }
    async dragAndDrop(selectorSource, selectorTarget) {
        const sourceElement = this.findLocator(sourceElement)
        const targetElement = this.findLocator(selectorTarget)
        await sourceElement.dragTo(targetElement)
    }
    async doubleClickUseMethod(selector) {
        await this.findLocator(selector).dblclick()
    }
    async doubleClickUseCount(selector) {
        await this.findLocator(selector).click({ clickCount: 2 })
    }
    async rightClick(selector) {
        await this.findLocator(selector).click({ button: "right" })
    }
    async verifyElementVisible(selector) {
        return await this.findLocator(selector).isVisible()

    }
    async verifyElementEnabled(selector) {
        return await this.findLocator(selector).isEnabled()

    }
    async verifyElemntDisabled(selector) {
        return await this.findLocator(selector).isDisabled()

    }
    async elementCheck(selector) {
        await this.findLocator(selector).check()
    }
    async verifyElementIsChecked(selector) {
        await this.findLocator(selector).isChecked()
    }
    async verifyElementIsHidden(selector) {
        await this.findLocator(selector).isHidden()
    }
    async verifyElementIsEditable(selector) {
        await this.findLocator(selector).isEditable()
    }
    findFrameLocator(selector) {
        this.page.frameLocator(selector)
    }
    switchFrameUseFrameLocator(frameSelector, selector) {
        this.frameLocator(

        )
        this.findLocator(selector)
    }
    switchFrameUseName(frameName) {
        this.page.frame({ name: frameName })
    }
    getAllFrame() {
        const listFrame = this.page.frames()
        for (const element of listFrame) {
            console.log(element.url())
        }
    }
    async getTableRow(tableLocator) {
        const tableRows = this.findLocator(tableLocator).locator("tr");
        const tableRowsCount = await tableRows.count()
        for (let i = 0; i < tableRowsCount; i++) {
            const tableRow = tableRows.nth(i)
            console.log(await tableRow.textContent())
        }

    }
    async getTableData(tableLocator) {
        const tableRows = this.findLocator(tableLocator).locator("tr")
        const tableRowsCount = await tableRows.count()
        for (let i = 0; i < tableRowsCount; i++) {
            const tableRow = tableRows.nth(i)
            const tableDatas = tableRow.locator("td")
            for (let j = 0; j < await tableDatas.count(); j++) {
                const tableData = tableDatas.nth(j)
                console.log(await tableData.textContent())
            }

        }
    } async getTableHeader(tableLocator) {
        const tableRows = this.findLocator(tableLocator).locator("tr")
        const tableRowsCount = await tableRows.count()
        for (let i = 0; i < tableRowsCount; i++) {
            const tableRow = tableRows.nth(i)
            const tableHeaders = tableRow.locator("th")
            for (let j = 0; j < await tableHeaders.count(); j++) {
                const tableHeader = tableHeaders.nth(j)
                console.log(await tableHeader.textContent())
            }

        }
    }
    async getTableFirstRow(tableLocator) {
        const tableRows = this.findLocator(tableLocator).locator("tr")
        console.log(await tableRows.first().textContent())
    }
    async getTableLastRow(tableLocator) {
        const tableRows = this.findLocator(tableLocator).locator("tr")
        console.log(await tableRows.last().textContent())
    }
    async scrollUpAndScrollDown(selector) {
        await this.findLocator(selector).scrollIntoViewIfNeeded()
    }
    async keyboardType(data) {
        await this.page.keyboard.type(data)
    }
    async keyboardPress(keyName) {
        await this.page.keyboard.press(keyName)
    }
    async screenShotPage(filePath) {
       return await this.page.screenshot({ path: filePath })
    }
    async screenShotFullPage(filePath) {
       return await this.page.screenshot({ path: filePath, fullPage: true })
    }
    async screenshotForElement(filePath) {
       return await this.findLocator().screenshot({ path: filePath })
    }
    async selectByIndex(locator, indexValue) {
        await this.findLocator(locator).selectOption({ index: indexValue })
    }

    async selectByText(locator,text) {
        await this.findLocator(locator).selectOption({label:text})
    }
    async selectByValue(locator,selectValue){
        await this.findLocator(locator).selectOption({value:selectValue})
    }

    handleSimpleAlert() {
        this.page.on('dialog', async (al) => {
            await al.accept()
        })
    }

    handlePromptAlert(data) {
        this.page.on('dialog', async (al) => {
            console.log(al.message())
            await al.accept(data)
        })
    }

    async getOptions() {
        const options = await this.page.evaluate((select) => Array.from(select.options).map(e => e.label))
        return options;
    }
    async closeBrowser(){
       if (this.browser){
        await this.browser.close()
        this.browser=null
        this.context=null
        this.page=null
       }
    }

await this.findLocator.selectOption({label})

}