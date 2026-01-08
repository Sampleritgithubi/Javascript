//Strings and numbers demo

//anything under double quote is call a string

//String
//lets define a variable and assign a value to it
let s="welcome";
//let s=new String();

console.log(s.charAt(2));


//concat()
console.log(s.concat("to javascript programing"));

//3 string concatination
console.log(s.concat("to javascript").concat("programming"));

//replace()
s="welcome to javascript";

//replace javascript by java
console.log(s.replace("javascript","java"));


//substring()
s="welcome";

s.substring(0,3)

//print starting 3 words
console.log(s.substring(0,3));

//print last 4 words
console.log(s.substring(3,7));

//two lower case and upper case
s="WELcome"

console.log(s.toLowerCase());

console.log(s.toUpperCase());

//split()- split the string into parts
s="welcome to javascript";
let arr=s.split(' ');

console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);

//trim()- trim the spaces
s="  welcome   ";

console.log(s);
console.log(s.trim());




















