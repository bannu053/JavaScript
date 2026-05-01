setTimeout(() => {
  console.log("this is SetTimeout Function ");
}, 5000);


// here arrow fuctions are called as time handlers


let i = 1;
let j = setInterval(() => {
  console.log(i);
  i++;
  if (i > 5) {
    clearInterval(j);
  }
}, 1000);

// another way

let data = function () {
  console.log("this is SetTimeout Function with another way ");
};
let time = setTimeout(data, 5000);
clearTimeOut(time); // stoping execution


