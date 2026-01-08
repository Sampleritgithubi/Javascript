//oops_prototype- adding  anew function to the class
class Employee
{
    constructor(eid,ename)
    {
        this.eid=eid;
        this.ename=ename;
    }
}
Employee.prototype.sal=50000;
Employee.prototype.display=function()
{
    console.log(this.eid,this.ename,this.sal);
}
emp1obj=new Employee(101,"david");
emp1obj.display();

//create obj2
emp2obj=new Employee(100,"john")
emp2obj.display();
