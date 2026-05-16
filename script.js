    (function() {
      const container = document.getElementById('tiltContainer');
      if (!container) return;

      // 3D нахил при русі миші
      window.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        const deltaX = (e.clientX - centerX) / (rect.width / 2);
        const deltaY = (e.clientY - centerY) / (rect.height / 2);
        
        const maxTilt = 8;
        const rotateY = deltaX * maxTilt;
        const rotateX = -deltaY * maxTilt;
        
        container.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      container.addEventListener('mouseleave', () => {
        container.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      });

      // Кнопка каталогу
      const btn = document.querySelector('.hero button');
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          alert('🎮 Ласкаво просимо до піксельного 3D каталогу GameMöd!');
        });
      }
    })();














// ========== ДАНІ ТОВАРІВ ==========
const productsData = [
    {
        id: 1,
        name: "Cyberpunk 2077",
        price: 59.99,
        inStock: true,
        description: "Зануртесь у футуристичний світ Найт-Сіті. Станьте кіберпанком-найманцем та змініть хід історії.",
        developer: "CD Projekt Red",
        genre: "RPG",
        ageRating: "18+",
        platform: "PC, PlayStation, Xbox",
        image: "cb.jfif"
    },
    {
        id: 2,
        name: "The Legend of Zelda: Breath of the Wild",
        price: 59.99,
        inStock: true,
        description: "Вирушайте у величезний відкритий світ Хайрулу. Досліджуйте, бийтеся з ворогами та розгадуйте головоломки.",
        developer: "Nintendo",
        genre: "Action-Adventure",
        ageRating: "12+",
        platform: "Nintendo Switch",
        image: "zelda.jfif"
    },
    {
        id: 3,
        name: "Minecraft",
        price: 29.99,
        inStock: true,
        description: "Будуйте, досліджуйте та виживайте у світі з безмежними можливостями.",
        developer: "Mojang Studios",
        genre: "Sandbox",
        ageRating: "7+",
        platform: "PC, Xbox, PlayStation, Switch",
        image: "mine.jpg"
    },
    {
        id: 4,
        name: "Red Dead Redemption 2",
        price: 49.99,
        inStock: true,
        description: "Епічна історія про життя на Дикому Заході.",
        developer: "Rockstar Games",
        genre: "Action-Adventure",
        ageRating: "18+",
        platform: "PC, PlayStation, Xbox",
        image: "rdr2.jfif"
    },
    {
        id: 5,
        name: "The Witcher 3: Wild Hunt",
        price: 39.99,
        inStock: true,
        description: "Станьте Геральтом з Рівії - мисливцем на монстрів.",
        developer: "CD Projekt Red",
        genre: "RPG",
        ageRating: "18+",
        platform: "PC, PlayStation, Xbox, Switch",
        image: "witcher3.jfif"
    },
    {
        id: 6,
        name: "Animal Crossing: New Horizons",
        price: 54.99,
        inStock: true,
        description: "Створіть свій райський острів!",
        developer: "Nintendo",
        genre: "Simulator",
        ageRating: "3+",
        platform: "Nintendo Switch",
        image: "cross.jfif"
    },
    {
        id: 7,
        name: "Elden Ring",
        price: 59.99,
        inStock: true,
        description: "Неймовірна подорож Міжзем'ям.",
        developer: "FromSoftware",
        genre: "Action-RPG",
        ageRating: "16+",
        platform: "PC, PlayStation, Xbox",
        image: "ring.jfif"
    },
    {
        id: 8,
        name: "Stardew Valley",
        price: 14.99,
        inStock: true,
        description: "Успадкуйте стару ферму та перетворіть її на процвітаюче господарство.",
        developer: "ConcernedApe",
        genre: "Simulator",
        ageRating: "7+",
        platform: "PC, Switch, PlayStation, Xbox",
        image: "valley.jfif"
    },
    {
        id: 9,
        name: "Resident Evil Village",
        price: 44.99,
        inStock: false,
        description: "Жахливе продовження культової серії.",
        developer: "Capcom",
        genre: "Horror",
        ageRating: "18+",
        platform: "PC, PlayStation, Xbox",
        image: "resident.jpg"
    },
    {
        id: 10,
        name: "Tomodachi Life: Living the Dream",
        price: 39.99,
        inStock: true,
        description: "Створіть власний острів, населений вашими Mii-персонажами!",
        developer: "Nintendo",
        genre: "Simulator",
        ageRating: "3+",
        platform: "Nintendo Switch",
        image: "tomodachi.jfif"
    },
    {
        id: 11,
        name: "God of War Ragnarök",
        price: 69.99,
        inStock: true,
        description: "Кратос та Атрей повертаються!",
        developer: "Santa Monica Studio",
        genre: "Action-Adventure",
        ageRating: "18+",
        platform: "PlayStation, PC",
        image: "gow.jfif"
    },
    {
        id: 12,
        name: "Hollow Knight",
        price: 14.99,
        inStock: true,
        description: "Досліджуйте стародавнє королівство Халлоунест.",
        developer: "Team Cherry",
        genre: "Metroidvania",
        ageRating: "7+",
        platform: "PC, Switch, PlayStation, Xbox",
        image: "hollow.jfif"
    }
];

