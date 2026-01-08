//oops.inheritancedemo_super keyword
//super- keyword is used to inherent constructor from parent class to child class

//create a parent class

class animal
{
    //create a constructor
    //constructor takes arguments as well
    constructor(color)
    {
        this.color=color;
    }
    printcolor()
    {
        console.log(this.color);
        }



}
    class dog extends animal
    {
        constructor (color,food)
        {
            //to invoke parent constructior in child class bybusing super keyword
            super(color);
            this.food=food;
            
        }
        eating()
        {
            console.log("eating: ",this.food);
        }
        //method
        display()
        {
            this.printcolor()
            this.eating()
        }
    }
    //create an object and invoke 
    d=new dog("black","bread");
    d.display();


