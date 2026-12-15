
import * as XLSX from 'xlsx';
const workbook = XLSX.readFile('C:\\Users\\i-vennela.alavala\\OneDrive - Feuji Software Solutions Pvt Ltd\\Tests.xlsx');
// Display all worksheet names
// console.log(workbook.SheetNames);
const sheet = workbook.Sheets["Sheet1"];
console.log(sheet);

// convert the data into json format  
const data:any[] = XLSX.utils.sheet_to_json(sheet);
console.log(data);
console.log("***************************************************");


//Again from json format converting to excel realated format 
let rowNumber = 2;
const empid = data[rowNumber].empid;
const empname = data[rowNumber].empname;
const salary = data[rowNumber].salary;
console.log(empid + "||" + empname + "||" + salary);

// Write dataa to cell 
XLSX.utils.sheet_add_aoa(sheet,[["sureshIt"]],{origin : "F5"});
// if we observe the excel then sureshit will be there in folder
// To save the data
XLSX.writeFile(workbook, 'C:\\Users\\i-vennela.alavala\\OneDrive - Feuji Software Solutions Pvt Ltd\\Tests.xlsx');
console.log("Data written to cell F5 sucessfully");