// ========== ГЛОБАЛЬНІ ЗМІННІ ==========
let cart = [];
let deliveryCost = 0;
let promoDiscount = 0;

// Стан фільтрів (тільки для головної сторінки)
let currentFilters = {
    category: "All",
    minPrice: "",
    maxPrice: "",
    genres: [],
    inStockOnly: true
};
let currentSort = "default";
let currentPage = 1;
const itemsPerPage = 6;

// ========== DOM ЕЛЕМЕНТИ ==========
const productsContainer = document.getElementById("products-container");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const minPriceInput = document.getElementById("min-price-input");
const maxPriceInput = document.getElementById("max-price-input");
const genreCheckboxes = document.querySelectorAll(".genre-checkboxes input");
const inStockFilter = document.getElementById("in-stock-filter");
const sortSelect = document.getElementById("sort-select");
const resultsInfo = document.getElementById("results-info");
const cartCountSpan = document.getElementById("cart-count");
const cartContent = document.getElementById("cart-content");

// ========== ФУНКЦІЇ КОШИКА (СПІЛЬНІ) ==========
function loadCart() {
    const saved = localStorage.getItem("gameModCart");
    console.log("Завантаження кошика з localStorage:", saved);
    if (saved) {
        try {
            cart = JSON.parse(saved);
            console.log("Кошик завантажено, товарів:", cart.length);
        } catch(e) { 
            console.error("Помилка парсингу кошика:", e);
            cart = []; 
        }
    } else {
        console.log("Кошик порожній, створюємо новий");
        cart = [];
    }
    updateCartCount();
}

function saveCart() {
    localStorage.setItem("gameModCart", JSON.stringify(cart));
    console.log("Кошик збережено, товарів:", cart.length);
    updateCartCount();
    if (cartContent) {
        console.log("Оновлюємо відображення кошика");
        renderCart();
    }
}

function updateCartCount() {
    if (cartCountSpan) {
        const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        cartCountSpan.textContent = total;
        cartCountSpan.style.transform = "scale(1.2)";
        setTimeout(() => cartCountSpan.style.transform = "scale(1)", 200);
    }
}

function addToCart(productId) {
    console.log("Додавання товару з ID:", productId);
    const id = Number(productId);
    const product = productsData.find(p => p.id === id);
    
    if (!product) {
        alert("Помилка: товар не знайдено");
        return;
    }
    
    if (!product.inStock) {
        alert(`На жаль, "${product.name}" відсутній в наявності!`);
        return;
    }
    
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
        console.log("Оновлено кількість:", existingItem.quantity);
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            image: product.image
        });
        console.log("Додано новий товар:", product.name);
    }
    
    saveCart();
    showNotification(`${product.name} додано до кошика!`);
}

function updateQuantity(productId, newQuantity) {
    const id = Number(productId);
    const item = cart.find(i => i.id === id);
    
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(id);
        } else {
            item.quantity = newQuantity;
            saveCart();
            showNotification("Кількість оновлено");
        }
    }
}

