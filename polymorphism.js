//polymorphism
//poly-many
//morph-forms
//polymorphism-many forms

//polymorphism is the ability to crate a variable,function or an object rhat has more than one form

class shape
{
    draw()
{
    return"i am generic shape";
}
}

class square extends shape{
draw()
{
    return"iam sqaure";
}
}
class circle extends shape {
    draw()
    {
        return"i am circle"
    }
}

//object-1
let s=new shape();
console.log(s.draw());

//object2
s=new square();
console.log(s.draw());

//bject 3
s=new circle();
console.log(s.draw());

