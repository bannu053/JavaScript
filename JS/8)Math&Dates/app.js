let a = Math.PI
console.log(a.toFixed(2))

let b = Math.pow(2,5)
console.log(b)

let c = Math.min(325,432)
console.log(c)

let d = Math.max(325,432)
console.log(d)
// lowest number
let e = Math.floor(2.6)
console.log(e)
// high number
let f = Math.ceil(2.6)
console.log(f)
// nearest number
let g = Math.round(2.4)
console.log(g)

 let h =Math.random()  // by default range 0 to 1
console.log(h)
console.log(h.toFixed(1)*10)

let i = Math.random()
console.log(i*10)

let j = new Date()
console.log(j)

// if we reload only the secs are going to change 
// instead of that while seeing , it should change secs then  we use TIMMING functions 
// task using interpolation (interview questions)

let k = new Date("2026,03,15") // we cant get time coz already that date has been ended or not started
console.log(k)

let l = new Date(2026,3,15,10,11,23) // you gave 3 but got april coz it takes by index 
console.log(l)
 // date() => constructor function 
let m = new Date(0) // when tym has been started , and this 0 is called milliseconds
console.log(m)

let n = new Date()
console.log(n.getFullYear())
console.log(n.getDate())
console.log(n.getMonth()) // based on index
console.log(n.getHours())
console.log(n.getMinutes())
console.log(n.getSeconds()) 
console.log(n.getTime())
console.log(n.getMilliseconds()) //copy 
    // let m = new Date(//paste) 
    // console.log(m)

// same with set methods 

let p = new Date()
console.log(p.toDateString()) // write o/p:
console.log(p.toTimeString())
console.log(p.toLocaleDateString())
console.log(p.toLocaleTimeString()) // task do with get set without this method 
console.log(p.toLocaleString())







