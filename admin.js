let products = [];
let carts = [];
let users = [];


function showPage(pageName) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");
}

fetch("https://fakestoreapi.com/products")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        products = data;
        showProducts();
        document.getElementById("productsCount").textContent = products.length;
    });

fetch("https://fakestoreapi.com/carts")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        carts = data;
        showCarts();
        document.getElementById("cartsCount").textContent = carts.length;
        const view = document.getElementById('view')
        
    });

fetch("https://fakestoreapi.com/users")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        users = data;
        showUsers();
        document.getElementById("usersCount").textContent = users.length;
    });

function showProducts() {
    let box = document.getElementById("productsBox");
    box.innerHTML = "";

    products.forEach(function(product) {
        box.innerHTML += `
            <div class="product">
                <img src="${product.image}" alt="">
                <h3>${product.title}</h3>
                <p>Category: ${product.category}</p>
                <p>Price: $${product.price}</p>
            </div>
        `;
    });
}

function showCarts() {
    let box = document.getElementById("cartsBox");
    box.innerHTML = "";
    carts.forEach(function(cart) {
        box.innerHTML += `
            <div class="item">
                <h3>Cart ID: ${cart.id}</h3>
                <p>User ID: ${cart.userId}</p>
                <p>Date: ${cart.date}</p>
                <p>Products count: ${cart.products.length}</p>
                <button class="view" onclick="viewCart(${cart.id})">view</button>
                <div class="cart-products" id="cartProducts${cart.id}"></div>
            </div>
        `;
    });
}

function viewCart(id) {
    let box = document.getElementById("cartProducts" + id);
    let cart = carts.find(function(item) {
        return item.id == id;
    });

    if (box.innerHTML != "") {
        box.innerHTML = "";
        return;
    }

    cart?.products?.forEach(function(product) {
        box.innerHTML += `
            <div class="cart-product">
                <p>Product ID: ${product.productId}</p>
                <p>Quantity: ${product.quantity}</p>
            </div>
        `;
    });
}

function showUsers() {
    let box = document.getElementById("usersBox");
    box.innerHTML = "";

    users.forEach(function(user) {
        box.innerHTML += `
            <div class="item">
                <h3>${user.name.firstname} ${user.name.lastname}</h3>
                <p>Email: ${user.email}</p>
                <p>Username: ${user.username}</p>
                <p>Phone: ${user.phone}</p>
            </div>
        `;
    });
}
