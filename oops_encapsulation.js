//encapsulation 
//Encapsulation in oops is defiend as wrapping up of data under a single unit
//encapsulation is mechanism that binds together code and the data
//The ajavascript encasulation is the process of binding the data(Varaibles) with functions acting on that data

//Class=variables+methods

//create class 
class student
{
    //create and cosstructor
    constructor()
    {
        //create varibles
        let name,marks;
    }
    //noiw create and getter and setter method for each of varibles
    getName()
    {
        //use return keyword
        return this.name;
    
    }
    setName(name)
    {
        this.name=name;
    }
    //now create other methods for marks
    getMarks()
    {
        return this.marks;

    }
    setMarks(marks)
    {
        this.marks=marks;
    }

}

//create an object to call the methods
let stu=new student();

stu.setName("john");
stu.setMarks("78");

//now get/print the values
console.log(stu.getName(),stu.getMarks());
