// ==========================================
// LapTopia JS - Application Logic & State
// ==========================================

// 1. PRODUCT INVENTORY DATA
const PRODUCTS = [
    {
        id: 1,
        name: "ASUS ROG Strix Scar 16",
        category: "Gaming",
        description: "El portátil gaming definitivo. Cuenta con refrigeración de metal líquido, pantalla Mini LED de última generación y la potencia máxima de NVIDIA y Intel.",
        price: 12999900,
        image: "images/gaming.png",
        rating: 4.9,
        specs: {
            "Procesador": "Intel Core i9-14900HX (24 Núcleos, hasta 5.8 GHz)",
            "Memoria RAM": "32 GB DDR5 5600MHz (Expandible a 64GB)",
            "Almacenamiento": "2 TB SSD NVMe PCIe 4.0",
            "Tarjeta Gráfica": "NVIDIA GeForce RTX 4080 12GB GDDR6",
            "Pantalla": "16\" QHD+ (2560x1600) ROG Nebula HDR Mini LED 240Hz",
            "Batería": "90 Whrs"
        }
    },
    {
        id: 2,
        name: "ASUS Zenbook S 13 OLED",
        category: "Ultrabook",
        description: "El portátil OLED de 13 pulgadas más delgado del mundo. Construido con aluminio cerámico de plasma ecológico, ultra-ligero y ultra-resistente.",
        price: 5299900,
        image: "images/ultrabook.png",
        rating: 4.8,
        specs: {
            "Procesador": "AMD Ryzen 7 7840U (8 Núcleos, hasta 5.1 GHz)",
            "Memoria RAM": "16 GB LPDDR5X (On-board)",
            "Almacenamiento": "1 TB SSD NVMe PCIe 4.0",
            "Tarjeta Gráfica": "AMD Radeon 780M Graphics",
            "Pantalla": "13.3\" 2.8K (2880 x 1800) OLED 16:10 Táctil HDR",
            "Batería": "63 Whrs (Ultra-duradera)"
        }
    },
    {
        id: 3,
        name: "Lenovo ThinkPad P16 Gen 2",
        category: "Profesional",
        description: "Una estación de trabajo móvil de primer nivel. Diseñada para creadores, ingenieros y científicos de datos que requieren máxima confiabilidad y rendimiento.",
        price: 9899900,
        image: "images/workstation.png",
        rating: 4.7,
        specs: {
            "Procesador": "Intel Core i7-13700H (14 Núcleos, hasta 5.0 GHz)",
            "Memoria RAM": "32 GB DDR5 Non-ECC (4 slots SO-DIMM)",
            "Almacenamiento": "1 TB SSD NVMe PCIe 4.0 Performance",
            "Tarjeta Gráfica": "NVIDIA RTX A2000 8GB GDDR6 Enterprise",
            "Pantalla": "16\" WQXGA (2560x1600) IPS 500 nits 100% sRGB",
            "Batería": "94 Whrs"
        }
    },
    {
        id: 4,
        name: "HP Spectre x360 14",
        category: "Convertible",
        description: "Sofisticación y versatilidad. Este convertible 2-en-1 ofrece una pantalla táctil espectacular, lápiz stylus incluido y funciones inteligentes por IA.",
        price: 6499900,
        image: "images/convertible.png",
        rating: 4.6,
        specs: {
            "Procesador": "Intel Core i7-1355U (10 Núcleos, hasta 5.0 GHz)",
            "Memoria RAM": "16 GB LPDDR5 6400MHz",
            "Almacenamiento": "1 TB SSD NVMe PCIe 4.0",
            "Tarjeta Gráfica": "Intel Iris Xe Graphics",
            "Pantalla": "14\" 2.8K OLED Táctil 120Hz convertible 360 grados",
            "Batería": "66 Whrs"
        }
    },
    {
        id: 5,
        name: "Acer Predator Helios Neo 16",
        category: "Gaming",
        description: "Rendimiento gaming de nivel competitivo a un precio increíble. Equipado con pantallas ultrarrápidas y refrigeración AeroBlade 3D de 5.ª generación.",
        price: 5999900,
        image: "images/gaming.png",
        rating: 4.6,
        specs: {
            "Procesador": "Intel Core i7-13700HX (16 Núcleos, hasta 5.0 GHz)",
            "Memoria RAM": "16 GB DDR5 4800MHz",
            "Almacenamiento": "1 TB SSD NVMe PCIe 4.0",
            "Tarjeta Gráfica": "NVIDIA GeForce RTX 4060 8GB GDDR6",
            "Pantalla": "16\" WQXGA (2560x1600) IPS 165Hz G-Sync",
            "Batería": "90 Whrs"
        }
    },
    {
        id: 6,
        name: "Apple MacBook Air M3 13\"",
        category: "Ultrabook",
        description: "El portátil más popular del mundo es ahora aún mejor con el chip M3. Hasta 18 horas de batería en un diseño de aluminio 100% reciclado y sin ventilador.",
        price: 6999900,
        image: "images/ultrabook.png",
        rating: 4.9,
        specs: {
            "Procesador": "Chip M3 de Apple (CPU de 8 núcleos, GPU de 10 núcleos)",
            "Memoria RAM": "16 GB memoria unificada",
            "Almacenamiento": "512 GB SSD ultraveloz integrado",
            "Tarjeta Gráfica": "GPU integrada de 10 núcleos con trazado de rayos acelerado",
            "Pantalla": "13.6\" Liquid Retina (2560 x 1664) IPS 500 nits",
            "Batería": "Hasta 18 horas de navegación web inalámbrica"
        }
    },
    {
        id: 7,
        name: "Dell Precision 5680",
        category: "Profesional",
        description: "La estación de trabajo premium de 16 pulgadas más pequeña del mundo. Combina una pantalla táctil OLED impresionante con especificaciones de grado militar.",
        price: 14499900,
        image: "images/workstation.png",
        rating: 4.8,
        specs: {
            "Procesador": "Intel Core i9-13900H (14 Núcleos, hasta 5.4 GHz)",
            "Memoria RAM": "64 GB LPDDR5 6000MHz",
            "Almacenamiento": "2 TB SSD NVMe PCIe 4.0",
            "Tarjeta Gráfica": "NVIDIA RTX 3500 Ada Generation 12GB GDDR6",
            "Pantalla": "16\" UHD+ OLED Táctil 100% DCI-P3 400 nits",
            "Batería": "97 Whrs"
        }
    },
    {
        id: 8,
        name: "Lenovo Yoga 9i Gen 8",
        category: "Convertible",
        description: "Diseño elegante con bordes redondeados y barra de sonido rotativa de Bowers & Wilkins. Un portátil convertible de lujo para el entretenimiento y la creación.",
        price: 5899900,
        image: "images/convertible.png",
        rating: 4.7,
        specs: {
            "Procesador": "Intel Core i7-1360P (12 Núcleos, hasta 5.0 GHz)",
            "Memoria RAM": "16 GB LPDDR5 5200MHz",
            "Almacenamiento": "1 TB SSD NVMe PCIe 4.0",
            "Tarjeta Gráfica": "Intel Iris Xe Graphics",
            "Pantalla": "14\" 4K (3840x2400) OLED 16:10 Táctil HDR500",
            "Batería": "75 Whrs"
        }
    }
];

