//We can pass the value as argument //As it was hard coded in last program
class student
{
    setDetails(sid,sname,grade)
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
let stu=new student();
stu.setDetails(101,"john","A");
stu.display();