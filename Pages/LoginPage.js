import BaseClass from "../UtilsBase/LigGlobal.js"
import AssertionClass from "../UtilsBase/LibAssertion.js"

export default class Login extends BaseClass {
    
    constructor(page) {
        super()
        this.page=page
        this.assert=new AssertionClass(page)
        this.enterUserName="#username"
        this.enterPassword="#password"
        this.loginButton="#login"
        this.txtUserNameError="#username_span"
        this.txtPasswordError="#password_span"
    }
    async loginAdactin(userName,password){
        await this.fillValue(this.enterUserName,userName)
        await this.fillValue(this.enterPassword,password)
        await this.clickLoginButton()
    }
    async clickLoginButton(){
        await this.elementClick(this.loginButton)
    }
    async verifyUserNameError(expectedError){
        await this.assert.verifyText(this.txtUserNameError,expectedError)
    }
    async verifyPasswordError(expectPassworError){
        await this.assert.verifyText(this.txtPasswordError,expectPassworError)
    }
    async veifyLoginPageUrl(expectedLoginUrl){
        await this.assert.verifyUrl(expectedLoginUrl)
    }
    async verifyLoginPageTitle(expectedLoginTitle){
        await this.assert.verifyTitle(expectedLoginTitle)
    }
    









}