// 2. APP STATE
let state = {
    cart: [],
    currentUser: null,
    currentFilter: "Todos",
    currentSearch: "",
    currentSort: "default"
};

// 3. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
    loadStateFromStorage();
    renderProducts();
    updateAuthUI();
    renderCart();
    setupEventListeners();
});

// Load cart & auth state from localStorage
function loadStateFromStorage() {
    const savedCart = localStorage.getItem("laptopia_cart");
    if (savedCart) {
        try {
            state.cart = JSON.parse(savedCart);
        } catch (e) {
            state.cart = [];
        }
    }

    const savedUser = localStorage.getItem("laptopia_user");
    if (savedUser) {
        try {
            state.currentUser = JSON.parse(savedUser);
        } catch (e) {
            state.currentUser = null;
        }
    }
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem("laptopia_cart", JSON.stringify(state.cart));
}

// Save user to localStorage
function saveUserToStorage() {
    if (state.currentUser) {
        localStorage.setItem("laptopia_user", JSON.stringify(state.currentUser));
    } else {
        localStorage.removeItem("laptopia_user");
    }
}

// 4. FORMAT PRICE
function formatPrice(value) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
}

// 5. TOAST NOTIFICATIONS
function showToast(message, type = 'info') {
    const container = document.getElementById("toast-container");
    if (!container) return;

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    // Choose icon based on type
    let iconSVG = '';
    if (type === 'success') {
        iconSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="toast-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
    } else if (type === 'warning') {
        iconSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="toast-icon"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
    } else {
        iconSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="toast-icon"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
    }

    toast.innerHTML = `
        ${iconSVG}
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    // Auto-remove toast after 4 seconds
    setTimeout(() => {
        toast.classList.add("removing");
        toast.addEventListener("transitionend", () => {
            toast.remove();
        });
    }, 4000);
}

// 6. MODAL CONTROL HELPER
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add("open");
        document.body.style.overflow = "hidden"; // Prevent body scroll
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("open");
        
        // Only re-enable scroll if no other modals/drawers are open
        const openModals = document.querySelectorAll(".modal.open, .cart-drawer.open");
        if (openModals.length === 0) {
            document.body.style.overflow = "";
        }
    }
}

// 7. RENDER PRODUCT CATALOG
function renderProducts() {
    const grid = document.getElementById("products-grid");
    const noResults = document.getElementById("no-results");
    if (!grid) return;

    // Filter products
    let filtered = PRODUCTS.filter(p => {
        const matchesCategory = state.currentFilter === "Todos" || p.category === state.currentFilter;
        
        const searchLower = state.currentSearch.toLowerCase();
        const matchesSearch = p.name.toLowerCase().includes(searchLower) ||
                              p.description.toLowerCase().includes(searchLower) ||
                              p.category.toLowerCase().includes(searchLower) ||
                              Object.values(p.specs).some(val => val.toLowerCase().includes(searchLower));
        
        return matchesCategory && matchesSearch;
    });

    // Sort products
    if (state.currentSort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (state.currentSort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (state.currentSort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // Clear grid
    grid.innerHTML = "";

    if (filtered.length === 0) {
        grid.classList.add("hidden");
        noResults.classList.remove("hidden");
        return;
    }

    grid.classList.remove("hidden");
    noResults.classList.add("hidden");

    // Render cards
    filtered.forEach(p => {
        const card = document.createElement("div");
        card.className = "product-card glassmorphism";
        card.innerHTML = `
            <div class="product-card-img-wrapper" onclick="openProductDetail(${p.id})">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                <span class="category-tag">${p.category}</span>
            </div>
            <div class="product-card-info">
                <div class="rating-row">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" class="star-icon"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span class="rating-val">${p.rating.toFixed(1)}</span>
                </div>
                <h3 class="product-card-title" onclick="openProductDetail(${p.id})">${p.name}</h3>
                <p class="product-card-desc" onclick="openProductDetail(${p.id})">${p.description}</p>
                
                <div class="specs-badges" onclick="openProductDetail(${p.id})">
                    <span class="spec-badge">${p.specs["Procesador"].split(' (')[0]}</span>
                    <span class="spec-badge">${p.specs["Memoria RAM"].split(' (')[0]}</span>
                    <span class="spec-badge">${p.specs["Tarjeta Gráfica"].split(' 1')[0].split(' 8')[0].split(' 1')[0]}</span>
                </div>
                
                <div class="product-card-footer">
                    <span class="product-card-price">${formatPrice(p.price)}</span>
                    <button class="btn-add-to-cart product-card-btn" data-id="${p.id}">
                        Añadir
                    </button>
                </div>
            </div>
        `;

        // Add to card triggers
        card.querySelectorAll(".product-card-img-wrapper, .product-card-title, .product-card-desc, .specs-badges").forEach(el => {
            el.style.cursor = "pointer";
        });

        grid.appendChild(card);
    });

    // Reattach listeners to new add-to-cart buttons
    grid.querySelectorAll(".btn-add-to-cart").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute("data-id"));
            addToCart(id);
        });
    });
}

// 8. PRODUCT DETAIL MODAL
function openProductDetail(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const detailContent = document.getElementById("product-detail-content");
    if (!detailContent) return;

    // Generate specs HTML
    let specsHTML = "";
    for (const [key, value] of Object.entries(product.specs)) {
        specsHTML += `
            <div class="detail-spec-item">
                <span class="spec-label">${key}</span>
                <span class="spec-value">${value}</span>
            </div>
        `;
    }

    detailContent.innerHTML = `
        <div class="detail-img-box">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <div class="detail-info-box">
            <span class="detail-category-tag">${product.category}</span>
            <h2 class="detail-title">${product.name}</h2>
            
            <div class="detail-rating">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" class="star-icon"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                <span class="rating-val"><strong>${product.rating.toFixed(1)}</strong> / 5.0 (Calificación del cliente)</span>
            </div>
            
            <div class="detail-price">${formatPrice(product.price)}</div>
            
            <p class="detail-desc">${product.description}</p>
            
            <div class="detail-specs-title">Especificaciones Técnicas</div>
            <div class="detail-specs-list">
                ${specsHTML}
            </div>
            
            <button class="btn btn-primary btn-lg" id="btn-detail-add-cart" data-id="${product.id}">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <span>Añadir al Carrito</span>
            </button>
        </div>
    `;

    // Add button listener
    const addBtn = detailContent.querySelector("#btn-detail-add-cart");
    addBtn.addEventListener("click", () => {
        addToCart(product.id);
        closeModal("product-modal");
    });

    openModal("product-modal");
}

// 9. CART BUSINESS LOGIC
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Check if already in cart
    const cartItem = state.cart.find(item => item.product.id === productId);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        state.cart.push({
            product: product,
            quantity: 1
        });
    }

    saveCartToStorage();
    renderCart();
    showToast(`"${product.name}" añadido al carrito`, "success");
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(item => item.product.id !== productId);
    saveCartToStorage();
    renderCart();
    showToast("Producto eliminado del carrito", "info");
}

function updateQuantity(productId, delta) {
    const cartItem = state.cart.find(item => item.product.id === productId);
    if (!cartItem) return;

    cartItem.quantity += delta;

    if (cartItem.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCartToStorage();
    renderCart();
}

function getCartCount() {
    return state.cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
    return state.cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
}

function renderCart() {
    const container = document.getElementById("cart-items-container");
    const badge = document.getElementById("cart-badge");
    const subtotalText = document.getElementById("cart-subtotal");
    const totalText = document.getElementById("cart-total");

    if (!container) return;

    // Update count badge
    const cartCount = getCartCount();
    badge.textContent = cartCount;
    badge.style.display = cartCount > 0 ? "flex" : "none";

    // Clear cart items
    container.innerHTML = "";

    if (state.cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty-message">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <h4>Tu carrito está vacío</h4>
                <p>Explora el catálogo y añade los mejores portátiles.</p>
            </div>
        `;
        subtotalText.textContent = formatPrice(0);
        totalText.textContent = formatPrice(0);
        return;
    }

    // Render cart item rows
    state.cart.forEach(item => {
        const itemRow = document.createElement("div");
        itemRow.className = "cart-item";
        itemRow.innerHTML = `
            <div class="cart-item-img">
                <img src="${item.product.image}" alt="${item.product.name}">
            </div>
            <div class="cart-item-details">
                <div>
                    <h4 class="cart-item-title">${item.product.name}</h4>
                    <span class="cart-item-price">${formatPrice(item.product.price)}</span>
                </div>
                <div class="cart-item-controls">
                    <div class="qty-controls">
                        <button class="qty-btn btn-qty-minus" data-id="${item.product.id}">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn btn-qty-plus" data-id="${item.product.id}">+</button>
                    </div>
                    <button class="btn-remove-item" data-id="${item.product.id}" aria-label="Eliminar producto">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
                    </button>
                </div>
            </div>
        `;

        container.appendChild(itemRow);
    });

    // Attach listeners
    container.querySelectorAll(".btn-qty-minus").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.getAttribute("data-id"));
            updateQuantity(id, -1);
        });
    });

    container.querySelectorAll(".btn-qty-plus").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.getAttribute("data-id"));
            updateQuantity(id, 1);
        });
    });

    container.querySelectorAll(".btn-remove-item").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = parseInt(btn.getAttribute("data-id"));
            removeFromCart(id);
        });
    });

    // Update totals
    const subtotal = getCartTotal();
    subtotalText.textContent = formatPrice(subtotal);
    totalText.textContent = formatPrice(subtotal);
}