function removeFromCart(productId) {
    const id = Number(productId);
    const item = cart.find(i => i.id === id);
    const productName = item?.name || "Товар";
    
    cart = cart.filter(i => i.id !== id);
    saveCart();
    showNotification(`❌ ${productName} видалено з кошика`);
}

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm("Ви впевнені, що хочете очистити весь кошик?")) {
        cart = [];
        saveCart();
        showNotification("Кошик очищено");
    }
}

function applyPromoCode() {
    const promoInput = document.getElementById("promo-code-input");
    const promoCode = promoInput?.value.trim().toUpperCase() || "";
    
    if (promoCode === "GAMEMOD10") {
        promoDiscount = 0.1;
        showNotification("✅ Промокод застосовано! Знижка 10%");
        if (cartContent) renderCart();
    } else if (promoCode === "WELCOME20") {
        promoDiscount = 0.2;
        showNotification("✅ Промокод застосовано! Знижка 20%");
        if (cartContent) renderCart();
    } else if (promoCode === "") {
        promoDiscount = 0;
        if (cartContent) renderCart();
    } else {
        showNotification("❌ Невірний промокод");
    }
    
    if (promoInput) promoInput.value = "";
}

function updateDelivery() {
    const deliverySelect = document.getElementById("delivery-select");
    if (deliverySelect) {
        const value = deliverySelect.value;
        if (value === "standard") {
            deliveryCost = 0;
        } else if (value === "express") {
            deliveryCost = 99;
        } else if (value === "pickup") {
            deliveryCost = 0;
        }
        if (cartContent) renderCart();
    }
}

function goToCheckout() {
    if (cart.length === 0) {
        showNotification("Кошик порожній! Додайте товари для оформлення");
        return;
    }
    
    const total = calculateTotal();
    alert(`🎮 Оформлення замовлення!\n\nСума до сплати: $${total.toFixed(2)}\n\nДякуємо за покупку! Наш менеджер зв'яжеться з вами для підтвердження.`);
    
    cart = [];
    saveCart();
}

function calculateTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const discountAmount = subtotal * promoDiscount;
    return subtotal - discountAmount + deliveryCost;
}

