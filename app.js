// Enhanced BTS DISC 2.0 Restaurant Data with Disco Theme
const restaurantData = {
  "restaurantInfo": {
    "name": "BTS DISC 2.0",
    "subtitle": "Cafe • Restaurant • Disco • Banquet",
    "location": "Near Dinkar Golmbar", 
    "fullAddress": "3rd Floor, Chhavinath Complex, Dinkar Golambar, above V2 Retail, Dujra Diara, Patna, Bihar 800016",
    "hours": "Monday–Sunday: 11:30 AM–11:30 PM",
    "specialNote": "Hours might differ on Gandhi Jayanti",
    "phones": ["+91-8709170818", "+91-9471474547"],
    "email": "info@btsdisc2.com",
    "services": ["Restaurant & Dining", "Disco & Party Venue", "Birthday Celebrations", "Anniversary Functions", "Banquet Services", "Hookah Bar", "Live DJ & Music"],
    "specialties": ["North Indian Cuisine", "Party Venue", "Family Dining", "Corporate Events"]
  },
  "galleryImages": [
    {
      "id": 1,
      "category": "interior",
      "title": "RGB LED Bar Counter",
      "description": "Modern disco bar counter with purple RGB LED lighting",
      "image": "https://images.unsplash.com/photo-1571677208826-2bd87c6a7308?w=400&h=300&fit=crop"
    },
    {
      "id": 2,
      "category": "interior", 
      "title": "DJ Booth & Dance Floor",
      "description": "Elevated DJ platform with dynamic lighting and dance area",
      "image": "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop"
    },
    {
      "id": 3,
      "category": "dining",
      "title": "Restaurant Dining Area",
      "description": "Comfortable dining spaces with modern ambiance",
      "image": "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop"
    },
    {
      "id": 4,
      "category": "food",
      "title": "Appetizer Platter",
      "description": "Delicious starter combinations and finger foods",
      "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop"
    },
    {
      "id": 5,
      "category": "food",
      "title": "Main Course Specialties",
      "description": "Authentic North Indian cuisine and specialties",
      "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop"
    },
    {
      "id": 6,
      "category": "events",
      "title": "Birthday Party Setup",
      "description": "Special arrangements for birthday celebrations",
      "image": "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&h=300&fit=crop"
    },
    {
      "id": 7,
      "category": "food",
      "title": "Beverage Selection",
      "description": "Refreshing drinks and beverage options",
      "image": "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=400&h=300&fit=crop"
    },
    {
      "id": 8,
      "category": "events",
      "title": "Party Atmosphere",
      "description": "Vibrant party setup with DJ and lighting",
      "image": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop"
    }
  ],
  "reviews": [
    {
      "id": 1,
      "name": "Priya Sharma", 
      "rating": 5,
      "date": "2 weeks ago",
      "comment": "Amazing party atmosphere! The disco setup is incredible and food quality is excellent. Perfect for birthday celebrations!",
      "avatar": "PS"
    },
    {
      "id": 2,
      "name": "Rajesh Kumar",
      "rating": 4, 
      "date": "1 month ago",
      "comment": "Great ambiance for parties and good food. The DJ and lighting setup creates an amazing party vibe. Recommended for celebrations!",
      "avatar": "RK"
    },
    {
      "id": 3,
      "name": "Anjali Singh",
      "rating": 5,
      "date": "3 weeks ago", 
      "comment": "Best party venue in Patna! Celebrated my anniversary here - excellent food, great music, and wonderful service.",
      "avatar": "AS"
    },
    {
      "id": 4,
      "name": "Vikash Yadav",
      "rating": 4,
      "date": "1 week ago",
      "comment": "Awesome disco and restaurant combo. The neon lighting and DJ setup makes it perfect for weekend parties.",
      "avatar": "VY"
    },
    {
      "id": 5,
      "name": "Sunita Devi",
      "rating": 5,
      "date": "4 days ago",
      "comment": "Perfect venue for family functions and parties! Great food, amazing ambiance, and professional service.",
      "avatar": "SD"
    }
  ],
  "menuItems": {
    "starters": [
      {
        "id": 1,
        "name": "Paneer Tikka",
        "description": "Soft paneer cubes marinated in spices and grilled to perfection",
        "price": 180,
        "isVeg": true,
        "spiceLevel": 2,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=200&fit=crop"
      },
      {
        "id": 2, 
        "name": "Chicken Tikka",
        "description": "Tender chicken pieces marinated in yogurt and spices, grilled in tandoor",
        "price": 220,
        "isVeg": false,
        "spiceLevel": 3,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop"
      },
      {
        "id": 3,
        "name": "Veg Samosa (2 pcs)",
        "description": "Crispy pastry filled with spiced potatoes and peas",
        "price": 60,
        "isVeg": true,
        "spiceLevel": 1,
        "image": "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300&h=200&fit=crop"
      },
      {
        "id": 4,
        "name": "Chicken Wings (6 pcs)",
        "description": "Juicy chicken wings tossed in spicy sauce",
        "price": 200,
        "isVeg": false,
        "spiceLevel": 3,
        "image": "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=300&h=200&fit=crop"
      },
      {
        "id": 5,
        "name": "Chicken Lollipop",
        "description": "Tender chicken lollipops with special coating and sauce",
        "price": 180,
        "isVeg": false,
        "spiceLevel": 2,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=300&h=200&fit=crop"
      },
      {
        "id": 6,
        "name": "Paneer Pakoda",
        "description": "Crispy fried paneer fritters with mint chutney",
        "price": 140,
        "isVeg": true,
        "spiceLevel": 2,
        "image": "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300&h=200&fit=crop"
      }
    ],
    "mainCourse": [
      {
        "id": 11,
        "name": "Dal Makhani",
        "description": "Rich and creamy black lentils slow-cooked with butter and cream",
        "price": 160,
        "isVeg": true,
        "spiceLevel": 2,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=200&fit=crop"
      },
      {
        "id": 12,
        "name": "Butter Chicken",
        "description": "Tender chicken in rich tomato and cream gravy",
        "price": 280,
        "isVeg": false,
        "spiceLevel": 2,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=300&h=200&fit=crop"
      },
      {
        "id": 13,
        "name": "Paneer Butter Masala", 
        "description": "Soft paneer cubes in creamy tomato-based curry",
        "price": 220,
        "isVeg": true,
        "spiceLevel": 2,
        "image": "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=200&fit=crop"
      },
      {
        "id": 14,
        "name": "Chicken Biryani",
        "description": "Aromatic basmati rice cooked with spiced chicken and herbs",
        "price": 250,
        "isVeg": false,
        "spiceLevel": 3,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1563379091339-03246963d4d6?w=300&h=200&fit=crop"
      },
      {
        "id": 15,
        "name": "Veg Biryani",
        "description": "Fragrant rice cooked with mixed vegetables and aromatic spices",
        "price": 200,
        "isVeg": true,
        "spiceLevel": 2,
        "image": "https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=300&h=200&fit=crop"
      },
      {
        "id": 16,
        "name": "Chicken Curry",
        "description": "Traditional chicken curry with onion and tomato gravy",
        "price": 240,
        "isVeg": false,
        "spiceLevel": 3,
        "image": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop"
      }
    ],
    "drinks": [
      {
        "id": 21,
        "name": "Sweet Lassi",
        "description": "Traditional yogurt-based drink with sugar and cardamom",
        "price": 80,
        "isVeg": true,
        "spiceLevel": 0,
        "image": "https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=300&h=200&fit=crop"
      },
      {
        "id": 22,
        "name": "Fresh Lime Water",
        "description": "Refreshing lime water with mint and black salt",
        "price": 50,
        "isVeg": true,
        "spiceLevel": 0,
        "image": "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop"
      },
      {
        "id": 23,
        "name": "Mango Juice",
        "description": "Fresh mango juice made from ripe Alphonso mangoes",
        "price": 90,
        "isVeg": true,
        "spiceLevel": 0,
        "image": "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=300&h=200&fit=crop"
      },
      {
        "id": 24,
        "name": "Masala Tea",
        "description": "Traditional Indian tea with aromatic spices and milk",
        "price": 30,
        "isVeg": true,
        "spiceLevel": 1,
        "image": "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=300&h=200&fit=crop"
      },
      {
        "id": 25,
        "name": "Hookah (Various Flavors)",
        "description": "Premium hookah with apple, mint, strawberry and other flavors",
        "price": 500,
        "isVeg": true,
        "spiceLevel": 0,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1544568102-6b97b82e4f64?w=300&h=200&fit=crop"
      }
    ],
    "desserts": [
      {
        "id": 31,
        "name": "Gulab Jamun (2 pcs)",
        "description": "Soft milk dumplings in rose-flavored sugar syrup",
        "price": 80,
        "isVeg": true,
        "spiceLevel": 0,
        "popular": true,
        "image": "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=300&h=200&fit=crop"
      },
      {
        "id": 32,
        "name": "Rasgulla (3 pcs)",
        "description": "Spongy cottage cheese balls in cardamom-flavored sugar syrup",
        "price": 90,
        "isVeg": true,
        "spiceLevel": 0,
        "image": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=200&fit=crop"
      },
      {
        "id": 33,
        "name": "Kulfi",
        "description": "Traditional Indian ice cream with cardamom and pistachios",
        "price": 70,
        "isVeg": true,
        "spiceLevel": 0,
        "image": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=200&fit=crop"
      },
      {
        "id": 34,
        "name": "Gajar Halwa",
        "description": "Sweet carrot pudding with nuts, milk and ghee",
        "price": 120,
        "isVeg": true,
        "spiceLevel": 0,
        "image": "https://images.unsplash.com/photo-1606460960584-b55b9e39c0f1?w=300&h=200&fit=crop"
      }
    ]
  },
  "billFormat": {
    "header": {
      "businessName": "BTS DISC 2.0 RESTAURANT",
      "subtitle": "Cafe • Restaurant • Disco • Banquet",
      "address": "3rd Floor, Chhavinath Complex, Dinkar Golambar, Patna 800016",
      "phones": "+91-8709170818, +91-9471474547",
      "gstin": "10AAACT2727Q1ZH"
    },
    "charges": {
      "serviceCharge": 10,
      "cgst": 9,
      "sgst": 9,
      "deliveryChargeThreshold": 500,
      "deliveryCharge": 30
    }
  }
};

