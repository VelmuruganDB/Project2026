import BaseClass from "../UtilsBase/LigGlobal"

export default class SelectHotel extends BaseClass{
    constructor(page){
        super()
        this.page=page
        this.checkBoxHotel1="#radiobutton_0"
        this.btnContinue="//input[@value='Continue']"
    }
    async selectHotel1(){
       await  this.elementCheck(this.checkBoxHotel1)
       await this.clickContinueButton()
    }
    async clickContinueButton(){
        await this.elementClick(this.btnContinue)
    }


    }