function showNotification(message) {
    const oldNotif = document.querySelector('.game-notification');
    if (oldNotif) oldNotif.remove();
    
    const notification = document.createElement("div");
    notification.className = "game-notification";
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed; bottom: 20px; right: 20px;
        background: linear-gradient(135deg, #4affd0, #ff4d8c);
        color: #03060a; padding: 12px 24px; border-radius: 50px;
        font-weight: bold; z-index: 10000; animation: slideIn 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        font-family: 'Inter', sans-serif;
    `;
    
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2500);
}

function goToCart() {
    window.location.href = "cart.html";
}

function goToProductDetail(productId) {
    window.location.href = `product.html?id=${productId}`;
}

// ========== РЕНДЕРИНГ КОШИКА ==========
function renderCart() {
    console.log("renderCart викликано, cartContent:", cartContent);
    console.log("cart.length:", cart.length);
    
    if (!cartContent) {
        console.error("cartContent не знайдено!");
        return;
    }
    
    if (cart.length === 0) {
        console.log("Кошик порожній, показуємо пустий кошик");
        cartContent.innerHTML = `
            <div class="cart-layout">
                <div class="cart-items-section">
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛍️</div>
                        <h3>Кошик порожній</h3>
                        <p>Але це легко виправити! Оберіть гру в каталозі.</p>
                        <a href="index.html" class="continue-shopping-btn">Повернутися до каталогу</a>
                    </div>
                </div>
            </div>
        `;
        return;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const discountAmount = subtotal * promoDiscount;
    const total = subtotal - discountAmount + deliveryCost;
    
    console.log("Рендеримо кошик з товарами:", cart.length);
    
    cartContent.innerHTML = `
        <div class="cart-layout">
            <div class="cart-items-section">
                <div class="cart-items-header">
                    <h3>Товари (${cart.reduce((s, i) => s + (i.quantity || 1), 0)} позицій)</h3>
                    <button class="clear-cart-btn" onclick="clearCart()">Очистити кошик</button>
                </div>
                
                <div class="cart-items-list">
                    ${cart.map(item => {
                        const itemTotal = item.price * (item.quantity || 1);
                        return `
                            <div class="cart-item" data-id="${item.id}">
                                <img class="cart-item-image" src="${item.image || 'https://via.placeholder.com/80x80?text=Game'}" 
                                     alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
                                <div class="cart-item-info">
                                    <h4 class="cart-item-title">${item.name}</h4>
                                    <div class="cart-item-price-mobile">$${item.price.toFixed(2)}</div>
                                </div>
                                <div class="cart-item-quantity">
                                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${(item.quantity || 1) - 1})">−</button>
                                    <span class="qty-value">${item.quantity || 1}</span>
                                    <button class="qty-btn" onclick="updateQuantity(${item.id}, ${(item.quantity || 1) + 1})">+</button>
                                </div>
                                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                                <div class="cart-item-total">$${itemTotal.toFixed(2)}</div>
                                <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Видалити">🗑️</button>
                            </div>
                        `;
                    }).join("")}
                </div>
            </div>
            
            <div class="cart-summary">
                <h3>Замовлення</h3>
                
                <div class="summary-row">
                    <span>Товари (${cart.reduce((s, i) => s + (i.quantity || 1), 0)} шт.)</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                
                ${promoDiscount > 0 ? `
                <div class="summary-row discount">
                    <span>Знижка (${promoDiscount * 100}%)</span>
                    <span>-$${discountAmount.toFixed(2)}</span>
                </div>
                ` : ""}
                
                <div class="summary-row">
                    <span>Доставка</span>
                    <span>${deliveryCost === 0 ? 'Безкоштовно' : `$${deliveryCost.toFixed(2)}`}</span>
                </div>
                
                <div class="summary-total">
                    <span>Всього до сплати</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
                
                <div class="promo-section">
                    <div class="promo-input-group">
                        <input type="text" id="promo-code-input" placeholder="Промокод">
                        <button class="apply-promo-btn" onclick="applyPromoCode()">Застосувати</button>
                    </div>
                    <div class="promo-hint">
                        💡 Промокоди: GAMEMOD10 (10%), WELCOME20 (20%)
                    </div>
                </div>
                
                <div class="delivery-section">
                    <label for="delivery-select">Спосіб доставки:</label>
                    <select id="delivery-select" onchange="updateDelivery()">
                        <option value="standard">📦 Стандартна (3-5 днів) - Безкоштовно</option>
                        <option value="express">⚡ Експрес-доставка (1-2 дні) - $99</option>
                        <option value="pickup">🏢 Самовивіз (Київ) - Безкоштовно</option>
                    </select>
                </div>
                
                <button class="checkout-btn" onclick="goToCheckout()">
                    🛒 Оформити замовлення
                </button>
                
                <a href="index.html" class="continue-shopping">← Продовжити покупки</a>
            </div>
        </div>
    `;
}

// ========== ФУНКЦІЇ ФІЛЬТРАЦІЇ (ТІЛЬКИ ДЛЯ ГОЛОВНОЇ) ==========
function getSelectedGenres() {
    return Array.from(genreCheckboxes || [])
        .filter(cb => cb.checked)
        .map(cb => cb.value);
}

function applyFilters() {
    if (!productsContainer) return [];
    
    let filtered = [...productsData];
    const searchTerm = searchInput?.value.toLowerCase() || "";
    
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.description.toLowerCase().includes(searchTerm) ||
            p.developer.toLowerCase().includes(searchTerm)
        );
    }
    
    if (currentFilters.category !== "All") {
        filtered = filtered.filter(p => p.platform?.includes(currentFilters.category));
    }
    
    if (currentFilters.minPrice) {
        filtered = filtered.filter(p => p.price >= Number(currentFilters.minPrice));
    }
    if (currentFilters.maxPrice) {
        filtered = filtered.filter(p => p.price <= Number(currentFilters.maxPrice));
    }
    
    if (currentFilters.genres.length) {
        filtered = filtered.filter(p => currentFilters.genres.includes(p.genre));
    }
    
    if (currentFilters.inStockOnly) {
        filtered = filtered.filter(p => p.inStock === true);
    }
    
    return filtered;
}

function applySorting(products) {
    const sorted = [...products];
    switch(currentSort) {
        case "price-asc": sorted.sort((a, b) => a.price - b.price); break;
        case "price-desc": sorted.sort((a, b) => b.price - a.price); break;
        case "name-asc": sorted.sort((a, b) => a.name.localeCompare(b.name)); break;
        case "name-desc": sorted.sort((a, b) => b.name.localeCompare(a.name)); break;
        default: sorted.sort((a, b) => a.id - b.id);
    }
    return sorted;
}

function updateFiltersFromUI() {
    if (!productsContainer) return;
    currentFilters.category = categoryFilter?.value || "All";
    currentFilters.minPrice = minPriceInput?.value ? Number(minPriceInput.value) : "";
    currentFilters.maxPrice = maxPriceInput?.value ? Number(maxPriceInput.value) : "";
    currentFilters.genres = getSelectedGenres();
    currentFilters.inStockOnly = inStockFilter?.checked ?? true;
    currentSort = sortSelect?.value || "default";
}

function resetFilters() {
    if (!productsContainer) return;
    if (categoryFilter) categoryFilter.value = "All";
    if (minPriceInput) minPriceInput.value = "";
    if (maxPriceInput) maxPriceInput.value = "";
    genreCheckboxes?.forEach(cb => cb.checked = false);
    if (inStockFilter) inStockFilter.checked = true;
    if (sortSelect) sortSelect.value = "default";
    if (searchInput) searchInput.value = "";
    
    currentFilters.genres = [];
    currentFilters.inStockOnly = true;
    currentFilters.category = "All";
    currentFilters.minPrice = "";
    currentFilters.maxPrice = "";
    currentSort = "default";
    currentPage = 1;
    renderCatalog();
}

// ========== РЕНДЕРИНГ ТОВАРІВ (ГОЛОВНА) ==========
function renderProducts(products) {
    if (!productsContainer) return;
    
    if (products.length === 0) {
        productsContainer.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <h3 style="color: #4affd0;">😔 Нічого не знайдено</h3>
                <p style="color: #8ab3cf;">Спробуйте змінити параметри фільтрації</p>
            </div>
        `;
        return;
    }
    
    productsContainer.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <img class="product-image" src="${product.image}" alt="${product.name}" 
                 onerror="this.src='https://via.placeholder.com/400x200?text=No+Image'">
            <div style="display: flex; justify-content: space-between;">
                <span class="product-platform">🎮 ${product.platform?.split(',')[0] || "Різні"}</span>
                <span class="product-genre">🎭 ${product.genre}</span>
            </div>
            <h3 class="product-title-link" data-id="${product.id}">${product.name}</h3>
            <p class="product-description">${product.description.substring(0, 80)}${product.description.length > 80 ? "..." : ""}</p>
            <div style="display: flex; justify-content: space-between; margin: 0.3rem 0;">
                <span class="product-ageRating">🔞 ${product.ageRating}</span>
                <span class="product-developer">🏢 ${product.developer}</span>
            </div>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-card-btn" data-id="${product.id}" ${!product.inStock ? 'disabled' : ''}>
                ${product.inStock ? '🛒 Додати до кошика' : '❌ Немає в наявності'}
            </button>
        </div>
    `).join("");
}

function renderPagination(totalItems) {
    if (!document.querySelector(".pagination")) return;
    
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const paginationContainer = document.querySelector(".pagination");
    
    if (totalPages <= 1) {
        paginationContainer.style.display = "none";
        return;
    }
    
    paginationContainer.style.display = "flex";
    let html = "";
    
    if (currentPage > 1) html += `<button class="page-btn" data-page="${currentPage - 1}">← Назад</button>`;
    if (currentPage > 2) html += `<button class="page-btn" data-page="1">1</button>`;
    if (currentPage > 3) html += `<span class="page-dots">...</span>`;
    
    for (let i = Math.max(1, currentPage - 1); i <= Math.min(totalPages, currentPage + 1); i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" data-page="${i}">${i}</button>`;
    }
    
    if (currentPage < totalPages - 2) html += `<span class="page-dots">...</span>`;
    if (currentPage < totalPages - 1) html += `<button class="page-btn" data-page="${totalPages}">${totalPages}</button>`;
    if (currentPage < totalPages) html += `<button class="page-btn" data-page="${currentPage + 1}">Вперед →</button>`;
    
    paginationContainer.innerHTML = html;
    
    document.querySelectorAll(".page-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const page = parseInt(btn.dataset.page);
            if (!isNaN(page) && page !== currentPage) {
                currentPage = page;
                renderCatalog();
                window.scrollTo({ top: 0, behavior: "smooth" });
            }
        });
    });
}