// Application State
let cart = [];
let currentFilter = 'all';
let displayedReviews = 3;
let deferredPrompt;
let allMenuItems = [];

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Flatten menu items for easier handling
    allMenuItems = [
        ...restaurantData.menuItems.starters,
        ...restaurantData.menuItems.mainCourse,
        ...restaurantData.menuItems.drinks,
        ...restaurantData.menuItems.desserts
    ];

    setupEventListeners();
    renderMenuItems(allMenuItems);
    renderReviews();
    renderGallery();
    setupScrollEffects();
    registerServiceWorker();
    setupPWA();
    updateCartDisplay();
}

function setupEventListeners() {
    // Navigation
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }
    
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', handleNavClick);
    });

    // Cart - Fixed cart functionality
    const cartBtn = document.getElementById('cart-btn');
    const cartClose = document.getElementById('cart-close');
    const cartOverlay = document.getElementById('cart-overlay');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openCart();
        });
    }
    
    if (cartClose) {
        cartClose.addEventListener('click', closeCart);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openBilling);
    }

    // Modal
    const billingClose = document.getElementById('billing-close');
    const modalOverlay = document.getElementById('modal-overlay');
    const printBill = document.getElementById('print-bill');
    const placeOrder = document.getElementById('place-order');
    const continueShopping = document.getElementById('continue-shopping');
    
    if (billingClose) {
        billingClose.addEventListener('click', closeBilling);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeBilling);
    }
    
    if (printBill) {
        printBill.addEventListener('click', printBill_Enhanced);
    }
    
    if (placeOrder) {
        placeOrder.addEventListener('click', handlePlaceOrder);
    }
    
    if (continueShopping) {
        continueShopping.addEventListener('click', closeBilling);
    }

    // Menu filters
    document.querySelectorAll('.menu-filter').forEach(filter => {
        filter.addEventListener('click', handleMenuFilter);
    });

    // Gallery filters
    document.querySelectorAll('.filter-btn').forEach(filter => {
        filter.addEventListener('click', handleGalleryFilter);
    });

    // Search
    const menuSearch = document.getElementById('menu-search');
    if (menuSearch) {
        menuSearch.addEventListener('input', handleMenuSearch);
    }

    // Load more reviews
    const loadMoreBtn = document.getElementById('load-more-reviews');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreReviews);
    }

    // Contact form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }

    // PWA Install
    const installBtn = document.getElementById('install-btn');
    if (installBtn) {
        installBtn.addEventListener('click', installPWA);
    }

    // Window events
    window.addEventListener('beforeinstallprompt', handleInstallPrompt);
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
}

