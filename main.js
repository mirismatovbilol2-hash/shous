// Sifatli Poyabzallar Ma'lumotlar Bazasi (Nike, Jordan, Running, Premium)
const products = [
    {
        id: 1,
        title: "Nike Air Max 270 Black Red",
        category: "Nike",
        price: 1250000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        badge: "Yangi",
        description: "Yugurish va kundalik hayot uchun ajoyib qulaylik."
    },
    {
        id: 2,
        title: "Nike Air Jordan 1 Retro High",
        category: "Jordan",
        price: 1850000,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80",
        badge: "Xit",
        description: "Afsonaviy klassika, charm korpus va original dizayn."
    },
    {
        id: 3,
        title: "Nike Pegasus 40 Running",
        category: "Running",
        price: 1350000,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80",
        badge: "Sport",
        description: "Uzoq masofalarga yugurish uchun professional poyabzal."
    },
    {
        id: 4,
        title: "Nike Air Force 1 '07 White",
        category: "Nike",
        price: 1100000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80",
        badge: "Klassik",
        description: "Har kuni kiyish uchun eng ommabop oq Air Force."
    },
    {
        id: 5,
        title: "Air Jordan 4 Retro Bred",
        category: "Jordan",
        price: 2100000,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=600&q=80",
        badge: "Premium",
        description: "Chidamli materiallar va unikal Jordan uslubi."
    },
    {
        id: 6,
        title: "Nike ZoomX Vaporfly Next%",
        category: "Running",
        price: 1950000,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=600&q=80",
        badge: "Yugurish",
        description: "Ultra yengil va tezlik uchun mo'ljallangan."
    },
    {
        id: 7,
        title: "Nike Dunk Low Panda",
        category: "Nike",
        price: 1200000,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=600&q=80",
        badge: "Trend",
        description: "Eng mashhur ranglar uyg'unligi, sifatli charm."
    },
    {
        id: 8,
        title: "Nike Air Max 90 Premium",
        category: "Premium",
        price: 1450000,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&w=600&q=80",
        badge: "Premium",
        description: "Yillar sinovidan o'tgan model va maksimal amortizatsiya."
    }
];

// Savatcha holati (Cart State)
let cart = JSON.parse(localStorage.getItem("shous_cart")) || [];

// Sahifa yuklanganda bajariladigan funksiyalar
document.addEventListener("DOMContentLoaded", () => {
    updateCartUI();

    // Asosiy sahifada mashhur mahsulotlarni ko'rsatish
    const featuredGrid = document.getElementById("featuredProducts");
    if (featuredGrid) {
        displayProducts(products.slice(0, 4), featuredGrid);
    }

    // Katalog sahifasida barcha mahsulotlarni ko'rsatish
    const catalogGrid = document.getElementById("catalogGrid");
    if (catalogGrid) {
        displayProducts(products, catalogGrid);
        updateProductCount(products.length);
        setupFilters();
    }

    // Qidiruv tizimi
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = products.filter(p => p.title.toLowerCase().includes(query));
            const targetGrid = catalogGrid || featuredGrid;
            displayProducts(filtered, targetGrid);
        });
    }

    // Mobil menyu
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");
    if (mobileMenu) {
        mobileMenu.addEventListener("click", () => {
            navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex";
            navLinks.style.flexDirection = "column";
            navLinks.style.position = "absolute";
            navLinks.style.top = "80px";
            navLinks.style.left = "0";
            navLinks.style.width = "100%";
            navLinks.style.background = "#181b22";
            navLinks.style.padding = "20px";
        });
    }
});

