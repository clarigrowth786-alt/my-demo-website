/* ============================================
   MENU DATABASE
   ============================================ */

const menuItems = [
    // STARTERS
    {
        id: 1,
        name: 'Samosa Trio',
        category: 'starters',
        price: 350,
        description: 'Crispy pastry filled with spiced potatoes and peas',
        rating: 4.8,
        emoji: '🥟',
        badge: 'Popular'
    },
    {
        id: 2,
        name: 'Seekh Kebab',
        category: 'starters',
        price: 450,
        description: 'Minced meat kebab with aromatic spices',
        rating: 4.9,
        emoji: '🍢',
        badge: ''
    },
    {
        id: 3,
        name: 'Pakora Basket',
        category: 'starters',
        price: 380,
        description: 'Mixed vegetable fritters with mint chutney',
        rating: 4.7,
        emoji: '🍲',
        badge: ''
    },
    {
        id: 4,
        name: 'Spring Rolls',
        category: 'starters',
        price: 320,
        description: 'Crispy rolls with vegetables and shrimp',
        rating: 4.6,
        emoji: '🥢',
        badge: ''
    },
    {
        id: 5,
        name: 'Hummus & Pita',
        category: 'starters',
        price: 280,
        description: 'Creamy hummus served with warm pita bread',
        rating: 4.5,
        emoji: '🫘',
        badge: ''
    },
    {
        id: 6,
        name: 'Chicken Tenders',
        category: 'starters',
        price: 420,
        description: 'Golden fried chicken tenders with sauce',
        rating: 4.8,
        emoji: '🍗',
        badge: 'New'
    },
    {
        id: 7,
        name: 'Shrimp Tempura',
        category: 'starters',
        price: 520,
        description: 'Lightly battered and fried shrimp',
        rating: 4.9,
        emoji: '🍤',
        badge: 'Chef Special'
    },
    {
        id: 8,
        name: 'Cheese Naan',
        category: 'starters',
        price: 240,
        description: 'Soft naan with melted cheese',
        rating: 4.6,
        emoji: '🍞',
        badge: ''
    },

    // MAIN COURSE
    {
        id: 9,
        name: 'Biryani Royale',
        category: 'main',
        price: 580,
        description: 'Fragrant basmati rice with tender meat',
        rating: 4.9,
        emoji: '🍚',
        badge: 'Signature'
    },
    {
        id: 10,
        name: 'Butter Chicken',
        category: 'main',
        price: 520,
        description: 'Tender chicken in creamy tomato sauce',
        rating: 4.8,
        emoji: '🍛',
        badge: 'Popular'
    },
    {
        id: 11,
        name: 'Nihari Karachi',
        category: 'main',
        price: 480,
        description: 'Slow-cooked meat stew with rich spices',
        rating: 4.7,
        emoji: '🍲',
        badge: ''
    },
    {
        id: 12,
        name: 'Tikka Masala',
        category: 'main',
        price: 550,
        description: 'Marinated chicken in aromatic masala sauce',
        rating: 4.8,
        emoji: '🍗',
        badge: ''
    },
    {
        id: 13,
        name: 'Fish Amritsari',
        category: 'main',
        price: 680,
        description: 'Crispy battered fish with lemon wedges',
        rating: 4.9,
        emoji: '🐟',
        badge: 'Chef Special'
    },
    {
        id: 14,
        name: 'Karahi Chicken',
        category: 'main',
        price: 520,
        description: 'Spicy chicken cooked in traditional karahi',
        rating: 4.7,
        emoji: '🍛',
        badge: ''
    },
    {
        id: 15,
        name: 'Palak Paneer',
        category: 'main',
        price: 450,
        description: 'Cottage cheese in creamy spinach gravy',
        rating: 4.6,
        emoji: '🥬',
        badge: 'Vegetarian'
    },
    {
        id: 16,
        name: 'Rogan Josh',
        category: 'main',
        price: 580,
        description: 'Lamb cooked in aromatic spiced sauce',
        rating: 4.8,
        emoji: '🍖',
        badge: ''
    },

    // BBQ
    {
        id: 17,
        name: 'Tandoori Chicken',
        category: 'bbq',
        price: 450,
        description: 'Marinated chicken cooked in tandoor',
        rating: 4.9,
        emoji: '🍗',
        badge: 'Popular'
    },
    {
        id: 18,
        name: 'Shami Kebab',
        category: 'bbq',
        price: 380,
        description: 'Minced meat patties with lentils',
        rating: 4.7,
        emoji: '🍖',
        badge: ''
    },
    {
        id: 19,
        name: 'Grill Mix',
        category: 'bbq',
        price: 850,
        description: 'Assorted grilled meats for two',
        rating: 4.9,
        emoji: '🔥',
        badge: 'Chef Special'
    },
    {
        id: 20,
        name: 'Lula Kebab',
        category: 'bbq',
        price: 420,
        description: 'Spiced ground meat kebab',
        rating: 4.8,
        emoji: '🍢',
        badge: ''
    },
    {
        id: 21,
        name: 'Tandoori Fish',
        category: 'bbq',
        price: 680,
        description: 'Fresh fish marinated and tandoor-grilled',
        rating: 4.9,
        emoji: '🐟',
        badge: 'Signature'
    },
    {
        id: 22,
        name: 'Grilled Shrimp',
        category: 'bbq',
        price: 720,
        description: 'Succulent shrimp with garlic butter',
        rating: 4.8,
        emoji: '🍤',
        badge: ''
    },
    {
        id: 23,
        name: 'Chapli Kebab',
        category: 'bbq',
        price: 380,
        description: 'Peshawar-style meat kebab',
        rating: 4.7,
        emoji: '🍖',
        badge: ''
    },
    {
        id: 24,
        name: 'Lamb Tikka',
        category: 'bbq',
        price: 680,
        description: 'Tender lamb pieces marinated in yogurt',
        rating: 4.9,
        emoji: '🍖',
        badge: 'Chef Special'
    },

    // FAST FOOD
    {
        id: 25,
        name: 'Royal Burger',
        category: 'fastfood',
        price: 320,
        description: 'Juicy patty with fresh vegetables',
        rating: 4.8,
        emoji: '🍔',
        badge: 'Popular'
    },
    {
        id: 26,
        name: 'Chicken Biryani Bowl',
        category: 'fastfood',
        price: 380,
        description: 'Quick biryani served in a bowl',
        rating: 4.7,
        emoji: '🍚',
        badge: ''
    },
    {
        id: 27,
        name: 'Falafel Wrap',
        category: 'fastfood',
        price: 280,
        description: 'Crispy falafel in soft wrap',
        rating: 4.6,
        emoji: '🌯',
        badge: ''
    },
    {
        id: 28,
        name: 'Chicken Shawarma',
        category: 'fastfood',
        price: 350,
        description: 'Spiced chicken in pita bread',
        rating: 4.8,
        emoji: '🌮',
        badge: ''
    },
    {
        id: 29,
        name: 'Crispy Fries',
        category: 'fastfood',
        price: 180,
        description: 'Golden crispy french fries',
        rating: 4.5,
        emoji: '🍟',
        badge: ''
    },
    {
        id: 30,
        name: 'Fried Chicken Combo',
        category: 'fastfood',
        price: 420,
        description: 'Chicken pieces with sides',
        rating: 4.7,
        emoji: '🍗',
        badge: 'Combo'
    },
    {
        id: 31,
        name: 'Pizza Margherita',
        category: 'fastfood',
        price: 450,
        description: 'Classic pizza with tomato and cheese',
        rating: 4.6,
        emoji: '🍕',
        badge: 'New'
    },
    {
        id: 32,
        name: 'Grilled Sandwich',
        category: 'fastfood',
        price: 280,
        description: 'Toasted sandwich with cheese',
        rating: 4.5,
        emoji: '🥪',
        badge: ''
    },

    // DESSERTS
    {
        id: 33,
        name: 'Gulab Jamun',
        category: 'desserts',
        price: 220,
        description: 'Sweet milk solids in syrup',
        rating: 4.8,
        emoji: '🍮',
        badge: 'Classic'
    },
    {
        id: 34,
        name: 'Kheer',
        category: 'desserts',
        price: 240,
        description: 'Rice pudding with nuts and cardamom',
        rating: 4.7,
        emoji: '🥛',
        badge: ''
    },
    {
        id: 35,
        name: 'Chocolate Cake',
        category: 'desserts',
        price: 320,
        description: 'Rich chocolate cake with ganache',
        rating: 4.9,
        emoji: '����',
        badge: 'Chef Special'
    },
    {
        id: 36,
        name: 'Jalebi',
        category: 'desserts',
        price: 200,
        description: 'Crispy spirals in sweet syrup',
        rating: 4.6,
        emoji: '🍲',
        badge: ''
    },
    {
        id: 37,
        name: 'Ice Cream Sundae',
        category: 'desserts',
        price: 280,
        description: 'Vanilla ice cream with toppings',
        rating: 4.8,
        emoji: '🍨',
        badge: ''
    },
    {
        id: 38,
        name: 'Flan',
        category: 'desserts',
        price: 260,
        description: 'Smooth custard with caramel',
        rating: 4.7,
        emoji: '🍮',
        badge: ''
    },
    {
        id: 39,
        name: 'Mango Lassi',
        category: 'desserts',
        price: 180,
        description: 'Creamy mango yogurt drink',
        rating: 4.5,
        emoji: '🥤',
        badge: ''
    },
    {
        id: 40,
        name: 'Brownies',
        category: 'desserts',
        price: 240,
        description: 'Fudgy chocolate brownies',
        rating: 4.8,
        emoji: '🍫',
        badge: ''
    },

    // DRINKS
    {
        id: 41,
        name: 'Mango Shake',
        category: 'drinks',
        price: 200,
        description: 'Fresh mango blended smoothly',
        rating: 4.8,
        emoji: '🥤',
        badge: 'Popular'
    },
    {
        id: 42,
        name: 'Lassi',
        category: 'drinks',
        price: 160,
        description: 'Traditional yogurt drink',
        rating: 4.6,
        emoji: '🥛',
        badge: ''
    },
    {
        id: 43,
        name: 'Lemonade',
        category: 'drinks',
        price: 140,
        description: 'Fresh lemon with mint',
        rating: 4.5,
        emoji: '🍋',
        badge: ''
    },
    {
        id: 44,
        name: 'Iced Tea',
        category: 'drinks',
        price: 180,
        description: 'Chilled tea with lemon',
        rating: 4.4,
        emoji: '🫖',
        badge: ''
    },
    {
        id: 45,
        name: 'Strawberry Smoothie',
        category: 'drinks',
        price: 220,
        description: 'Blended strawberries with yogurt',
        rating: 4.7,
        emoji: '🍓',
        badge: ''
    },
    {
        id: 46,
        name: 'Coffee',
        category: 'drinks',
        price: 150,
        description: 'Freshly brewed premium coffee',
        rating: 4.7,
        emoji: '☕',
        badge: ''
    },
    {
        id: 47,
        name: 'Chai',
        category: 'drinks',
        price: 120,
        description: 'Traditional spiced tea',
        rating: 4.6,
        emoji: '🫖',
        badge: ''
    },
    {
        id: 48,
        name: 'Soft Drink',
        category: 'drinks',
        price: 100,
        description: 'Chilled carbonated beverage',
        rating: 4.3,
        emoji: '🥤',
        badge: ''
    }
];

