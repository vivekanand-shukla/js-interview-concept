function outerFunction(){
    let outerveriable = "Red";
    function inneFunction(){
       console.log(outerveriable)
    }
    return inneFunction
}
 let a =outerFunction()
 a()

function counter(){
    let count =0;
    function innerCountFunction(){
        count++;
        console.log(count)
    }
    return innerCountFunction;
}
let myCounter = counter()
// console.log(myCounter())
myCounter()
myCounter()
myCounter()