function loginQilish() {
    const forma = document.getElementById("adminLoginForm");

    forma.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("adminUsername").value;
        const password = document.getElementById("adminPassword").value;

        fetch("https://fakestoreapi.com/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        })
        .then(function(javob) {
            return javob.json();
        })
        .then(function(malumot) {
            if (malumot.token) {
                alert("Login bo'ldi");
                console.log(malumot.token);
                window.location.href = "./admin.html";
                document.getElementById("adminLoginScreen").classList.add("hidden");
                cartlarniOlish();
            } else {
                alert("Login yoki parol xato");
            }
        })
        .catch(function(xato) {
            alert("Xatolik bor");
            console.log(xato);
        });
    });
}

loginQilish();

function cartlarniOlish() {
    fetch("https://fakestoreapi.com/carts")
    .then(function(javob) {
        return javob.json();
    })
    .then(function(cartlar) {
        const cartsList = document.getElementById("cartsList");

        cartsList.innerHTML = "";

        cartlar.map(function(cart) {
            const div = document.createElement("div");

            div.className = "cart-card";

            div.innerHTML = `
                <h3>Cart ID: ${cart.id}</h3>
                <p>User ID: ${cart.userId}</p>
                <p>Date: ${cart.date}</p>
                <p>Productlar soni: ${cart.products.length}</p>
            `;

            cartsList.appendChild(div);
        });
    })
    .catch(function(xato) {
        alert("Cartlarni olishda xato bor");
        console.log(xato);
    });
}