// Mahsulotlarni ekranga chiqarish
function displayProducts(items, container) {
    container.innerHTML = "";
    if (items.length === 0) {
        container.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>Hech qanday poyabzal topilmadi.</p>";
        return;
    }

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <span class="prod-badge">${product.badge}</span>
            <img src="${product.image}" alt="${product.title}" class="prod-img">
            <span class="prod-cat">${product.category}</span>
            <h3 class="prod-title">${product.title}</h3>
            <div class="prod-rating">
                <i class="fa-solid fa-star"></i> ${product.rating} | Sifatli
            </div>
            <div class="prod-bottom">
                <span class="prod-price">${product.price.toLocaleString('uz-UZ')} so'm</span>
                <button class="prod-add-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Filtrlar logikasi
function setupFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const catalogGrid = document.getElementById("catalogGrid");
    const priceSort = document.getElementById("priceSort");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            filterButtons.forEach(b => b.classList.remove("active"));
            e.target.classList.add("active");

            const filter = e.target.getAttribute("data-filter");
            let filtered = filter === "all" ? products : products.filter(p => p.category === filter);

            if (priceSort && priceSort.value !== "default") {
                filtered = sortProducts(filtered, priceSort.value);
            }

            displayProducts(filtered, catalogGrid);
            updateProductCount(filtered.length);
        });
    });

    if (priceSort) {
        priceSort.addEventListener("change", () => {
            const activeBtn = document.querySelector(".filter-btn.active");
            const filter = activeBtn ? activeBtn.getAttribute("data-filter") : "all";
            let filtered = filter === "all" ? products : products.filter(p => p.category === filter);
            
            filtered = sortProducts(filtered, priceSort.value);
            displayProducts(filtered, catalogGrid);
        });
    }
}

function sortProducts(items, criteria) {
    const list = [...items];
    if (criteria === "low") {
        return list.sort((a, b) => a.price - b.price);
    } else if (criteria === "high") {
        return list.sort((a, b) => b.price - a.price);
    }
    return list;
}

function updateProductCount(count) {
    const countEl = document.getElementById("productCount");
    if (countEl) {
        countEl.textContent = `Jami ${count} ta sifatli poyabzal topildi`;
    }
}

// Savatchani ochish/yopish
function toggleCart() {
    const sidebar = document.getElementById("cartSidebar");
    sidebar.classList.toggle("open");
}

// Savatchaga qo'shish
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("shous_cart", JSON.stringify(cart));
    updateCartUI();
    
    // Vizual feedback (kichik animatsiya)
    const cartIcon = document.querySelector(".cart-icon");
    cartIcon.style.transform = "scale(1.2)";
    setTimeout(() => cartIcon.style.transform = "scale(1)", 200);
}

// Savatchadan o'chirish
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("shous_cart", JSON.stringify(cart));
    updateCartUI();
}

// Savatcha UI yangilash
function updateCartUI() {
    const cartItemsContainer = document.getElementById("cartItems");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cartTotal");

    if (!cartItemsContainer) return;

    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Savatchangiz bo\'sh</p>';
        cartTotal.textContent = "0 so'm";
        return;
    }

    cartItemsContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-info">
                <h4>${item.title}</h4>
                <p>${item.quantity} x ${item.price.toLocaleString('uz-UZ')} so'm</p>
            </div>
            <i class="fa-solid fa-trash cart-item-remove" onclick="removeFromCart(${item.id})"></i>
        `;
        cartItemsContainer.appendChild(itemDiv);
    });

    cartTotal.textContent = total.toLocaleString('uz-UZ') + " so'm";
}

// Telegram orqali buyurtma berish
function checkoutOrder() {
    if (cart.length === 0) {
        alert("Savatchangiz bo'sh! Iltimos, poyabzal tanlang.");
        return;
    }

    let message = "Yangi Buyurtma (SHOUS):\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.title} (${item.category})\n`;
        message += `   Soni: ${item.quantity} dona | Narxi: ${(item.price * item.quantity).toLocaleString('uz-UZ')} so'm\n\n`;
        total += item.price * item.quantity;
    });

    message += `JAMI: ${total.toLocaleString('uz-UZ')} so'm\n\n`;
    message += `Operator bilan bog'lanish: @mmbilol20`;

    // Telegramga yo'naltirish
    const telegramUrl = `https://t.me/mmbilol20?text=${encodeURIComponent(message)}`;
    window.open(telegramUrl, "_blank");

    // Savatchani tozalash
    cart = [];
    localStorage.removeItem("shous_cart");
    updateCartUI();
    toggleCart();
}