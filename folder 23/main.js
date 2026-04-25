let container =document.getElementById("products")
let input =document.getElementById("search")
let allproducts=[];
let cart =JSON.parse(localStorage.getItem("cart"))||[];


fetch("https://dummyjson.com/products")

.then(function(response){
    return response.json()
})
.then(function(data){
    allproducts =data.products
    displayproducts(allproducts)

})
    function displayproducts(products){
  container.innerHTML="";
  
  
    products.forEach(function(product){
        container.innerHTML+=`
        <div>
        <h2>${product.title}</h2>
        <p>${product.price}$</p>
        <img src="${product.thumbnail}" width="100px">
         <button onclick="addtocart(${product.id})">Add to cart</button>
    </div> 
        `
    })

    }

function addtocart(id){
    let product =allproducts.find(function(p){
     return p.id===id;
 })
        if (!product){
            console.log("product not found",id);
            alert("product not loaded yet")
            
        } 
    cart.push(product)
    localStorage.setItem("cart",JSON.stringify(cart))
    alert("add to cart")
    }
function showcart(){
    container.innerHTML=""; 
    if(cart.length===0){
        container.innerHTML="<h2>cart is empty</h2>"
        
   
    }
    let total =0;
    cart.forEach(function(product,index){
        if (!product) return;
    total+= product .price
    container.innerHTML+= `
     <h2>${product.title}</h2>
        <p>${product.price}$</p>
        <img src="${product.thumbnail}" width="100px">
           <button onclick="removecart(${index})" id="btn2">remove product</button>
    
    `   
        
    })
    container.innerHTML+=`
      <h2>total:${total}$</h2>
    <button onclick="displayproducts(allproducts)" id="btn1">back to shop</button>
    
    `
}
 function removecart(index){
    cart.splice(index,1)
    localStorage.setItem("cart",JSON.stringify("cart"))
    showcart()
 }

















    input.addEventListener("input",function(){
        let value =input.value .toLowerCase()
        let filters =allproducts.filter(function(product){
            return product.title.toLowerCase().includes(value)
        })
        displayproducts(filters)
    })
  

