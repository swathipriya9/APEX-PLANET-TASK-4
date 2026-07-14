const products = [
{
name:"Laptop",
category:"Electronics",
price:55000,
image:"images/laptop.jpeg"
},
{
name:"Mobile",
category:"Electronics",
price:25000,
image:"images/mobile.jpeg"
},
{
name:"Headphones",
category:"Accessories",
price:2000,
image:"images/headphone.jpeg"
},
{
name:"Watch",
category:"Accessories",
price:3500,
image:"images/watch.jpeg"
},
{
name:"Keyboard",
category:"Accessories",
price:1200,
image:"images/keyboard.jpeg"
},
{
name:"Mouse",
category:"Accessories",
price:800,
image:"images/mouse.jpeg"
}
];

let filteredProducts = [...products];

function displayProducts(list){
const container = document.getElementById("productContainer");
container.innerHTML = "";

list.forEach(product => {

container.innerHTML += `
<div class="card">
<img src="${product.image}" alt="${product.name}">
<h3>${product.name}</h3>
<p>₹${product.price}</p>
<p>${product.category}</p>
</div>
`;

});
}

document.getElementById("categoryFilter").addEventListener("change",function(){

const category = this.value;

if(category === "all"){
filteredProducts = [...products];
}else{
filteredProducts = products.filter(product => product.category === category);
}

sortProducts();
});

document.getElementById("sortPrice").addEventListener("change",sortProducts);

function sortProducts(){

const sort = document.getElementById("sortPrice").value;

let list = [...filteredProducts];

if(sort === "low"){
list.sort((a,b)=>a.price-b.price);
}
else if(sort === "high"){
list.sort((a,b)=>b.price-a.price);
}

displayProducts(list);
}

displayProducts(products);