// Navigation Functions
function toggleMobileMenu() {
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    if (navMenu && navToggle) {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    }
}

function handleNavClick(e) {
    e.preventDefault();
    const targetId = e.target.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        targetSection.scrollIntoView({
            behavior: 'smooth'
        });
    }

    // Close mobile menu
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    
    if (navMenu && navToggle) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    }

    // Update active nav link
    document.querySelectorAll('.nav__link').forEach(link => {
        link.classList.remove('active');
    });
    e.target.classList.add('active');
}

function handleScroll() {
    const header = document.getElementById('header');
    
    // Header scroll effect
    if (header) {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Update active navigation based on scroll position
    const sections = ['home', 'gallery', 'services', 'menu', 'reviews', 'about', 'contact'];
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
            const offsetTop = element.offsetTop;
            const offsetHeight = element.offsetHeight;

            if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
                document.querySelectorAll('.nav__link').forEach(link => {
                    link.classList.remove('active');
                });
                const activeLink = document.querySelector(`.nav__link[href="#${section}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        }
    });
}

function setupScrollEffects() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe animated elements
    document.querySelectorAll('.menu-item, .review-card, .gallery-item, .info-card, .service-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Menu Functions
function renderMenuItems(items) {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;
    
    menuGrid.innerHTML = '';

    items.forEach(item => {
        const menuItemElement = createMenuItemElement(item);
        menuGrid.appendChild(menuItemElement);
    });
}

function createMenuItemElement(item) {
    const menuItem = document.createElement('div');
    menuItem.className = 'menu-item';
    menuItem.setAttribute('data-category', getCategoryFromId(item.id));

    const popularBadge = item.popular ? '<span class="popular-badge">🔥 Popular</span>' : '';

    menuItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="menu-item-image" loading="lazy">
        <div class="menu-item-content">
            <div class="menu-item-header">
                <h3 class="menu-item-title">
                    <span class="veg-indicator ${item.isVeg ? 'veg' : 'non-veg'}"></span>
                    ${item.name}
                    ${popularBadge}
                </h3>
                <span class="menu-item-price">₹${item.price}</span>
            </div>
            <p class="menu-item-description">${item.description}</p>
            <div class="spice-level">
                ${generateSpiceLevel(item.spiceLevel)}
            </div>
            <div class="menu-item-actions">
                <div class="quantity-control">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span class="qty-display" id="qty-${item.id}">0</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="add-to-cart-btn neon-btn" onclick="addToCart(${item.id})">
                    Add to Cart
                </button>
            </div>
        </div>
    `;

    return menuItem;
}

function getCategoryFromId(id) {
    if (id >= 1 && id <= 10) return 'starters';
    if (id >= 11 && id <= 20) return 'mainCourse';
    if (id >= 21 && id <= 30) return 'drinks';
    if (id >= 31 && id <= 40) return 'desserts';
    return 'all';
}

function generateSpiceLevel(level) {
    let spiceHtml = '';
    for (let i = 1; i <= 3; i++) {
        spiceHtml += `<span class="spice ${i <= level ? 'active' : ''}">🌶️</span>`;
    }
    return spiceHtml;
}

function handleMenuFilter(e) {
    const filter = e.target.getAttribute('data-category');
    currentFilter = filter;

    // Update active filter
    document.querySelectorAll('.menu-filter').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    // Filter menu items
    const filteredItems = filter === 'all' 
        ? allMenuItems 
        : allMenuItems.filter(item => getCategoryFromId(item.id) === filter);

    renderMenuItems(filteredItems);
    updateCartQuantityDisplays();
}

function handleMenuSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredItems = allMenuItems.filter(item =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm)
    );

    renderMenuItems(filteredItems);
    updateCartQuantityDisplays();
}

