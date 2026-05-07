const products = [
    {
        id: 1,
        name: "Розовые розы Premium",
        category: "roses",
        price: 450000,
        oldPrice: 520000,
        image: "https://magicalflower.ru/image/cache/catalog/21pink40smrf/2-1266x1266.webp",
        description: "25 розовых роз премиум-класса из Эквадора. Нежный аромат и идеальные бутоны.",
        badge: "Хит"
    },
    {
        id: 2,
        name: "Красные розы Royal",
        category: "roses",
        price: 520000,
        image: "https://bigmishki.com.ua/wp-content/cache/thumb/5d/00b616899b85e5d_1000x1500_notrise.jpeg",
        description: "51 красная роза. Классический символ любви и страсти.",
        badge: "Популярное"
    },
    {
        id: 3,
        name: "Белые тюльпаны",
        category: "mono",
        price: 280000,
        image: "https://magicalflower.ru/image/cache/catalog/feb25/111/222/img8679-1000x1000.webp",
        description: "25 белых тюльпанов. Чистота и элегантность в каждом стебле."
    },
    {
        id: 4,
        name: "Красные розы с орхидеями ",
        category: "mixed",
        price: 380000,
        oldPrice: 450000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/4335/4335_1-1000x1000.webp",
        description: "Яркий микс из тюльпанов, нарциссов и гиацинтов. Весеннее настроение!",
        badge: "Скидка"
    },
    {
        id: 5,
        name: "Luxury Gold Collection",
        category: "premium",
        price: 890000,
        image: "https://themillionroses.com/cdn/shop/files/8_1a94e626-0062-4bf8-851d-53541a2b27f3.jpg?v=1753971493&width=2048",
        description: "Эксклюзивный букет из редких сортов роз с золотой упаковкой.",
        badge: "Premium"
    },
    {
        id: 6,
        name: "Пионы микс",
        category: "mixed",
        price: 650000,
        image: "https://bloomflowers.pl/wp-content/uploads/2021/06/img_0061.jpg",
        description: "Нежные пионы в пастельных тонах. Роскошь и утончённость."
    },
    {
        id: 7,
        name: "Орхидеи фаленопсис",
        category: "mono",
        price: 420000,
        image: "https://granpri-flowers.ru/wp-content/uploads/2025/04/IMG_1821.jpg",
        description: "Ветка белых орхидей. Долговечность и изысканность."
    },
    {
        id: 8,
        name: "Букет из синих роз ",
        category: "premium",
        price: 750000,
        image: "https://avatars.mds.yandex.net/get-mpic/4334326/2a00000192e70b4a6c6bb5079745d6c68bfd/orig",
        description: "Букет в оттенках заката: розовые, персиковые и коралловые розы.",
        badge: "New"
    },
    {
        id: 9,
        name: "Нежный микс из хризантем ",
        category: "mono",
        price: 320000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/7983/7983_1-1000x1000.webp",
        description: "Ароматная лаванда из Прованса. Успокаивающий аромат."
    },
    {
        id: 10,
        name: "Ромашки с гортензиями в букете",
        category: "premium",
        price: 950000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/7809/7809_1-1000x1000.webp",
        description: "Свадебный букет из белых пионов и роз. Ваша идеальная свадьба.",
        badge: "Premium"
    },
    {
        id: 11,
        name: "Хрустальная любовь ",
        category: "mixed",
        price: 240000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/519/519_2-1000x1000.webp",
        description: "Яркие герберы для солнечного настроения."
    },
    {
        id: 12,
        name: "Нежная радуга",
        category: "roses",
        price: 580000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/7709/7709_1-1000x1000.webp",
        description: "Редкие тёмно-бордовые розы. Загадочность и притягательность.",
        badge: "Эксклюзив"
    },
    {
        id: 13,
        name: "Французские белые розы ",
        category: "mono",
        price: 350000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/7785/7785_8-1000x1000.webp",
        description: "15 ярких подсолнухов. Солнце в каждом букете!"
    },
    {
        id: 14,
        name: "Небесный микс",
        category: "mixed",
        price: 420000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/7911/7911_5-3472x3472.webp",
        description: "Нежная эустома в розовых и белых тонах."
    },
    {
        id: 15,
        name: "Белые розы ",
        category: "premium",
        price: 1200000,
        image: "https://venusinfleurs.ru/image/cachewebp/catalog/product/764/764_1-1080x1080.webp",
        description: "Розы в золотой коробке. Максимальная роскошь и статус.",
        badge: "VIP"
    }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('royalBloomCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('royalBloomWishlist')) || [];
let currentFilter = 'all';
let currentReviewIndex = 0;

// ===== DOM ELEMENTS =====
const preloader = document.querySelector('.preloader');
const navbar = document.querySelector('.navbar');

// ===== PRELOADER =====
window.addEventListener('load', () => {
    const progress = document.querySelector('.preloader-progress');
    let width = 0;
    
    const interval = setInterval(() => {
        width += Math.random() * 30;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            setTimeout(() => {
                preloader.classList.add('hidden');
                initAnimations();
            }, 500);
        }
        progress.style.width = width + '%';
    }, 200);
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== GSAP ANIMATIONS =====
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero animations
    gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-title .line', {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        delay: 0.4,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-description', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.hero-buttons', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        delay: 1.2,
        ease: 'power3.out'
    });
    
    // Parallax hero image
    gsap.to('.hero-image', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });
    
    // Feature cards
    gsap.utils.toArray('.feature-card').forEach((card, i) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power3.out'
        });
    });
    
    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out'
        });
    });
    
    // About section
    gsap.from('.main-image', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });
    
    gsap.from('.secondary-image', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 70%',
            toggleActions: 'play none none reverse'
        },
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
    });
    
    gsap.from('.experience-badge', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 60%',
            toggleActions: 'play none none reverse'
        },
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'back.out(1.7)'
    });
    
    // Stats counter animation
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        gsap.to(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 85%',
                toggleActions: 'play none none reverse'
            },
            innerText: target,
            duration: 2,
            snap: { innerText: 1 },
            ease: 'power2.out'
        });
    });
    
    // Product cards - только Y анимация, без opacity
    gsap.from('.product-card', {
        scrollTrigger: {
            trigger: '.products-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        y: 60,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
    });
}

