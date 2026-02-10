
// // implicit binding
let ask1 ={
  teacher:"Ajay" ,
  who:function (){
    console.log(this.teacher)
  }
}
ask1.who()
// // explicit binding
// //1.call
function cleriafy(){
  console.log("clearifyied with " , this.mentor)
}
let teacher0={
  mentor:"Akansha"
}
let teacher1={
  mentor:"Akansha"
}
cleriafy.call(teacher1)
//  cleriafy(teacher)
let teacher2 = {
  mentor:"vivek"
}
cleriafy.call(teacher2)
// -----------------------
// bind method
let name1 ={
  firstName:"Tanay",
  lastName:"Pratap"
}
let printfullName = function(age){
  console.log(this.firstName , this.lastName ,age)
}
let prinstName = printfullName.bind(name1 ,27)

prinstName()
let name2 ={
  firstName:"Tanay",
  lastName:"Pratap"
}
let printfullName1 = function(age , favcolor ,pn){
  console.log(this.firstName , this.lastName ,age , favcolor ,pn)
}
printfullName1.apply(name2 ,[27 ,"red", "479345343" ])

let ask = {
  teacher :"Ajay",
  who:function (){
    console.log(this.teacher);

  }
}
// console.log(ask.who())
// ask.who()

// // implicit binding
// let dear ={
//   hi: "haha",

//   who:function(){
//  console.log(this.hi)
//   }
// }
// dear.who()

//explict binding

// call

// function clearify(){
//   console.log("clearify with " , this.mentor)
// }

// let teacher={
//   mentor:"Akansha"
// }
// clearify.call(teacher)

// function clearify(){
//   console.log("clearify with " , this.mentor)
// }

// let teacher1={
//   mentor:"Akansha"
// }
// let teacher2={
//   mentor:"tanay"
// }
// clearify.call(teacher1)
// clearify.call(teacher2)
// //bind
// let name = {
//   firnstName:"vivek",
//   lastName:"shukla",
// }
// let printFullName= function( age ){
//   console.log(this.firnstName , this.lastName , age)
// }

// let printName =printFullName.bind(name ,27)

// printName();
//apply
// let name = {
//   firnstName:"vivek",
//   lastName:"shukla",
// }
// let printFullName= function( age ,ciolor){
//   console.log(this.firnstName , this.lastName , age ,ciolor)
// }

// printFullName.apply(name ,[27 ,"blue"])