// Cart Functions - Fixed
function addToCart(itemId) {
    const item = allMenuItems.find(i => i.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    updateCartDisplay();
    updateQuantityDisplay(itemId);
    showToast(`${item.name} added to cart!`, 'success');
}

function updateQuantity(itemId, change) {
    const qtyDisplay = document.getElementById(`qty-${itemId}`);
    if (!qtyDisplay) return;
    
    let currentQty = parseInt(qtyDisplay.textContent);
    let newQty = Math.max(0, currentQty + change);
    
    qtyDisplay.textContent = newQty;

    // Update cart
    const cartItem = cart.find(i => i.id === itemId);
    if (cartItem) {
        if (newQty === 0) {
            cart = cart.filter(i => i.id !== itemId);
        } else {
            cartItem.quantity = newQty;
        }
    } else if (newQty > 0) {
        const item = allMenuItems.find(i => i.id === itemId);
        if (item) {
            cart.push({
                ...item,
                quantity: newQty
            });
        }
    }

    updateCartDisplay();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
    updateQuantityDisplay(itemId);
    showToast('Item removed from cart', 'success');
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    if (totalItems === 0) {
        if (cartItems) {
            cartItems.innerHTML = '<div class="empty-cart"><p>Your cart is empty</p><p>Add some delicious items!</p></div>';
        }
        if (cartSummary) {
            cartSummary.innerHTML = '';
        }
        if (checkoutBtn) {
            checkoutBtn.disabled = true;
            checkoutBtn.textContent = 'Cart is Empty';
            checkoutBtn.style.opacity = '0.5';
            checkoutBtn.style.background = '#666';
        }
    } else {
        renderCartItems();
        renderCartSummary();
        if (checkoutBtn) {
            checkoutBtn.disabled = false;
            checkoutBtn.textContent = 'Proceed to Checkout';
            checkoutBtn.style.opacity = '1';
            checkoutBtn.style.background = 'linear-gradient(45deg, #FF1493, #8B00FF)';
        }
    }
}

function renderCartItems() {
    const cartItems = document.getElementById('cart-items');
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₹${item.price} × ${item.quantity}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="qty-btn" onclick="updateCartItemQuantity(${item.id}, -1)">-</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartItemQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });
}

