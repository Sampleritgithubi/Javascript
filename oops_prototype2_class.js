//oops_prototype2
//For class using prottype
class Employee
{
    constructor(eid,ename)
    {
        this.eid=eid;
        this.ename=ename;
    }
}
//adding new variable to class
Employee.prototype.sal=50000;
empl1obj=new Employee(101,"david")
console.log(empl1obj.eid,empl1obj.ename,empl1obj.sal)


//create one more obj
empl2obj=new Employee(70,"john")
console.log(empl2obj.eid,empl2obj.ename,empl2obj.sal)