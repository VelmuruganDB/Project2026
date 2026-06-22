import test from "@playwright/test"
import BaseClass from "../UtilsBase/LigGlobal.js"
import Login from "../Pages/LoginPage.js"
import SearchHotel from "../Pages/SearchHotelPage.js"
import SelectHotel from "../Pages/SelectHotelPage.js"
import BookHotel from "../Pages/BookHotelPage.js"
import readExcelData from "../Utils/ExcelUtils.js"
import OrderHotel from "../Pages/OrderPage.js"

test('TestAdactinUsingBase', async () => {

    const base = new BaseClass()

    const page = await base.launchBrowser("chrome")

    await base.loadUrl("https://adactinhotelapp.com/index.php")

    console.log(await base.getPageUrl())
    
    console.log(await base.getPageTitle())

    const logInPage = new Login(page)
    const logInData=readExcelData("login")

    await logInPage.enterValidUserNameAndPassWord(logInData[0].Username,logInData[0].Password)

    const searchPage=new SearchHotel(page)
    const searchHotelData=readExcelData("search_hotel")

    await searchPage.searchHotelUsingMandatoryFileds(searchHotelData[0].Location,searchHotelData[0].Hotels,
        searchHotelData[0].RoomType,searchHotelData[0].NumberOfRooms,searchHotelData[0].AdultsPerRoom)

    const selectPage=new SelectHotel(page)
    await selectPage.selectHotel1()

    const bookHotelPage=new BookHotel(page)
    const bookHotelData=readExcelData("book_hotel")
    console.log(bookHotelData)
    await bookHotelPage.bookHotelWithMandatoryFileds(bookHotelData[0].FirstName,bookHotelData[0].LastName,
        bookHotelData[0].Address,bookHotelData[0].CCNumber,
        bookHotelData[0].CCType,bookHotelData[0].ExpireMonth,bookHotelData[0].ExpireYear,bookHotelData[0].CCCVV)


    const orderPage=new OrderHotel(page)
    const adctinOrderId=await orderPage.gotoMaintainPage("value")
    console.log(adctinOrderId)



    // await base.selectByIndex("#location", 8)
    // await base.selectByIndex("#hotels", 4)

    // await base.selectByValue("#room_type", "Super Deluxe")
    // await base.selectByValue("#room_nos", "10")

    // console.log(await base.verifyElementVisible("#datepick_in"))

    // const currentdate = await base.attribute("#datepick_in", "value")

    // let sameDate = "22/05/2026"

    // if (currentdate === sameDate) {
    //     await base.keyboardPress("Tab")
    // }

    // await base.keyboardPress("Control+A")
    // await base.keyboardPress("Backspace")

    // await base.keyboardType("24/05/2026")

    // await base.selectByText("#adult_room", "2 - Two")
    // await base.selectByValue("#child_room", "3")

    // await base.elementClick("#Submit")

    // await base.elementCheck("#radiobutton_0")

    // await base.elementClick("#continue")

    // await base.fillValue("#first_name", "Gopinathan")
    // await base.fillValue("#last_name", "V")

    // await base.fillValue("#address", "Thanjavur,Tamilnadu")

    // await base.fillValue("#cc_num", "1234567890000000")

    // await base.selectByText("#cc_type", "VISA")
    // await base.selectByText("#cc_exp_month", "May")
    // await base.selectByText("#cc_exp_year", "2030")

    // await base.fillValue("#cc_cvv", "2377")
    // const assertLib = new AssertionClass(base.page)
    // await assertLib.verifyUrl("https://adactinhotelapp.com/index.php")

    // await assertLib.verifyTitle("Adactin.com - Hotel Reservation System")

    // await assertLib.verifyVisible("#username")

})