function updateCartItemQuantity(itemId, change) {
    const cartItem = cart.find(i => i.id === itemId);
    if (!cartItem) return;

    const newQuantity = cartItem.quantity + change;
    
    if (newQuantity <= 0) {
        removeFromCart(itemId);
    } else {
        cartItem.quantity = newQuantity;
        updateCartDisplay();
        updateQuantityDisplay(itemId);
    }
}

function renderCartSummary() {
    const cartSummary = document.getElementById('cart-summary');
    if (!cartSummary) return;
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const serviceCharge = Math.round(subtotal * (restaurantData.billFormat.charges.serviceCharge / 100));
    const deliveryCharges = subtotal >= restaurantData.billFormat.charges.deliveryChargeThreshold ? 0 : restaurantData.billFormat.charges.deliveryCharge;
    const cgst = Math.round(subtotal * (restaurantData.billFormat.charges.cgst / 100));
    const sgst = Math.round(subtotal * (restaurantData.billFormat.charges.sgst / 100));
    const total = subtotal + serviceCharge + deliveryCharges + cgst + sgst;

    cartSummary.innerHTML = `
        <div class="summary-row">
            <span>Subtotal:</span>
            <span>₹${subtotal}</span>
        </div>
        <div class="summary-row">
            <span>Service Charge (${restaurantData.billFormat.charges.serviceCharge}%):</span>
            <span>₹${serviceCharge}</span>
        </div>
        <div class="summary-row">
            <span>CGST (${restaurantData.billFormat.charges.cgst}%):</span>
            <span>₹${cgst}</span>
        </div>
        <div class="summary-row">
            <span>SGST (${restaurantData.billFormat.charges.sgst}%):</span>
            <span>₹${sgst}</span>
        </div>
        <div class="summary-row">
            <span>Delivery:</span>
            <span>₹${deliveryCharges}</span>
        </div>
        <div class="summary-row total">
            <span>Total:</span>
            <span>₹${total}</span>
        </div>
    `;
}

function updateQuantityDisplay(itemId) {
    const qtyDisplay = document.getElementById(`qty-${itemId}`);
    if (qtyDisplay) {
        const cartItem = cart.find(i => i.id === itemId);
        qtyDisplay.textContent = cartItem ? cartItem.quantity : 0;
    }
}

function updateCartQuantityDisplays() {
    // Update all quantity displays after menu re-render
    setTimeout(() => {
        cart.forEach(item => {
            updateQuantityDisplay(item.id);
        });
    }, 100);
}

function openCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartSidebar) {
        cartSidebar.classList.add('open');
    }
    if (cartOverlay) {
        cartOverlay.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    
    if (cartSidebar) {
        cartSidebar.classList.remove('open');
    }
    if (cartOverlay) {
        cartOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';
}

// FIXED: Professional Billing & Print Functions
function openBilling() {
    if (cart.length === 0) {
        showToast('Please add items to cart first!', 'error');
        return;
    }

    const receipt = document.getElementById('receipt');
    if (receipt) {
        receipt.innerHTML = generateProfessionalReceipt();
    }
    
    const billingModal = document.getElementById('billing-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    
    if (billingModal) {
        billingModal.classList.add('active');
    }
    if (modalOverlay) {
        modalOverlay.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
}

function closeBilling() {
    const billingModal = document.getElementById('billing-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    
    if (billingModal) {
        billingModal.classList.remove('active');
    }
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';
}

function generateProfessionalReceipt() {
    const now = new Date();
    const orderId = 'BTS' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const serviceCharge = Math.round(subtotal * (restaurantData.billFormat.charges.serviceCharge / 100));
    const deliveryCharges = subtotal >= restaurantData.billFormat.charges.deliveryChargeThreshold ? 0 : restaurantData.billFormat.charges.deliveryCharge;
    const cgst = Math.round(subtotal * (restaurantData.billFormat.charges.cgst / 100));
    const sgst = Math.round(subtotal * (restaurantData.billFormat.charges.sgst / 100));
    const total = subtotal + serviceCharge + deliveryCharges + cgst + sgst;

    let itemsHtml = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        itemsHtml += `
            <div class="bill-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    });

    return `
        <div class="bill-header">
            <div class="bill-title">${restaurantData.billFormat.header.businessName}</div>
            <div class="bill-subtitle">${restaurantData.billFormat.header.subtitle}</div>
            <div class="bill-info">
                ${restaurantData.billFormat.header.address}<br>
                ${restaurantData.billFormat.header.phones}<br>
                GSTIN: ${restaurantData.billFormat.header.gstin}
            </div>
        </div>
        
        <div class="bill-separator"></div>
        
        <div class="bill-info">
            Date: ${now.toLocaleDateString('en-IN')}&nbsp;&nbsp;&nbsp;&nbsp;Time: ${now.toLocaleTimeString('en-IN')}<br>
            Order ID: ${orderId}<br>
            Table: 5&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Server: Staff
        </div>
        
        <div class="bill-separator"></div>
        
        <div class="bill-items">
            <div style="display: flex; justify-content: space-between; font-weight: bold; margin-bottom: 5px;">
                <span>ITEM DESCRIPTION</span>
                <span>AMOUNT</span>
            </div>
            <div class="bill-separator"></div>
            ${itemsHtml}
        </div>
        
        <div class="bill-separator"></div>
        
        <div class="bill-totals">
            <div class="bill-total">
                <span>Subtotal:</span>
                <span>₹${subtotal}</span>
            </div>
            <div class="bill-total">
                <span>Service Charge (${restaurantData.billFormat.charges.serviceCharge}%):</span>
                <span>₹${serviceCharge}</span>
            </div>
            <div class="bill-total">
                <span>CGST (${restaurantData.billFormat.charges.cgst}%):</span>
                <span>₹${cgst}</span>
            </div>
            <div class="bill-total">
                <span>SGST (${restaurantData.billFormat.charges.sgst}%):</span>
                <span>₹${sgst}</span>
            </div>
            <div class="bill-separator"></div>
            <div class="bill-total bill-grand-total">
                <span>GRAND TOTAL:</span>
                <span>₹${total}</span>
            </div>
        </div>
        
        <div class="bill-separator"></div>
        
        <div class="bill-info">
            Payment Mode: Cash/Card/UPI<br>
            Amount Paid: ₹${total}<br>
            Balance: ₹0.00
        </div>
        
        <div class="bill-footer">
            Thank you for dining with us!<br>
            Visit again for more great food!
        </div>
    `;
}

// FIXED: Enhanced Print Function with New Window Approach
function printBill_Enhanced() {
    if (cart.length === 0) {
        showToast('Cart is empty. Add items to print bill.', 'error');
        return;
    }
    
    // Generate clean bill content
    const billContent = generateCleanBillForPrint();
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank', 'width=600,height=800,menubar=no,toolbar=no,location=no,status=no,scrollbars=yes,resizable=yes');
    
    if (!printWindow) {
        // Fallback if popup is blocked
        showToast('Please allow popups to print the bill', 'error');
        return;
    }
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>BTS DISC 2.0 - Bill Receipt</title>
            <meta charset="UTF-8">
            <style>
                @page { 
                    margin: 0.5in; 
                    size: A4; 
                }
                
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                
                body { 
                    font-family: 'Courier New', monospace; 
                    font-size: 12px; 
                    line-height: 1.4;
                    color: black;
                    background: white;
                    padding: 20px;
                    max-width: 300px;
                    margin: 0 auto;
                }
                
                .bill-header { 
                    text-align: center; 
                    margin-bottom: 20px;
                    border-bottom: 2px solid black;
                    padding-bottom: 10px;
                }
                
                .bill-title {
                    font-size: 16px;
                    font-weight: bold;
                    margin-bottom: 5px;
                }
                
                .bill-subtitle {
                    font-size: 10px;
                    margin-bottom: 8px;
                }
                
                .bill-info {
                    font-size: 9px;
                    line-height: 1.3;
                    margin-bottom: 10px;
                }
                
                .bill-separator { 
                    border-top: 1px dashed black; 
                    margin: 10px 0; 
                }
                
                .bill-item { 
                    display: flex; 
                    justify-content: space-between;
                    margin-bottom: 3px;
                    font-size: 10px;
                }
                
                .bill-total { 
                    display: flex; 
                    justify-content: space-between;
                    margin-bottom: 3px;
                    font-size: 10px;
                }
                
                .bill-grand-total { 
                    font-weight: bold; 
                    font-size: 12px;
                    border-top: 2px solid black;
                    padding-top: 5px;
                    margin-top: 8px;
                }
                
                .bill-footer { 
                    text-align: center; 
                    margin-top: 15px;
                    font-size: 9px;
                    border-top: 2px solid black;
                    padding-top: 10px;
                }
                
                .items-header {
                    display: flex;
                    justify-content: space-between;
                    font-weight: bold;
                    margin-bottom: 5px;
                    font-size: 10px;
                }
            </style>
        </head>
        <body>
            ${billContent}
            <script>
                // Auto-print when window loads
                window.onload = function() {
                    setTimeout(function() {
                        window.print();
                        // Close window after printing or cancel
                        setTimeout(function() {
                            window.close();
                        }, 1000);
                    }, 500);
                };
                
                // Close window if print is cancelled
                window.onafterprint = function() {
                    window.close();
                };
            </script>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    showToast('Print dialog opened!', 'success');
}

function generateCleanBillForPrint() {
    const now = new Date();
    const orderId = 'BTS' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const serviceCharge = Math.round(subtotal * (restaurantData.billFormat.charges.serviceCharge / 100));
    const deliveryCharges = subtotal >= restaurantData.billFormat.charges.deliveryChargeThreshold ? 0 : restaurantData.billFormat.charges.deliveryCharge;
    const cgst = Math.round(subtotal * (restaurantData.billFormat.charges.cgst / 100));
    const sgst = Math.round(subtotal * (restaurantData.billFormat.charges.sgst / 100));
    const total = subtotal + serviceCharge + deliveryCharges + cgst + sgst;

    let itemsHtml = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        itemsHtml += `
            <div class="bill-item">
                <span>${item.name} x${item.quantity}</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    });

    return `
        <div class="bill-header">
            <div class="bill-title">BTS DISC 2.0 RESTAURANT</div>
            <div class="bill-subtitle">Cafe • Restaurant • Disco • Banquet</div>
            <div class="bill-info">
                3rd Floor, Chhavinath Complex, Dinkar Golambar<br>
                Patna, Bihar 800016<br>
                Phone: +91-8709170818, +91-9471474547
            </div>
        </div>
        
        <div class="bill-info">
            Date: ${now.toLocaleDateString('en-IN')} &nbsp;&nbsp; Time: ${now.toLocaleTimeString('en-IN')}<br>
            Order ID: ${orderId}
        </div>
        
        <div class="bill-separator"></div>
        
        <div class="items-header">
            <span>ITEM DETAILS:</span>
            <span>AMOUNT</span>
        </div>
        <div class="bill-separator"></div>
        
        ${itemsHtml}
        
        <div class="bill-separator"></div>
        
        <div class="bill-total">
            <span>Subtotal:</span>
            <span>₹${subtotal}</span>
        </div>
        <div class="bill-total">
            <span>Service Charge (10%):</span>
            <span>₹${serviceCharge}</span>
        </div>
        <div class="bill-total">
            <span>CGST (9%):</span>
            <span>₹${cgst}</span>
        </div>
        <div class="bill-total">
            <span>SGST (9%):</span>
            <span>₹${sgst}</span>
        </div>
        
        <div class="bill-total bill-grand-total">
            <span>GRAND TOTAL:</span>
            <span>₹${total}</span>
        </div>
        
        <div class="bill-footer">
            Thank you for dining with us!<br>
            Visit again for more great food!
        </div>
    `;
}

// Legacy print function (keep for compatibility but use enhanced version)
function printReceipt() {
    printBill_Enhanced();
}

function handlePlaceOrder() {
    showToast('Order placed successfully! We will contact you soon.', 'success');
    cart = [];
    updateCartDisplay();
    closeBilling();
    closeCart();
}

// Reviews Functions
function renderReviews() {
    const reviewsGrid = document.getElementById('reviews-grid');
    if (!reviewsGrid) return;
    
    const reviewsToShow = restaurantData.reviews.slice(0, displayedReviews);
    
    reviewsGrid.innerHTML = '';
    reviewsToShow.forEach(review => {
        const reviewElement = createReviewElement(review);
        reviewsGrid.appendChild(reviewElement);
    });

    const loadMoreBtn = document.getElementById('load-more-reviews');
    if (loadMoreBtn && displayedReviews >= restaurantData.reviews.length) {
        loadMoreBtn.style.display = 'none';
    }
}

function createReviewElement(review) {
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card neon-card';

    const starsHtml = generateStars(review.rating);

    reviewCard.innerHTML = `
        <div class="review-header">
            <div class="review-avatar">${review.avatar}</div>
            <div class="review-info">
                <h4>${review.name}</h4>
                <div class="review-date">${review.date}</div>
            </div>
        </div>
        <div class="review-rating">${starsHtml}</div>
        <p class="review-comment">${review.comment}</p>
    `;

    return reviewCard;
}

function generateStars(rating) {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            starsHtml += '<span class="star filled">★</span>';
        } else {
            starsHtml += '<span class="star">★</span>';
        }
    }
    return starsHtml;
}

