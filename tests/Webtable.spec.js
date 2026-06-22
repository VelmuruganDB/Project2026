import test from "@playwright/test";
import BaseClass from "../UtilsBase/LigGlobal";
test('TestForWebTable', async() => {
  let b=new BaseClass()
  await b.launchBrowser("chrome")
  await b.loadUrl("https://www.w3schools.com/html/html_tables.asp")
  console.log(await b.getPageTitle())
  console.log(b.getPageUrl())
  // console.log(await b.getTableRow("#customers"))
  console.log(await b.getTableData("#customers"))
  console.log(await b.getTableHeader("#customers"))  
})
