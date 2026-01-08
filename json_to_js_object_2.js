data='{"name":"mkyong","age":30,"address":{"streetaddress":"88 8nd street","city":"new york"},"phonenumber":[{"type":"home","number":"111 111-1111"},{"type":"fax","number":"222 222-2222"}]}';

//first convert json to javascript object
let obj=JSON.parse(data)


//extract name form the json 
console.log(obj["name"]);
//other way of extracting
console.log(obj.name);

//accessing street address
console.log(obj.address.streetaddress);

//other way of accessing 
console.log(obj["address"].streetaddress);

//accessing phone number there are two numbers accessing it by indexing
console.log(obj.phonenumber[1].number);

//accesing number and type 
console.log(obj.phonenumber[1].type+" "+obj.phonenumber[1].number);


