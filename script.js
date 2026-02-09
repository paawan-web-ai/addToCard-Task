// show real products

var products = [
    {
        name:"Nike Shoe",
        headline:"Comfort",
        price:"15000",
        image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        name:"Water Bottle",
        headline:"Adject during Temp",
        price:"2000",
        image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        name:"Boat",
        headline:"Clear Sound",
        price:"3500",
        image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2R1Y3R8ZW58MHx8MHx8fDA%3D"
    },
]
var popular = [
        {
        name:"Nike Shoe",
        headline:"Comfort",
        price:"15000",
        image:"https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGJhZ3xlbnwwfHwwfHx8MA%3D%3D"
    },
    {
        name:"Water Bottle",
        headline:"Adject during Temp",
        price:"2000",
        image:"https://images.unsplash.com/photo-1614179689702-355944cd0918?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmFnfGVufDB8fDB8fHww"
    },
    {
        name:"Boat",
        headline:"Clear Sound",
        price:"3500",
        image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFnfGVufDB8fDB8fHww"
    },
]


function addProducts(){
let clutter = ''
products.forEach((val,index)=>{
  clutter += ` <div class="product w-fit rounded-xl p-2 bg-white">

    <div class="image w-45 h-40 bg-zinc-200 rounded-xl overflow-hidden">
        <img src="${val.image}" 
             alt="" 
             class="w-full h-full object-cover">
    </div>

    <div class="data w-full px-2 py-5">
        <h1 class="font-semibold text-xl leading-none tracking-tight">
            ${val.name}
        </h1>

        <div class="flex justify-between w-full items-center mt-2">
            <div class="w-1/2">
                <h3 class="font-semibold opacity-20">${val.headline}</h3>
                <h4 class="font-semibold mt-2">${val.price}</h4>
            </div>

            <button data-index=${index} data- class="add w-10 h-10 rounded-full shader text-yellow-400">
                <i data-index=${index} class="add ri-add-line"></i>
            </button>
        </div>
    </div>

</div>
`

    let product = document.querySelector(".products")
    product.innerHTML = clutter
})
}

function addPopularProducts(){
    let elem = ''
    popular.forEach(val=>{
        elem += `<div class="popular bg-white p-2 rounded-2xl flex items-start gap-3 w-[60%] flex-shrink-0">
                    <div class="w-20 h-20 bg-red-500 flex-shrink-0 rounded-2xl border-4 border-white overflow-hidden">
                        <img class="w-full h-full object-cover"
                            src=${val.image}
                            alt=""> </div>
                    <div class="data py-2 w-full">
                        <h1 class="leading-none font-semibold">${val.name}</h1>
                        <h4 class="leading-none mt-2 text-sm font-semibold opacity-20">${val.headline}</h4>
                        <h4 class="mt-3 font-semibold text-zinc-500">${val.price}</h4>
                    </div>
                </div>`
    })
    let popularproduct = document.querySelector(".populars")
    popularproduct.innerHTML = elem
}

addProducts()
addPopularProducts()


// ------------------------cartAdd--------------------------------

var cart = []

function addTOCart(){
    let product =document.querySelector(".products")
    product.addEventListener("click",function(details){
      if(details.target.classList.contains("add")){
        let index = details.target.dataset.index
         cart.push(products[index])
      }
    })
    
}

function showCart(){
   let carticon = document.querySelector(".carticon");
   let cartexpnd = document.querySelector(".cartexpnd");

   carticon.addEventListener("click",()=>{
      cartexpnd.classList.toggle("hidden");

      var clutter = '';

      cart.forEach((val)=>{
        clutter += `
        <div class="flex gap-2 bg-white p-2 rounded-lg">
            <div class="w-10 h-10 flex-shrink-0 rounded-lg bg-red-500 overflow-hidden">
                <img src="${val.image}" class="w-full h-full object-cover">
            </div>
            <div>
                <h3 class="font-semibold">${val.name}</h3>
                <h5 class="text-sm font-semibold opacity-80">${val.price}</h5>
            </div>
        </div>`;
      });

      cartexpnd.innerHTML = clutter;
   });
}

showCart()

addTOCart()