function loadMoreReviews() {
    displayedReviews = Math.min(displayedReviews + 2, restaurantData.reviews.length);
    renderReviews();
}

// Gallery Functions - Fixed
function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) return;
    
    const galleryImages = restaurantData.galleryImages;
    
    galleryGrid.innerHTML = '';
    galleryImages.forEach(image => {
        const galleryItem = createGalleryItem(image);
        galleryGrid.appendChild(galleryItem);
    });
}

function createGalleryItem(image) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.setAttribute('data-category', image.category);

    galleryItem.innerHTML = `
        <img src="${image.image}" alt="${image.title}" loading="lazy" onerror="this.style.display='none'">
        <div class="gallery-overlay">
            <div class="gallery-caption">
                <strong>${image.title}</strong><br>
                ${image.description}
            </div>
        </div>
    `;

    galleryItem.addEventListener('click', () => {
        openLightbox(image);
    });

    return galleryItem;
}

function openLightbox(image) {
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        cursor: pointer;
        backdrop-filter: blur(5px);
    `;
    
    const container = document.createElement('div');
    container.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        text-align: center;
    `;
    
    const img = document.createElement('img');
    img.src = image.image;
    img.style.cssText = `
        max-width: 100%;
        max-height: 80vh;
        object-fit: contain;
        margin-bottom: 20px;
        border-radius: 10px;
        box-shadow: 0 0 30px rgba(255, 20, 147, 0.5);
    `;
    
    const caption = document.createElement('div');
    caption.style.cssText = `
        color: white;
        font-size: 18px;
        font-weight: bold;
        margin-bottom: 10px;
        text-shadow: 0 0 10px rgba(255, 20, 147, 0.8);
    `;
    caption.textContent = image.title;
    
    const description = document.createElement('div');
    description.style.cssText = `
        color: rgba(255, 255, 255, 0.8);
        font-size: 14px;
    `;
    description.textContent = image.description;
    
    container.appendChild(img);
    container.appendChild(caption);
    container.appendChild(description);
    lightbox.appendChild(container);
    document.body.appendChild(lightbox);
    
    lightbox.addEventListener('click', () => {
        document.body.removeChild(lightbox);
    });
}