const testimonials = [
    {
        name: 'Ahmed Khan',
        role: 'Food Blogger',
        text: 'RoyalBite offers an exceptional dining experience. The flavors are authentic and the service is impeccable!',
        rating: 5
    },
    {
        name: 'Fatima Ali',
        role: 'Restaurant Critic',
        text: 'Best fine dining restaurant in Karachi. The ambiance and food quality are simply outstanding!',
        rating: 5
    },
    {
        name: 'Hassan Raza',
        role: 'Customer',
        text: 'Highly recommended! Every dish is a masterpiece. This is where I celebrate all my special occasions.',
        rating: 5
    },
    {
        name: 'Ayesha Khan',
        role: 'Event Planner',
        text: 'Perfect venue for celebrations. The staff is professional and the food is absolutely delicious!',
        rating: 5
    }
];

/* ============================================
   STATE MANAGEMENT
   ============================================ */

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentFilter = 'all';

/* ============================================
   INITIALIZATION
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Hide loader
    setTimeout(() => {
        document.getElementById('loader').style.display = 'none';
    }, 2000);

    // Load menu
    displayMenu(menuItems);
    loadSpecialItems();
    loadGallery();
    loadTestimonials();
    updateBadges();
    setupNavbar();
    setupEventListeners();
});

/* ============================================
   NAVBAR
   ============================================ */

function setupNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            updateActiveLink(this);
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function updateActiveLink(element) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    element.classList.add('active');
}

/* ============================================
   MENU FUNCTIONS
   ============================================ */

function displayMenu(items) {
    const grid = document.getElementById('foodGrid');
    grid.innerHTML = '';

    items.forEach(item => {
        grid.appendChild(createFoodCard(item));
    });
}

function createFoodCard(item) {
    const card = document.createElement('div');
    card.className = 'food-card';
    card.innerHTML = `
        <div class="food-image">
            ${item.emoji}
            ${item.badge ? `<div class="food-badge">${item.badge}</div>` : ''}
        </div>
        <div class="food-body">
            <div class="food-category">${item.category.toUpperCase()}</div>
            <div class="food-name">${item.name}</div>
            <div class="food-description">${item.description}</div>
            <div class="food-rating">
                <span class="stars">★★★★★</span>
                <span>${item.rating}</span>
            </div>
            <div class="food-price">Rs. ${item.price}</div>
            <div class="food-actions">
                <button class="action-btn" onclick="addToCart(${item.id})">
                    🛒 Order
                </button>
                <button class="action-btn favorite ${favorites.includes(item.id) ? 'active' : ''}" 
                    onclick="toggleFavorite(${item.id}, event)">
                    ❤️
                </button>
            </div>
        </div>
    `;
    return card;
}

