//constructor is similar to method/functions
// it is used for intializing the data
//constructor can also take the argument
class student
{
//use keyword constructor
constructor(sid,sname,grade)
{
    this.sid=sid;
    this.sname=sname;
    this.grade=grade;
}
display()
{
    console.log(this.sid,this.sname,this.grade);
}
}
let stu=new student(101,"heyman","B");
stu.display();

//we can create multiple objects and under constructor and call them separately
let stu1=new student(102,"man","C");
stu1.display();

let stu2=new student(100,"hen","D");
stu2.display();