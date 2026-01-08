//oops-inheritance
//ihertiance of methods and variables from parent class to child class
//there are different types of inheritance 
//single heritance,multi level inheritance,heiraichay inheritance 
//We need to use "this" keyword for retrieve via object  from class
 
class A
{
    //create variable and method
    a=100;
    display()
    {
        console.log(this.a);
    }
}
//create a child claas 
class B extends A
{
    //ceate a method
    b=200;
    show()
    {
        console.log(this.b);
    }
}
//create an object to retrive and print the data
bobj=new B();
//call the method
bobj.display();
bobj.show();
