//numbers_and_string2.js
//numbers

// A number can be integer or a decimal value
// it can be declared in 2 ways
let a=100;

//or
//let x=new Number(100);

let x=102;  //integer

let y=102.33; //decimal

let z=10e2;  //exponential

console.log(x,y,z);



//methods for numbers
//isInteger()

a=10;
b=1.8;
c="x";

//to check types of number
//o/p will be true or fALSE

console.log(Number.isInteger(a));

console.log(Number.isInteger(b));

console.log(Number.isInteger(c));


//parseint()- it converts string to number
//now the number under double quote will be string

s="12345";

console.log(typeof(s));

//now convert the string to numbers
console.log(typeof(Number.parseInt(s)));

s="120.001"
//now convert the string to decimal
console.log(typeof(s));

//convert string to decimal
console.log(typeof(Number.parseFloat(s)));

//tostring()- convert no to string/decimal to string

let n=1234;

console.log(typeof(n));

console.log(typeof(Number.toString(n)));








