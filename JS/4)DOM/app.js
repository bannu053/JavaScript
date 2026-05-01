

console.log(document)

console.log(window)

document.body.style.backgroundColor="white"



let b = document.getElementsByTagName('ul')
console.log(b)
// see here we are getting ul tags with index
// b.style.backgroundColor="red"            
// error 
// so when u are dealing with tag u must use index for sure
b[1].style.backgroundColor="red"



let c = document.getElementsByClassName('fruits')
console.log(c) // we will get html collection
// so here also we need to use index
c[0].style.backgroundColor="yellow"



let d = document.getElementById('v2')
console.log(d) // no index comming so no need of index
d.style.backgroundColor="green"
d.style.color="white"



let f = document.querySelector('.egg') 
console.log(f)
// so query selector only takes first match
f.style.backgroundColor="black"
f.style.color="white"


let h = document.querySelector('#e4') 
h.style.backgroundColor="brown"
h.style.color="white"



let m = document.querySelectorAll('p')
console.log(m) // we will get nodelist
m[0].style.backgroundColor="yellow"


//DOM manipulation methods:
console.log("DOM manipulation methods:")

let n = document.getElementById('health')
let hh5 = document.createElement('li')
console.log(hh5)
// create id , id means attribute 
hh5.setAttribute("id" ,"h5")
console.log(hh5)
// add content 
hh5.innerHTML = "sapota"
console.log(hh5)
// now we need to append 
n.appendChild(hh5)
// in appendChild we can pass only one child but in append we can append multiple childs


console.log("Replace Method")
n.replaceChild(h5,h3) //(newValue,oldValue)


console.log("Remove")
n.removeChild(h1)



console.log("Insert Befor method:")
let p = document.getElementById('vegtables')
let tt5 = document.createElement('li')
tt5.setAttribute("id" ,"t5")
tt5.innerHTML = "sapota"
p.appendChild(tt5)
p.insertBefore(t5,t2)


// p.prepend(t5) to add at first
p.removeChild(t2)



// document.body.innerHTML = "<h1>inner html</h1>"
// //               vs
// document.body.innerText = "<h1>inner text</h1>"
// document.body.textContent = "<h1>text content</h1>"

// innerText vs textContent
// in textContent we can see hidden data also




console.log("dynamic Styling:")

let z = document.getElementById("sample1")
z.className = "one"

let y = document.getElementById("sample2")
y.classList.add('one','two')
y.classList.remove('one')
console.log(y.classList.contains('one'))
console.log(y.classList.contains('two'))