function handleGalleryFilter(e) {
    const filter = e.target.getAttribute('data-filter');

    // Update active filter
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    e.target.classList.add('active');

    // Filter gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

// Form Handling
function handleContactForm(e) {
    e.preventDefault();
    showToast('Message sent successfully! We will get back to you soon.', 'success');
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.reset();
    }
}

// Toast Notifications
function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.style.cssText = `
        background: ${type === 'success' ? '#FF1493' : '#f44336'};
        color: white;
        padding: 12px 16px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3), 0 0 20px ${type === 'success' ? 'rgba(255, 20, 147, 0.5)' : 'rgba(244, 67, 54, 0.5)'};
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
        backdrop-filter: blur(10px);
        border: 1px solid ${type === 'success' ? 'rgba(255, 20, 147, 0.3)' : 'rgba(244, 67, 54, 0.3)'};
        margin-bottom: 8px;
    `;
    
    // Add slide-in animation
    const keyframes = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    
    if (!document.getElementById('toast-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'toast-styles';
        styleSheet.textContent = keyframes;
        document.head.appendChild(styleSheet);
    }
    
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (toastContainer.contains(toast)) {
                toastContainer.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// PWA Functions
function setupPWA() {
    // Check if PWA is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
        const installBtn = document.getElementById('install-btn');
        if (installBtn) {
            installBtn.style.display = 'none';
        }
    }
}

function handleInstallPrompt(e) {
    e.preventDefault();
    deferredPrompt = e;
    const installBtn = document.getElementById('install-btn');
    if (installBtn) {
        installBtn.classList.remove('hidden');
    }
}

function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                showToast('App installed successfully!', 'success');
            }
            deferredPrompt = null;
            const installBtn = document.getElementById('install-btn');
            if (installBtn) {
                installBtn.classList.add('hidden');
            }
        });
    }
}

// Service Worker Registration
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            const swCode = `
                const CACHE_NAME = 'bts-disc-v2';
                const urlsToCache = [
                    '/',
                    '/index.html',
                    '/style.css',
                    '/app.js'
                ];

                self.addEventListener('install', event => {
                    event.waitUntil(
                        caches.open(CACHE_NAME)
                            .then(cache => {
                                return cache.addAll(urlsToCache);
                            })
                    );
                });

                self.addEventListener('fetch', event => {
                    event.respondWith(
                        caches.match(event.request)
                            .then(response => {
                                if (response) {
                                    return response;
                                }
                                return fetch(event.request);
                            }
                        )
                    );
                });
            `;

            const blob = new Blob([swCode], { type: 'application/javascript' });
            const swUrl = URL.createObjectURL(blob);

            navigator.serviceWorker.register(swUrl)
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
}

// Network Status
function handleOnline() {
    const offlineBanner = document.getElementById('offline-banner');
    if (offlineBanner) {
        offlineBanner.classList.add('hidden');
    }
    showToast('You are back online!', 'success');
}

function handleOffline() {
    const offlineBanner = document.getElementById('offline-banner');
    if (offlineBanner) {
        offlineBanner.classList.remove('hidden');
    }
    showToast('You are offline. Some features may not work.', 'error');
}

// Make functions globally available
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.updateCartItemQuantity = updateCartItemQuantity;
window.removeFromCart = removeFromCart;