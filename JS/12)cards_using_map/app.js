

const products = [
  {
    id:1,
    title: "Mouse",
    description: "Ergonomic wireless mouse with adjustable DPI and long battery life.",
    price: 599
  },
  {
    id:2,
    title: "Headphones",
    description: "Noise-cancelling over-ear headphones with deep bass sound.",
    price: 2499
  },
  {
    id:3,
    title: "Watch",
    description: "Fitness tracking smartwatch with heart rate monitor.",
    price: 3499
  },
  {
    id:4,
    title: "Laptop",
    description: "Water-resistant backpack with USB charging port.",
    price: 1299
  },
  {
    id:5,
    title: "Keyboard",
    description: "Mechanical keyboard with RGB lighting and anti-ghosting keys.",
    price: 2199
  },
  {
    id:6,
    title: "Powerbank",
    description: "10000mAh fast-charging power bank with dual USB output.",
    price: 899
  },
  {
    id:7,
    title: "Smartphone",
    description: "Adjustable aluminum stand for mobile phones and tablets.",
    price: 399
  },
  {
    id:8,
    title: "Desklamp",
    description: "Touch control desk lamp with brightness adjustment.",
    price: 799
  }
];



let b = document.getElementById("parent")
let c = products.map((item)=>{
  return `<div id="card">
        <img src="img${item.id}.png">        
        <h1>${item.title}</h1>
        <p>${item.description}</p>
        <mark>${item.price}</mark></div>`
})

//b.innerHTML = c
//now in between we are getting commas , so we need to use join
b.innerHTML = c.join('') 


