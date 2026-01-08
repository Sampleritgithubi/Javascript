// convert a json text into java script objecy
//using a json default object which is present in javascript
//demo-1
let text='{ "employees" : ['+
'{"firstName":"john","lastName":"doc"},'+
'{"firstName":"anna","lastName":"smith"},'+
'{"firstName":"peter","lastName":"jones"}]}';


//now create a javascript object 
let obj=JSON.parse(text)

console.log(obj.employees[1].firstName);

//print in first and last name in single line
console.log(obj.employees[1].firstName+" "+obj.employees[1].lastName);

