const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1999,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2999,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 3,
        name: "Sports Shoes",
        price: 2499,
        image: "https://via.placeholder.com/250"
    },
    {
        id: 4,
        name: "Backpack",
        price: 1499,
        image: "https://via.placeholder.com/250"
    }
];

let cartCount = 0;

const productList = document.getElementById("product-list");
const cartDisplay = document.getElementById("cart-count");

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart()">Add to Cart</button>
        `;

        productList.appendChild(card);
    });
}

function addToCart() {
    cartCount++;
    cartDisplay.textContent = cartCount;
}

displayProducts();
