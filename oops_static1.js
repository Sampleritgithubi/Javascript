//oops-static keyword
//every object will occupy a memory in computer
//At one point if user wants to update the value of an variable if he updates at one point it should repflect for all the variables with same name a=10
//create a class and create static and non static variables and methods

class test
{
    //create two variblkes
    static a=10; //static varible
    b=20;  //non static varible


    //create two methods static and non static

    static m1()
    {
        console.log("This is static method");
    }
    m2()
    {
        console.log("this is non static method")
    }
}

//We can directly acces static method using class name but we can acces non satic method using class name.
//We can acces non static methos by creating method
console.log(test.a);
console.log(test.b);


//We can acces non static methos by creating method
//and new object is create it should have new keyword
let t= new test()
console.log(t.b);
t.m2();

// If we want to alter the static method we can do at top while calling the sattic method
console.log(test.a);
test.a=1000;
console.log(test.a);