// 10. AUTHENTICATION LOGIC (Mock)
function registerUser(name, email, password) {
    // Basic verification
    if (password.length < 6) {
        showToast("La contraseña debe tener al menos 6 caracteres", "warning");
        return false;
    }

    // Simulating database storage in localStorage for registered users
    const users = JSON.parse(localStorage.getItem("laptopia_registered_users") || "[]");
    
    // Check if user already exists
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        showToast("Este correo electrónico ya está registrado", "warning");
        return false;
    }

    const newUser = { name, email: email.toLowerCase(), password };
    users.push(newUser);
    localStorage.setItem("laptopia_registered_users", JSON.stringify(users));

    // Auto-login after registration
    state.currentUser = { name, email: email.toLowerCase() };
    saveUserToStorage();
    updateAuthUI();
    closeModal("login-modal");
    showToast(`Cuenta creada. ¡Bienvenido, ${name}!`, "success");
    return true;
}

function loginUser(email, password) {
    // 1. Check default admin/demo user first
    if (email.toLowerCase() === "demo@laptopia.com" && password === "demo123") {
        state.currentUser = { name: "Cliente Demo", email: "demo@laptopia.com" };
        saveUserToStorage();
        updateAuthUI();
        closeModal("login-modal");
        showToast("¡Sesión iniciada con éxito! (Usuario Demo)", "success");
        return true;
    }

    // 2. Check registered users list
    const users = JSON.parse(localStorage.getItem("laptopia_registered_users") || "[]");
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

    if (user) {
        state.currentUser = { name: user.name, email: user.email };
        saveUserToStorage();
        updateAuthUI();
        closeModal("login-modal");
        showToast(`¡Bienvenido de nuevo, ${user.name}!`, "success");
        return true;
    }

    showToast("Correo electrónico o contraseña incorrectos", "warning");
    return false;
}