function filterMenu(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter items
    if (category === 'all') {
        displayMenu(menuItems);
    } else {
        const filtered = menuItems.filter(item => item.category === category);
        displayMenu(filtered);
    }
}

function searchMenu() {
    const query = document.getElementById('menuSearch').value.toLowerCase();
    if (!query) {
        displayMenu(menuItems);
        return;
    }

    const filtered = menuItems.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
    );

    if (filtered.length === 0) {
        document.getElementById('foodGrid').innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No items found</p>';
        return;
    }

    displayMenu(filtered);
}

/* ============================================
   SPECIAL ITEMS
   ============================================ */

function loadSpecialItems() {
    const specials = menuItems.filter(item => 
        item.badge === 'Chef Special' || item.badge === 'Signature'
    ).slice(0, 4);

    const grid = document.getElementById('specialGrid');
    grid.innerHTML = '';

    specials.forEach(item => {
        const card = document.createElement('div');
        card.className = 'food-card special-card';
        card.innerHTML = `
            <div class="food-image">${item.emoji}</div>
            <div class="food-body">
                <div class="food-category">${item.category}</div>
                <div class="food-name">${item.name}</div>
                <div class="food-description">${item.description}</div>
                <div class="food-price">Rs. ${item.price}</div>
            </div>
        `;
        grid.appendChild(card);
    });
}

/* ============================================
   GALLERY
   ============================================ */

function loadGallery() {
    const gallery = [
        '🍛', '🍗', '🍲', '🍖', '🐟', '🍤',
        '🍕', '🌮', '🥗', '🍰', '🥘', '🍜'
    ];

    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = '';

    gallery.forEach((emoji, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <div style="width: 100%; height: 100%; background: linear-gradient(135deg, #c41e3a 0%, #a01a2a 100%); 
                         display: flex; align-items: center; justify-content: center; font-size: 3rem;">
                ${emoji}
            </div>
            <div class="gallery-zoom">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        item.addEventListener('click', () => openLightbox(emoji));
        grid.appendChild(item);
    });
}