function updateResultsInfo(filteredCount, displayedCount, totalCount) {
    if (resultsInfo) {
        resultsInfo.textContent = filteredCount !== totalCount 
            ? `Показано ${displayedCount} з ${filteredCount} ігор`
            : `Всього ігор: ${displayedCount}`;
    }
}

function renderCatalog() {
    if (!productsContainer) return;
    
    updateFiltersFromUI();
    let filtered = applyFilters();
    const totalFiltered = filtered.length;
    
    filtered = applySorting(filtered);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginated = filtered.slice(startIndex, startIndex + itemsPerPage);
    
    renderProducts(paginated);
    renderPagination(totalFiltered);
    updateResultsInfo(totalFiltered, paginated.length, productsData.length);
}

// ========== ОБРОБНИКИ ПОДІЙ ==========
function attachEventListeners() {
    if (!productsContainer) return;
    
    const filterInputs = [searchInput, categoryFilter, minPriceInput, maxPriceInput, sortSelect];
    filterInputs.forEach(input => {
        if (input) input.addEventListener("input", () => { currentPage = 1; renderCatalog(); });
    });
    if (categoryFilter) categoryFilter.addEventListener("change", () => { currentPage = 1; renderCatalog(); });
    if (sortSelect) sortSelect.addEventListener("change", () => { currentPage = 1; renderCatalog(); });
    
    genreCheckboxes?.forEach(cb => cb.addEventListener("change", () => { currentPage = 1; renderCatalog(); }));
    if (inStockFilter) inStockFilter.addEventListener("change", () => { currentPage = 1; renderCatalog(); });
    
    productsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".add-to-card-btn");
        if (btn) {
            console.log("Клік на кнопці додавання, ID:", btn.dataset.id);
            addToCart(btn.dataset.id);
        }
        
        const title = e.target.closest(".product-title-link");
        if (title) {
            e.stopPropagation();
            goToProductDetail(title.dataset.id);
        }
    });
}

function addGlassMorphismEffect() {
    if (!productsContainer) return;
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    
    document.querySelectorAll(".product-card").forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        card.style.transition = "opacity 0.5s ease, transform 0.5s ease";
        observer.observe(card);
    });
}

// ========== ІНІЦІАЛІЗАЦІЯ ==========
function init() {
    console.log("=== ІНІЦІАЛІЗАЦІЯ ===");
    console.log("Сторінка:", window.location.pathname);
    
    loadCart();
    
    // Якщо це сторінка кошика
    if (cartContent) {
        console.log("Це сторінка кошика, викликаємо renderCart()");
        renderCart();
    }
    
    // Якщо це головна сторінка (каталог)
    if (productsContainer) {
        console.log("Це сторінка каталогу");
        attachEventListeners();
        renderCatalog();
        setTimeout(addGlassMorphismEffect, 200);
    }
}



document.addEventListener("DOMContentLoaded", init);

// Глобальні функції
window.addToCart = addToCart;
window.goToCart = goToCart;
window.resetFilters = resetFilters;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.applyPromoCode = applyPromoCode;
window.updateDelivery = updateDelivery;
window.goToCheckout = goToCheckout;
window.goToProductDetail = goToProductDetail;

console.log("✅ script.js завантажено!");