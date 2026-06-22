import BaseClass from "../UtilsBase/LigGlobal"

export default class SearchHotel extends BaseClass {
    constructor(page) {
        super()
        this.page=page
        this.ddLocation="#location"
        this.ddHotels="#hotels"
        this.ddRoomType="#room_type"
        this.ddRoomNos="#room_nos"
        this.ddAdultRoom="#adult_room"
        this.searChButton="#Submit"
    }
    async searchHotelUsingMandatoryFileds(location,hotel,roomType,noOfRooms,adultRoom){
        await this.selectByText(this.ddLocation,location)
        await this.selectByText(this.ddHotels,hotel)
        await this.selectByText(this.ddRoomType,roomType)
        await this.selectByText(this.ddRoomNos,noOfRooms)
        await this.selectByText(this.ddAdultRoom,adultRoom)
        await this.clickSearchButton()

    }
    async clickSearchButton(){
        await this.elementClick(this.searChButton)
    }
    async selectMy(){
        
    
    }
}