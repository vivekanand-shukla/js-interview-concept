//crating a promise
let orderedFood = new Promise((resolve ,reject)=>{
    let foodDelevered = false;
    if(foodDelevered){
        resolve("food arrival successful")
    }else{
        reject("food was not delevered")
    }
})
console.log(orderedFood)
// hadle a  promise 
orderedFood.then((res)=>{
    console.log(res)
}).catch((error)=>{
    console.log("hii",error)
})

//





