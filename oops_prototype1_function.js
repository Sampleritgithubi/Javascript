//prototype is an object that is associated with every function and objectby default 
//if we want to add new properties at later satge to a funstion/class we can take help of prototype

//demo-
function student ()
{
    //create varible 
    this.name="john";
    this.gender="male";

}

//create variable which can be accessed by all the objects


//create objects
stu1=new student()
stu1.age=35;
console.log(stu1.name,stu1.gender,stu1.age);

//accessing the object2
stu2=new student()
console.log(stu2.name,stu2.gender,stu2.age);

//