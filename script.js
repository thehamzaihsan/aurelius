// Product Data
const products = [
    {
        id: 1,
        name: "Solitaire Gold Ring",
        category: "rings",
        price: 2499,
        icon: "💍",
        description: "Elegant solitaire diamond ring in 18K gold"
    },
    {
        id: 2,
        name: "Pearl Pendant",
        category: "necklaces",
        price: 1899,
        icon: "👑",
        description: "Luxurious south sea pearl pendant"
    },
    {
        id: 3,
        name: "Diamond Studs",
        category: "earrings",
        price: 1299,
        icon: "✨",
        description: "Classic diamond stud earrings"
    },
    {
        id: 4,
        name: "Gold Bracelet",
        category: "bracelets",
        price: 1599,
        icon: "🌟",
        description: "Contemporary gold link bracelet"
    },
    {
        id: 5,
        name: "Rose Gold Ring",
        category: "rings",
        price: 1799,
        icon: "💍",
        description: "Modern rose gold statement ring"
    },
    {
        id: 6,
        name: "Tennis Bracelet",
        category: "bracelets",
        price: 2199,
        icon: "💎",
        description: "Brilliant diamond tennis bracelet"
    },
    {
        id: 7,
        name: "Emerald Necklace",
        category: "necklaces",
        price: 2899,
        icon: "👑",
        description: "Stunning emerald and diamond necklace"
    },
    {
        id: 8,
        name: "Drop Earrings",
        category: "earrings",
        price: 899,
        icon: "✨",
        description: "Delicate gold drop earrings"
    }
];

let cart = [];
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all');
    setupEventListeners();
    loadCart();
});

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.getAttribute('data-filter');
            renderProducts(filter);
            currentFilter = filter;
        });
    });

    // Cart icon
    document.querySelector('.cart-icon').addEventListener('click', openCart);

    // Modal close button
    document.querySelector('.close').addEventListener('click', closeCart);

    // Form submission
    document.querySelector('.contact-form').addEventListener('submit', handleContactSubmit);

    // CTA Button
    document.querySelector('.cta-button').addEventListener('click', () => {
        document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
    });

    // Modal click outside
    window.addEventListener('click', (e) => {
        const modal = document.getElementById('cartModal');
        if (e.target === modal) {
            closeCart();
        }
    });
}

// Render Products
function renderProducts(filter) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">${product.icon}</div>
        <div class="product-info">
            <div class="product-category">${product.category}</div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-footer">
                <span class="product-price">$${product.price.toLocaleString()}</span>
                <button class="add-to-cart" onclick="addToCart(${product.id})">Add</button>
            </div>
        </div>
    `;
    return card;
}

// Cart Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(p => p.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(p => p.id !== productId);
    saveCart();
    renderCart();
    updateCartCount();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        renderCart();
    }
}

function saveCart() {
    localStorage.setItem('aureliusCart', JSON.stringify(cart));
}

function loadCart() {
    const saved = localStorage.getItem('aureliusCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelector('.cart-icon').textContent = `🛒 Cart (${count})`;
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #999;">Your cart is empty</p>';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong><br>
                $${item.price.toLocaleString()} x 
                <input type="number" min="1" value="${item.quantity}" 
                       style="width: 50px; padding: 0.3rem;" 
                       onchange="updateQuantity(${item.id}, this.value)">
            </div>
            <div>
                <strong>$${(item.price * item.quantity).toLocaleString()}</strong>
                <button onclick="removeFromCart(${item.id})" 
                        style="margin-left: 1rem; padding: 0.3rem 0.8rem; 
                               background: #f0f0f0; border: none; cursor: pointer;
                               border-radius: 4px;">Remove</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total.toLocaleString();
}

function openCart() {
    renderCart();
    document.getElementById('cartModal').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

// Contact Form
function handleContactSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    
    // Simulate form submission
    console.log('Contact form submitted:', {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    });

    showNotification('Thank you! We\'ll get back to you soon.');
    e.target.reset();
}

// Notifications
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: #d4af37;
        color: #2c2c2c;
        padding: 1rem 1.5rem;
        border-radius: 50px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
