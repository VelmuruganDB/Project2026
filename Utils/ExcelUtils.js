import XLSX from "xlsx";
export default function readExcelData(sheetName){
 let path="TestData/AdactinHotelTestPage.xlsx"
 let workbook=XLSX.readFile(path)
 let sheet=workbook.Sheets[sheetName]
 let jsonData=XLSX.utils.sheet_to_json(sheet)
 return jsonData
}