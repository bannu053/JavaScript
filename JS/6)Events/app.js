

function a(f){
    console.log("this is onclick event")
    console.log(f)
}

let btn = document.getElementById('btn')
btn.addEventListener('click' ,()=>{
   console.log("this is onclick event using addEventListener")
})


function add(){
    console.log('this is 1st function')
}
function add(){
    console.log('this is 2nd function')
}


let btn1 = document.getElementById('btn1')
btn1.addEventListener('click' ,()=>{
   console.log("this is function1 using addEventListener")
})
btn1.addEventListener('click' ,()=>{
   console.log("this is function2 using addEventListener")
})

let btn2 = document.getElementById('btn2')
btn2.addEventListener('click' ,()=>{
   console.log("this is function1 using addEventListener")
},{once: true})