function logoutUser() {
    state.currentUser = null;
    saveUserToStorage();
    updateAuthUI();
    showToast("Sesión cerrada", "info");
}

function updateAuthUI() {
    const authContainer = document.getElementById("auth-status-container");
    if (!authContainer) return;

    if (state.currentUser) {
        const initials = state.currentUser.name
            .split(" ")
            .map(n => n[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

        authContainer.innerHTML = `
            <div class="user-profile-badge">
                <div class="avatar-circle">${initials}</div>
                <div class="user-info-text">
                    <span class="user-name-label">${state.currentUser.name}</span>
                    <button class="btn-logout" id="btn-logout-action">Cerrar Sesión</button>
                </div>
            </div>
        `;

        document.getElementById("btn-logout-action").addEventListener("click", logoutUser);
    } else {
        authContainer.innerHTML = `
            <button id="btn-login-trigger" class="btn btn-secondary">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <span>Iniciar Sesión</span>
            </button>
        `;

        document.getElementById("btn-login-trigger").addEventListener("click", () => openModal("login-modal"));
    }
}

// 11. CHECKOUT LOGIC
function processCheckout(address, city, phone, payment) {
    if (state.cart.length === 0) {
        showToast("Tu carrito está vacío", "warning");
        return;
    }

    // Checkout requires user to be logged in
    if (!state.currentUser) {
        closeModal("checkout-modal");
        openModal("login-modal");
        showToast("Debes iniciar sesión para finalizar tu compra", "warning");
        return;
    }

    // Simulation of ordering process
    const orderId = "#LP" + Math.floor(100000 + Math.random() * 900000);
    const orderTotal = formatPrice(getCartTotal());

    // Update success stage layout
    document.getElementById("success-order-id").textContent = orderId;
    document.getElementById("success-order-total").textContent = orderTotal;

    // Toggle stages inside checkout modal
    document.getElementById("checkout-form-stage").classList.add("hidden");
    document.getElementById("checkout-success-stage").classList.remove("hidden");

    // Empty state cart
    state.cart = [];
    saveCartToStorage();
    renderCart();

    showToast("¡Pedido recibido con éxito!", "success");
}

// 12. EVENT LISTENERS SETUP
function setupEventListeners() {
    // Cart Drawer Toggle
    const cartDrawer = document.getElementById("cart-drawer");
    document.getElementById("btn-cart-trigger").addEventListener("click", () => {
        cartDrawer.classList.add("open");
        document.body.style.overflow = "hidden";
    });

    const closeCartElements = [
        document.getElementById("btn-close-cart"),
        document.getElementById("cart-drawer-overlay")
    ];
    closeCartElements.forEach(el => {
        el.addEventListener("click", () => {
            cartDrawer.classList.remove("open");
            const openModals = document.querySelectorAll(".modal.open");
            if (openModals.length === 0) {
                document.body.style.overflow = "";
            }
        });
    });

    // Login modal toggles & close
    const loginOverlay = document.getElementById("login-modal-overlay");
    const closeLogin = document.getElementById("btn-close-login");

    [loginOverlay, closeLogin].forEach(el => {
        el.addEventListener("click", () => closeModal("login-modal"));
    });

    // Tab toggles inside login modal
    const tabLogin = document.getElementById("tab-login");
    const tabRegister = document.getElementById("tab-register");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");

    tabLogin.addEventListener("click", () => {
        tabLogin.classList.add("active");
        tabRegister.classList.remove("active");
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
    });

    tabRegister.addEventListener("click", () => {
        tabRegister.classList.add("active");
        tabLogin.classList.remove("active");
        registerForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
    });

    // Form Submissions
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value;
        const pass = document.getElementById("login-password").value;
        loginUser(email, pass);
    });

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-name").value;
        const email = document.getElementById("reg-email").value;
        const pass = document.getElementById("reg-password").value;
        registerUser(name, email, pass);
    });

    // Product Modal Closes
    const productOverlay = document.getElementById("product-modal-overlay");
    const closeProduct = document.getElementById("btn-close-product");
    [productOverlay, closeProduct].forEach(el => {
        el.addEventListener("click", () => closeModal("product-modal"));
    });

    // Checkout modal trigger & closes
    const btnCheckout = document.getElementById("btn-checkout");
    const checkoutOverlay = document.getElementById("checkout-modal-overlay");
    const closeCheckout = document.getElementById("btn-close-checkout");

    btnCheckout.addEventListener("click", () => {
        if (state.cart.length === 0) {
            showToast("Añade productos antes de pagar", "warning");
            return;
        }

        if (!state.currentUser) {
            cartDrawer.classList.remove("open");
            openModal("login-modal");
            showToast("Inicia sesión para poder pagar", "warning");
            return;
        }

        // Reset stage toggles
        document.getElementById("checkout-form-stage").classList.remove("hidden");
        document.getElementById("checkout-success-stage").classList.add("hidden");
        document.getElementById("checkout-form").reset();

        cartDrawer.classList.remove("open");
        openModal("checkout-modal");
    });

    [checkoutOverlay, closeCheckout].forEach(el => {
        el.addEventListener("click", () => closeModal("checkout-modal"));
    });

    // Checkout Form Submit
    const checkoutForm = document.getElementById("checkout-form");
    checkoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const address = document.getElementById("checkout-address").value;
        const city = document.getElementById("checkout-city").value;
        const phone = document.getElementById("checkout-phone").value;
        const payment = document.getElementById("checkout-payment").value;
        processCheckout(address, city, phone, payment);
    });

    // Success close
    document.getElementById("btn-success-close").addEventListener("click", () => {
        closeModal("checkout-modal");
    });

    // Hero Action Buttons
    document.getElementById("hero-btn-gaming").addEventListener("click", (e) => {
        e.preventDefault();
        state.currentFilter = "Gaming";
        updateCategoryFilterActiveState("Gaming");
        renderProducts();
        document.getElementById("catalog-section").scrollIntoView();
    });

    // Categories Filters Buttons
    const filterContainer = document.getElementById("filter-categories");
    filterContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("filter-btn")) {
            const category = e.target.getAttribute("data-category");
            state.currentFilter = category;
            
            // Toggle active class
            filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
                btn.classList.remove("active");
            });
            e.target.classList.add("active");

            renderProducts();
        }
    });

    // Sort Select
    document.getElementById("sort-select").addEventListener("change", (e) => {
        state.currentSort = e.target.value;
        renderProducts();
    });

    // Search Input
    document.getElementById("search-input").addEventListener("input", (e) => {
        state.currentSearch = e.target.value;
        renderProducts();
    });

    // Reset filters
    document.getElementById("btn-reset-filters").addEventListener("click", () => {
        state.currentSearch = "";
        state.currentFilter = "Todos";
        state.currentSort = "default";
        
        // Reset inputs
        document.getElementById("search-input").value = "";
        document.getElementById("sort-select").value = "default";
        updateCategoryFilterActiveState("Todos");

        renderProducts();
    });

    // Footer Category Links
    document.querySelectorAll(".footer-cat-link").forEach(link => {
        link.addEventListener("click", (e) => {
            const cat = link.getAttribute("data-category");
            state.currentFilter = cat;
            updateCategoryFilterActiveState(cat);
            renderProducts();
        });
    });
}

// Utility to change active filter buttons visually
function updateCategoryFilterActiveState(category) {
    const filterContainer = document.getElementById("filter-categories");
    if (!filterContainer) return;

    filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
        if (btn.getAttribute("data-category") === category) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
}