// ===== PRODUCTS RENDER =====
function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
    
    grid.innerHTML = filtered.map(product => `
        <div class="product-card" data-category="${product.category}">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            <button class="product-wishlist ${wishlist.includes(product.id) ? 'active' : ''}" 
                    onclick="toggleWishlistItem(${product.id}, event)">
                <i class="${wishlist.includes(product.id) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
            </button>
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="product-quick-view" onclick="openQuickView(${product.id})">
                    <i class="fa-solid fa-eye"></i>
                    Быстрый просмотр
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-footer">
                    <span class="product-price">
                        ${formatPrice(product.price)}
                        ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ''}
                    </span>
                    <button class="product-add" onclick="addToCart(${product.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const names = {
        roses: 'Розы',
        mixed: 'Микс',
        premium: 'Premium',
        mono: 'Монобукеты'
    };
    return names[category] || category;
}

function formatPrice(price) {
    return price.toLocaleString('ru-RU') + ' сум';
}

// ===== FILTER BUTTONS =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        
        // Простая смена без анимации
        renderProducts(currentFilter);
    });
});

// ===== CART FUNCTIONS =====
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    showToast('success', 'Добавлено в корзину', `${product.name} добавлен в вашу корзину`);
    
    // Animate cart icon
    const cartBtn = document.querySelector('.cart-btn');
    gsap.fromTo(cartBtn, 
        { scale: 1 },
        { scale: 1.3, duration: 0.2, yoyo: true, repeat: 1 }
    );
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('royalBloomCart', JSON.stringify(cart));
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    cartTotal.textContent = formatPrice(totalPrice);
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-basket-shopping"></i>
                <p>Корзина пуста</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">${formatPrice(item.price)}</p>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
}

// ===== WISHLIST FUNCTIONS =====
function toggleWishlistItem(productId, event) {
    if (event) event.stopPropagation();
    
    const index = wishlist.indexOf(productId);
    const product = products.find(p => p.id === productId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('info', 'Удалено из избранного', `${product.name} удалён из списка желаний`);
    } else {
        wishlist.push(productId);
        showToast('success', 'Добавлено в избранное', `${product.name} добавлен в список желаний`);
    }
    
    saveWishlist();
    updateWishlistUI();
    renderProducts(currentFilter);
}

function removeFromWishlist(productId) {
    wishlist = wishlist.filter(id => id !== productId);
    saveWishlist();
    updateWishlistUI();
    renderProducts(currentFilter);
}

function saveWishlist() {
    localStorage.setItem('royalBloomWishlist', JSON.stringify(wishlist));
}

function updateWishlistUI() {
    const wishlistCount = document.querySelector('.wishlist-count');
    const wishlistItems = document.getElementById('wishlistItems');
    
    wishlistCount.textContent = wishlist.length;
    
    if (wishlist.length === 0) {
        wishlistItems.innerHTML = `
            <div class="empty-wishlist">
                <i class="fa-regular fa-heart"></i>
                <p>Список желаний пуст</p>
            </div>
        `;
    } else {
        const wishlistProducts = products.filter(p => wishlist.includes(p.id));
        wishlistItems.innerHTML = wishlistProducts.map(product => `
            <div class="wishlist-item">
                <div class="wishlist-item-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="wishlist-item-details">
                    <h4 class="wishlist-item-title">${product.name}</h4>
                    <p class="wishlist-item-price">${formatPrice(product.price)}</p>
                </div>
                <button class="wishlist-item-remove" onclick="removeFromWishlist(${product.id})">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        `).join('');
    }
}

// ===== SIDEBAR TOGGLES =====
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function toggleWishlist() {
    const sidebar = document.getElementById('wishlistSidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

function toggleSearch() {
    const overlay = document.getElementById('searchOverlay');
    overlay.classList.toggle('active');
    if (overlay.classList.contains('active')) {
        setTimeout(() => document.getElementById('searchInput').focus(), 100);
    }
}

// ===== ИСПРАВЛЕННАЯ ФУНКЦИЯ ЗАКРЫТИЯ =====
function closeAllSidebars() {
    // Закрываем все сайдбары
    document.getElementById('cartSidebar').classList.remove('active');
    document.getElementById('wishlistSidebar').classList.remove('active');
    document.getElementById('searchOverlay').classList.remove('active');
    
    // Закрываем все модалки
    document.getElementById('quickViewModal').classList.remove('active');
    document.getElementById('checkoutModal').classList.remove('active');
    
    // Убираем оверлей
    const overlay = document.getElementById('overlay');
    if (overlay) {
        overlay.classList.remove('active');
    }
}

// ===== QUICK VIEW MODAL =====
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('quickViewModal');
    
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalCategory').textContent = getCategoryName(product.category);
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalPrice').textContent = formatPrice(product.price);
    document.getElementById('modalDescription').textContent = product.description;
    
    const addToCartBtn = document.getElementById('modalAddToCart');
    addToCartBtn.onclick = () => {
        addToCart(productId);
        closeQuickView();
    };
    
    const wishlistBtn = document.getElementById('modalAddToWishlist');
    wishlistBtn.innerHTML = `<i class="${wishlist.includes(productId) ? 'fa-solid' : 'fa-regular'} fa-heart"></i>`;
    wishlistBtn.onclick = () => toggleWishlistItem(productId);
    
    modal.classList.add('active');
    document.getElementById('overlay').classList.add('active');
}

function closeQuickView() {
    document.getElementById('quickViewModal').classList.remove('active');
    // Убираем оверлей при закрытии
    document.getElementById('overlay').classList.remove('active');
}

// ===== CHECKOUT MODAL =====
function openCheckout() {
    const modal = document.getElementById('checkoutModal');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    document.getElementById('checkoutItemsCount').textContent = totalItems + ' товаров';
    document.getElementById('checkoutTotal').textContent = formatPrice(totalPrice);
    
    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkoutDate').min = today;
    
    modal.classList.add('active');
    document.getElementById('cartSidebar').classList.remove('active');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
    // Убираем оверлей при закрытии
    document.getElementById('overlay').classList.remove('active');
}

// ===== SEARCH =====
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    const filtered = products.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.category.toLowerCase().includes(query)
    );
    
    if (filtered.length === 0) {
        searchResults.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center; padding: 40px;">Ничего не найдено</p>';
    } else {
        searchResults.innerHTML = filtered.map(product => `
            <div class="search-result-item" onclick="openQuickView(${product.id}); toggleSearch();">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <h4>${product.name}</h4>
                    <p>${formatPrice(product.price)}</p>
                </div>
            </div>
        `).join('');
    }
});

// ===== REVIEWS SLIDER =====
function moveReviews(direction) {
    const track = document.getElementById('reviewsTrack');
    const cards = track.querySelectorAll('.review-card');
    const cardWidth = cards[0].offsetWidth + 30;
    const maxIndex = Math.max(0, cards.length - Math.floor(track.parentElement.offsetWidth / cardWidth));
    
    currentReviewIndex += direction;
    
    if (currentReviewIndex < 0) currentReviewIndex = 0;
    if (currentReviewIndex > maxIndex) currentReviewIndex = maxIndex;
    
    track.style.transform = `translateX(-${currentReviewIndex * cardWidth}px)`;
    
    // Update dots
    document.querySelectorAll('.dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === currentReviewIndex);
    });
}

// Auto-slide reviews
setInterval(() => {
    const track = document.getElementById('reviewsTrack');
    if (!track) return;
    const cards = track.querySelectorAll('.review-card');
    const maxIndex = Math.max(0, cards.length - 1);
    
    if (currentReviewIndex < maxIndex) {
        moveReviews(1);
    } else {
        currentReviewIndex = -1;
        moveReviews(1);
    }
}, 5000);

// ===== TOAST NOTIFICATIONS =====
function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
        success: 'fa-check',
        error: 'fa-xmark',
        info: 'fa-info'
    };
    
    toast.innerHTML = `
        <div class="toast-icon">
            <i class="fa-solid ${icons[type]}"></i>
        </div>
        <div class="toast-content">
            <h4>${title}</h4>
            <p>${message}</p>
        </div>
    `;
    
    container.appendChild(toast);
    
    // Animate in
    requestAnimationFrame(() => {
        toast.classList.add('show');
    });
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== FORM SUBMISSIONS =====
document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('success', 'Заявка отправлена', 'Наш флорист свяжется с вами в ближайшее время');
    e.target.reset();
});

document.getElementById('checkoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('success', 'Заказ оформлен', 'Спасибо! Мы свяжемся для подтверждения');
    cart = [];
    saveCart();
    updateCartUI();
    closeCheckout();
    e.target.reset();
});

// ===== MOBILE MENU =====
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
}

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    updateWishlistUI();
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllSidebars();
    }
});