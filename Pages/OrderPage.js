import BaseClass from "../UtilsBase/LigGlobal"

export default class OrderHotel extends BaseClass {
    constructor(page) {
        super()
        this.page=page
        this.orderId="#order_no"
        this.btnBookedList="#my_itinerary"
        
    }
    // async getOrderId(){
       
    // }
    // async clickBookItineraryButton(){
    //     await this.elementClick(this.btnBookedList)
    // }
     async gotoMaintainPage(attValue){
        return await this.attribute(this.orderId,attValue)
        // await this.clickBookItineraryButton()
    }
}