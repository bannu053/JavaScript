
// forEach
console.log("forEach Method:")
let data = [1,2,3,4,5]
data.forEach((value,index,array)=>{
    console.log(value,index,array)
    console.log(value)

})


// map => must and should u need to return
console.log("map Method:")
let a = data.map((item)=>{
    return item*2
})
console.log(a)


//filter => must return and returns only required data
console.log("filter Method:")
let b = data.filter((item)=>{
    return item%2==0
})
console.log(b)


// reduce 
console.log("reduce Method:")
let c = data.reduce((acc,item)=>{
    return acc+item
},0 // intial value 
)
console.log(c)


// find
console.log("find Method:")
let d = data.find((item)=>{
    return item>2 
})
console.log(d) // actually we need to get 3,4,5 but we will get only 3
// it returns only first match thats it 


// findIndex
console.log("findIndex Method:")
let h = data.findIndex((item)=>{
    return item>2 
})
console.log(h)


// findLast
console.log("findLast Method:")
let f = data.findLast((item)=>{
    return item>2 
})
console.log(f) // actually we need to get 3,4,5 but we will get only 5
// it returns only last match thats it 


// findLastIndex
console.log("findLastIndex Method:")
let g = data.findLastIndex((item)=>{
    return item>2 
})
console.log(g)


// Some :
console.log("some Method:")
let i = data.some((item)=>{
    return item>2 
})
console.log(i)


// every :
console.log("every Method:")
let j = data.every((item)=>{
    return item>2 
})
console.log(j)



// sort 
consol.log("sort Method:")
let info = [23,12,45,21,44]
let k = info.sort((a,b)=>a-b)
console.log(k)

// 23-12 = 11 +ve=> swap 
let m = info.sort((a,b)=>b-a)
console.log(m)

