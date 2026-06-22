import BaseClass from "../UtilsBase/LigGlobal"

export default class BookHotel  extends BaseClass{

    constructor(page) {
        super()
        this.page=page
        this.txtFirstName="#first_name"
        this.txtLastName="#last_name"
        this.txtAddress="#address"
        this.txtccNum="#cc_num"
        this.ddCCType="#cc_type"
        this.ddCCExpMonth="#cc_exp_month"
        this.ddCCExpYear="#cc_exp_year"
        this.txtCCCVV="#cc_cvv"
        this.btnBookNow="#book_now"
    }
    async bookHotelWithMandatoryFileds(firstName,lastName,address,ccNum,ccType,ccExpMonth,ccExpYear,ccCVV,){
        await this.fillValue(this.txtFirstName,firstName)
        await this.fillValue(this.txtLastName,lastName)
        await this.fillValue(this.txtAddress,address)
        await this.fillValue(this.txtccNum,ccNum)
        await this.selectByText(this.ddCCType,ccType)
        await this.selectByText(this.ddCCExpMonth,ccExpMonth)
        await this.selectByText(this.ddCCExpYear,ccExpYear)
        await this.fillValue(this.txtCCCVV,ccCVV)
        await this.clickBookNowButton()
    }
    async clickBookNowButton(){
        await this.elementClick(this.btnBookNow)
    }




}