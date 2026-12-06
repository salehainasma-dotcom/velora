
const products = [
    {
        id: 1,
        name: "مانتو زنانه",
        price: 850000,
        category: "پوشاک",
        image: "https://images.unsplash.com/photo-1548624149-f2b7c7a1e1c0?w=500"
    },
    {
        id: 2,
        name: "گردنبند ظریف",
        price: 320000,
        category: "زیورآلات",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=500"
    },
    {
        id: 3,
        name: "کیف دستی",
        price: 650000,
        category: "کیف",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"
    }
];

let cart = [];
let selectedCategory = "همه";

const formatPrice = n => n.toLocaleString("fa-IR");

function displayCategories() {
    const categories = ["همه", ...new Set(products.map(p => p.category))];

    document.getElementById("categories").innerHTML =
        categories.map(category => `
            <button class="category-btn ${selectedCategory === category ? "active" : ""}"
                onclick="selectCategory('${category}')">
                ${category}
            </button>
        `).join("");
}

function displayProducts() {
    const search = document.getElementById("searchInput").value.trim();

    const filtered = products.filter(p =>
        p.name.includes(search) &&
        (selectedCategory === "همه" || p.category === selectedCategory)
    );

    document.getElementById("product-container").innerHTML =
        filtered.length ? filtered.map(p => `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p>${formatPrice(p.price)} تومان</p>
                <button onclick="addToCart(${p.id})">
                    افزودن به سبد خرید
                </button>
            </div>
        `).join("") : "<p>محصولی پیدا نشد.</p>";
}

function selectCategory(category) {
    selectedCategory = category;
    displayCategories();
    displayProducts();
}

function searchProducts() {
    displayProducts();
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({...product, quantity: 1});
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(p => p.id !== id);
    updateCart();
}

function updateCart() {
    const count = cart.reduce((sum, p) => sum + p.quantity, 0);
    const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);

    document.getElementById("cart-count").textContent = formatPrice(count);
    document.getElementById("cart-total").textContent = formatPrice(total);

    document.getElementById("cart-items").innerHTML =
        cart.length ? cart.map(p => `
            <div class="cart-item">
                <span>${p.name} × ${formatPrice(p.quantity)}</span>
                <span>${formatPrice(p.price * p.quantity)} تومان</span>
                <button onclick="removeFromCart(${p.id})">حذف</button>
            </div>
        `).join("") : "سبد خرید شما خالی است.";
}

function showCart() {
    document.getElementById("shopping-cart").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("searchInput")
    .addEventListener("input", searchProducts);

displayCategories();
displayProducts();
updateCart();
