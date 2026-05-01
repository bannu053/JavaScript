
// Function Expression 
let data = function(){ 
        console.log("function Expression"); 
    } 
console.log(data)    
data()


// function with parameters
function info(a=8,b=1){
    console.log(a,b)         // another one is taken as undefined
}
info()
info(3)
info(3,4,5)


// Method Objects: 
let student={
    name: "abc",
    age: "23",
    data:function(){
        // console.log(`hi, my name is ${this.name}`)
        return `hi, my name is ${this.name}`
       // in interpolation `` only allowed 

    }    // this is used to access the current object properties
}

console.log(student)
console.log(student.data)
console.log(student.data())
// if a function call is in console then it will give undefined with the output
// but if we write return we wont get undefined


// Arrow Function 
let a = ()=>{

}
// arrow function with single parameter
let b = a =>{  // ()optional in single parameter
    console.log(a)
}
b("single parameter")

// arrow function with multiple parameter
let c = (a,b) =>{
    console.log(a,b)
}
c("single parameter" , "multiple parameter")


(function(){ 
    console.log("IIFE Function")
})();  // getting error because u combined with all other codes

// same with arrow function

(()=>{           // we will get error
    console.log("IIFE Function")
})();


// Example for call back and higher order function

function one(data){
   console.log("hi")
   console.log(data)
   console.log(data())
   data()
   console.log("welcome")
}

function two(){
  console.log("students")
}

one(two)

