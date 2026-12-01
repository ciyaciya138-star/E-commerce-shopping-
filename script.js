
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 3299,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Sneakers",
        category: "Fashion",
        price: 1899,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 4,
        name: "Handbag",
        category: "Fashion",
        price: 1499,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500"
    },
    {
        id: 5,
        name: "Face Serum",
        category: "Beauty",
        price: 999,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500"
    },
    {
        id: 6,
        name: "Table Lamp",
        category: "Home",
        price: 1499,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    }
];

let cart = [];

function displayProducts(category = "All") {
    let list = products.filter(product =>
        (category === "All" || product.category === category) &&
        product.name.toLowerCase().includes(
            document.getElementById("search").value.toLowerCase()
        )
    );

    const sort = document.getElementById("sort").value;

    if (sort === "low") {
        list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        list.sort((a, b) => b.price - a.price);
    }

    document.getElementById("productList").innerHTML =
        list.map(product => `
            <div class="card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `).join("");
}

function filterProducts(category) {
    displayProducts(category);
}

function addToCart(id) {
    const item = cart.find(product => product.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...products.find(product => product.id === id),
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    document.getElementById("count").innerText =
        cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cartItems").innerHTML =
        cart.map(item => `
            <div class="cart-item">
                <p>${item.name}</p>
                <p>₹${item.price} × ${item.quantity}</p>
                <button onclick="removeItem(${item.id})">
                    Remove
                </button>
            </div>
        `).join("");

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    document.getElementById("total").innerText = total;
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function showCart() {
    document.getElementById("cartSection")
        .scrollIntoView({ behavior: "smooth" });
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Demo checkout successful!");
    cart = [];
    updateCart();
}

document.getElementById("search")
    .addEventListener("input", () => displayProducts());

displayProducts();
updateCart();
                  
