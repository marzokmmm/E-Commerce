var cart = document.getElementById("cart");
var nav_links = document.getElementById("nav_links");

function show_hide_cart(){
    cart.classList.toggle("active");
}
function show_nav_links(){
    nav_links.classList.toggle("active")
}




fetch('products.json')
.then(response => response.json())
.then(data => {
    const btn_add_cart = document.querySelectorAll(".btn_add_cart");
    btn_add_cart.forEach( button =>
        button.addEventListener("click" , (event) =>{
            const product_id = event.target.getAttribute('data_id');
            const selected_product = data.find( product => product.id == product_id)            

            const item_selected = document.querySelectorAll(`.btn_add_cart[data_id="${product_id}"]`)

            item_selected.forEach( btn =>{
                btn.classList.add("active");
                btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i>item added`

            })
            add_item_to_localstorage(selected_product);
        })
    )
})




function add_item_to_localstorage(product){
    if(product.img !="undefined"){
        let cart = JSON.parse(localStorage.getItem('cart')) || [] ;
        cart.push({... product , quantity: 1})
        localStorage.setItem('cart' , JSON.stringify(cart))
        update_cart()
        console.log(cart)
    }
}




function update_cart(){
    const add_item_to_cart = document.querySelectorAll(".items_cart")
    const cart_items = JSON.parse(localStorage.getItem('cart')) || []

    add_item_to_cart.forEach( btn =>{
        btn.innerHTML ="";
    })

    cart_items.forEach((item , index) =>{
        add_item_to_cart.forEach( btn =>{

        btn.innerHTML +=`
            <div class="item">
                <img src="${item.img}" alt="">

                <div class="content_product">    
                    <p>${item.name}</p>
                    <div class="price">$${item.price}</div>
                    <div class="quantity_control">
                        <button onclick="decrease_quantity_of_product_in_cart()" data_id = ${item.id} class="decrease_quantity" data-index="3">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button onclick="increase_quantity_of_product_in_cart()" data_id = ${item.id} class="increase_quantity" data-index="3">+</button>
                        <!--<i class="fa-solid fa-square-plus "></i>-->
                    </div>
                </div>
                    
                <button onclick="remove_item_from_cart()" class="delete_item" data_id = ${item.id} product_id = ${index}>
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            </div>
        `
    })
    })

    subtotal()
    cart_items_number()
    console.log(cart_items)
}




function remove_item_from_cart(){
    const cart = JSON.parse(localStorage.getItem('cart'));
    const delete_item = document.querySelectorAll(".delete_item");
    delete_item.forEach( button => 
        button.addEventListener("click" , (event) => {
            const target_item = event.target.closest("button").getAttribute("product_id")
            const target_items = event.target.closest("button").getAttribute("data_id")
            const remove_item = cart.splice(target_item , 1)[0]
            const item_selected = document.querySelectorAll(`.btn_add_cart[data_id="${target_items}"]`)
            localStorage.setItem('cart' , JSON.stringify(cart))

            item_selected.forEach( btn =>{
                btn.classList.remove("active");
                btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i>add to cart`
            })
            update_cart();
        })
    )
}




function update_button_state(){
    const cart_items = JSON.parse(localStorage.getItem("cart"))||[]

    cart_items.forEach((item , index) =>{
        const btn_in_cart = cart_items[index].id;
        const item_selected = document.querySelectorAll(`.btn_add_cart[data_id="${btn_in_cart}"]`)
        console.log(item_selected)
        item_selected.forEach( btn =>{
            console.log(1999999)
            btn.classList.add("active");
            btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i>item added`
        })         
    })
}




function increase_quantity_of_product_in_cart(){
    const increase_quantity = document.querySelectorAll(".increase_quantity")
    increase_quantity.forEach(btn => {
        const cart_items = JSON.parse(localStorage.getItem("cart"))
        btn.addEventListener("click" , (event) => {
            const product_id = event.target.getAttribute('data_id');
            const selected_product = cart_items.find( product => product.id == product_id)             
            selected_product.quantity = selected_product.quantity + 1
            localStorage.setItem('cart' , JSON.stringify(cart_items))
            update_cart()
        })
    })
}



function decrease_quantity_of_product_in_cart(){
    const decrease_quantity = document.querySelectorAll(".decrease_quantity")
    decrease_quantity.forEach(btn => {
        const cart_items = JSON.parse(localStorage.getItem("cart"))
        btn.addEventListener("click" , (event) => {
            const product_id = event.target.getAttribute('data_id');
            const selected_product = cart_items.find( product => product.id == product_id)             
            if(selected_product.quantity > 1){
                selected_product.quantity = selected_product.quantity - 1
                localStorage.setItem('cart' , JSON.stringify(cart_items))
                update_cart()
            }
        })
    })
}




function cart_items_number(){
    const cart_items =JSON.parse(localStorage.getItem('cart'))
    document.getElementById('cartLength').innerHTML = cart_items.length; // Update cart length
    document.querySelector('.count-item-header').innerHTML = cart_items.length    
}






function subtotal(){
    const cart_items = JSON.parse(localStorage.getItem('cart'))
    let totalPrice = 0 
    cart_items.forEach(item => {
        totalPrice += item.price * item.quantity; // Calculate total price
    })
    document.getElementById('totalprice').textContent = `$${totalPrice}`;
    setTimeout(subtotal_in_order_summary,500);
};














function subtotal_in_order_summary(){
    const cart_items = JSON.parse(localStorage.getItem('cart'))
    let totalPrice = 0
    let shopping = 20; 
    cart_items.forEach(item => {
        totalPrice += item.price * item.quantity; // Calculate total price
    })
    document.getElementById('price').textContent = `$${totalPrice}`;
    document.getElementById('shopping').textContent = `$${shopping}`;
    document.getElementById('total_price_in_summary').textContent = `$${totalPrice + shopping}`;
}


update_cart();
setTimeout(update_button_state, 1000); // Delay in milliseconds (2000 ms = 2 seconds)
