import {Given,When,Then} from "@cucumber/cucumber"
import test, { chromium } from "@playwright/test"
import BaseClass from "../UtilsBase/LigGlobal.js"
import Login from "../Pages/LoginPage.js"
import AssertionClass from "../UtilsBase/LibAssertion.js"
 let  loginPage


       
         Given('User is on login page',async function() {
            console.log("start")
            // console.log("User In Login Page")
            // base = new BaseClass()
            // page=await base.launchBrowser("chrome")
            // await base.loadUrl("https://adactinhotelapp.com/index.php")
         });
         When('User enters {string} and {string} and click on login button', async function (username, password) {
              loginPage=new Login(this.page)
             await loginPage.loginAdactin(username,password)  
         
         });
       
         Then('User verify search hotel page is displayed',async function() {
              const searchPageURL=this.base.getPageUrl()
              console.log(searchPageURL)
            let  assert=new AssertionClass(this.page)
              await assert.verifyUrl(searchPageURL)

          });
       
       
         When('User enters password and click on login button', async function () {
            loginPage=new Login(this.page)
            await loginPage.loginAdactin("","8X9KZS")
         });
          Then('User verify username error message {string} is displayed', async function (expectedMsg) {
            console.log(expectedMsg)
            await loginPage.verifyUserNameError(expectedMsg)
         });

       
         When('User enters username and click on login button',async function () {
            loginPage=new Login(this.page)
            await loginPage.loginAdactin("Velmurugan0","")
         });
         

         Then('User verify password error message {string} is displayed', async function (passwordMsg) {
           console.log(passwordMsg)
           await loginPage.verifyPasswordError(expectedMsg)
           
         });
  

         When('User click the login button', async function () {
              loginPage=new Login(this.page)
              await loginPage.clickLoginButton()
         });
       
  
       
        