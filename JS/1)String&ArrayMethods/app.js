
let data = ["ramani","nikki","srija","keerthi","sathvika"]

console.log(data.length)
console.log(data.indexOf('ramani'))
console.log(data.indexOf('spandana')) //returns -1
console.log(data.push('friend')) // returns length (adds at last)
console.log(data.unshift('hi')) // returns length (adds at frist)
console.log(data.pop()) // returns removed element 
console.log(data.shift()) // returns removed element
console.log(data.sort())
console.log(data.reverse()) 
console.log(data.includes('ramani')) // returns boolean


let info = ['spandana','shreya']
console.log(data.concat(info)) // returns new array


let id = [101,109,108]
console.log(id.split)
console.log(info.join()) // spandana,shreya [no array format]


console.log(data.slice(1,3)) // end-1 it will take
console.log("splice example:")
console.log(data.splice(1,0,"js")) // returns what are deleted
console.log(data)
console.log(data.splice(1,2,"js")) 
console.log(data)


let msg = "javascript is so COOL"
console.log(msg.length) // counts the white spaces also
console.log(msg.indexOf('s')) 
console.log(msg.lastIndexOf('s')) // returns last occurance of s
console.log(msg.startsWith('j')) // returns boolean
console.log(msg.startsWith('J')) // case sensitive
console.log(msg.endsWith('j')) // returns boolean
console.log(msg.toLowerCase('j')) 
console.log(msg.toUpperCase('j')) // returns String

msg ="    javascript is so COOL    "
console.log(msg.trim())
console.log(msg.replace('so' , 'not'))
console.log(msg.repeat(3))
console.log(msg.slice(4,10))
console.log(msg.charAt(1))



