function openLightbox(image) {
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightboxImg');
    
    // For emoji, we'll create a data URL
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'linear-gradient(135deg, #c41e3a 0%, #a01a2a 100%)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = 'bold 300px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(image, canvas.width / 2, canvas.height / 2);
    
    img.src = canvas.toDataURL();
    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

/* ============================================
   TESTIMONIALS
   ============================================ */

function loadTestimonials() {
    const carousel = document.getElementById('testimonialsCarousel');
    carousel.innerHTML = '';

    testimonials.forEach(testimonial => {
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <div class="testimonial-rating">${'★'.repeat(testimonial.rating)}</div>
            <div class="testimonial-text">"${testimonial.text}"</div>
            <div class="testimonial-author">${testimonial.name}</div>
            <div class="testimonial-role">${testimonial.role}</div>
        `;
        carousel.appendChild(card);
    });

    // Load dots
    const dots = document.getElementById('carouselDots');
    dots.innerHTML = '';
    testimonials.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => {
            document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
            dot.classList.add('active');
        };
        dots.appendChild(dot);
    });
}

/* ============================================
   CART FUNCTIONS
   ============================================ */

function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(c => c.id === itemId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateBadges();
    showNotification(`${item.name} added to cart!`);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateBadges();
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cartItems');
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        document.getElementById('cartTotal').textContent = 'Rs. 0';
        return;
    }

    cartItems.innerHTML = '';
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div>Rs. ${item.price} x ${item.quantity}</div>
            </div>
            <button onclick="removeFromCart(${item.id})" style="background: #c41e3a; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;">Remove</button>
        `;
        cartItems.appendChild(div);
    });

    document.getElementById('cartTotal').textContent = `Rs. ${total}`;
}

function toggleCart() {
    const modal = document.getElementById('cartModal');
    modal.classList.toggle('active');
    updateCartDisplay();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty');
        return;
    }

    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Order placed! Total: Rs. ${total}\n\nThank you for your order!`);
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateBadges();
    toggleCart();
}

/* ============================================
   FAVORITES FUNCTIONS
   ============================================ */

function toggleFavorite(itemId, event) {
    event.stopPropagation();
    
    const index = favorites.indexOf(itemId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(itemId);
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
    updateBadges();

    // Update button appearance
    const buttons = document.querySelectorAll('.action-btn.favorite');
    buttons.forEach(btn => {
        const btnItemId = parseInt(btn.getAttribute('onclick').match(/\d+/)[0]);
        if (btnItemId === itemId) {
            btn.classList.toggle('active');
        }
    });
}

function toggleFavorites() {
    const modal = document.getElementById('favoritesModal');
    modal.classList.toggle('active');
    updateFavoritesDisplay();
}

function updateFavoritesDisplay() {
    const list = document.getElementById('favoritesList');

    if (favorites.length === 0) {
        list.innerHTML = '<p>No favorites yet</p>';
        return;
    }

    list.innerHTML = '';
    favorites.forEach(favId => {  // Fixed: removed space in parameter name
        const item = menuItems.find(i => i.id === favId);
        const div = document.createElement('div');
        div.className = 'favorite-item';
        div.innerHTML = `
            <div class="favorite-item-info">
                <div class="favorite-item-name">${item.name}</div>
                <div>Rs. ${item.price}</div>
            </div>
            <button onclick="addToCart(${item.id})" class="btn btn-primary" style="padding: 8px 16px;">Order</button>
        `;
        list.appendChild(div);
    });
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

function updateBadges() {
    document.getElementById('cartBadge').textContent = cart.length;
    document.getElementById('favBadge').textContent = favorites.length;
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function handleReservation(event) {
    event.preventDefault();
    alert('Reservation confirmed! We will contact you shortly.');
    event.target.reset();
}

function subscribe() {
    const email = document.getElementById('newsletterEmail').value;
    if (!email) {
        alert('Please enter your email');
        return;
    }
    alert('Thank you for subscribing!');
    document.getElementById('newsletterEmail').value = '';
}

function showNotification(message) {
    // Simple notification
    console.log(message);
    // You can enhance this with a toast notification library
}

/* ============================================
   EVENT LISTENERS
   ============================================ */

function setupEventListeners() {
    document.getElementById('menuSearch').addEventListener('keyup', searchMenu);
    
    // Search input on home
    const homeSearch = document.getElementById('homeSearchInput');
    if (homeSearch) {
        homeSearch.addEventListener('keyup', searchMenu);
    }
}