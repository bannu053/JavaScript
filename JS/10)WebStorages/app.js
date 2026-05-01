
//  LOCAL STORAGE:

// setItem(key: string, value: string)
localStorage.setItem('name', 'abc')
sessionStorage.setItem('name','abc')

// even though we close tab ,localStorage wont get clear
localStorage.setItem('name', 'Js') // update
localStorage.setItem('age', '23')
localStorage.setItem('marks', '63')


let a = localStorage.getItem('name')
console.log(a)

localStorage.removeItem('age')
localStorage.clear()


// now localStorage dealing with array

let days = ["sunday","monday","tuesday","wednesday"]

localStorage.setItem('weekdays',days)

let b = localStorage.getItem('weekdays')
console.log(b[0]) // o/p: s => coz it is stored like a raw data

// so we need to convert into array using json methods

localStorage.setItem('weekdays',JSON.stringify(days) )
let c = JSON.parse(localStorage.getItem('weekdays'))
console.log(c[0])


// now localStorage dealing with object

let student ={
    name: "ramani",
    age: 22
}
localStorage.setItem('details',student)
let d = localStorage.getItem('details')


localStorage.setItem('details',JSON.stringify(student))
let f = JSON.parse(localStorage.getItem('details'))
console.log(f.name)

