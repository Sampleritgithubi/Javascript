//demo 2 for inheritance method overridingoverriding
//here heirachy inheritance is used single parent class and multiple childs
//taking example as bank
//here parent method values are re-written and updated

//create  a parent class
class bank
{
    roi()
{
    return 0;
}
}
//create a child class
class AXIS extends bank
{
 roi()
 {
    return 10.5;
 }   
}
//create second child class
class SBI extends bank
{
    roi()
    {
        return 12.5;
    }
}




//call axis
axis=new AXIS();
console.log(axis.roi());

//create an object and call the methods/class
//call sbi and axis
sbi=new SBI();
console.log(sbi.roi());