//oops concept
//class is a logical entry which contains variables and methods
//object is physical entity and an intstance of class
//method contains statements and somtimes method can accept arguments
//class contains constructor
//constructor will be called when you create object for the class

//Demo- create method in in class and an object of the class
//below is the class
class student
{
    setDetails()
    {
    //create a mnethod
    this.sid=101;
    this.sname="john";
    this.grade="A";
}
//metjod 2 to display
display()
{
    console.log(this.sid,this.sname,this.grade);
}
}

//create a object and call the method
let stu=new student();
stu.setDetails();
stu.display();
