// Product Data
const products = {
    1: {
        id: 1,
        name: 'Premium Headphones',
        price: 99.99,
        discount: 15,
        intro: 'Crystal clear sound quality with noise cancellation technology',
        image: 'https://via.placeholder.com/280x280?text=Product+1',
        review: '⭐⭐⭐⭐⭐ (4.8/5 - 120 reviews)',
        feedback: 'Customers love the sound quality and durability!'
    },
    2: {
        id: 2,
        name: 'Wireless Mouse',
        price: 49.99,
        discount: 20,
        intro: 'Smooth precision tracking with extended battery life',
        image: 'https://via.placeholder.com/280x280?text=Product+2',
        review: '⭐⭐⭐⭐⭐ (4.9/5 - 95 reviews)',
        feedback: 'Best precision mouse for work and gaming!'
    },
    3: {
        id: 3,
        name: 'USB-C Cable',
        price: 19.99,
        discount: 10,
        intro: 'Fast charging and data transfer technology',
        image: 'https://via.placeholder.com/280x280?text=Product+3',
        review: '⭐⭐⭐⭐ (4.6/5 - 87 reviews)',
        feedback: 'Durable cable that lasts for years!'
    },
    4: {
        id: 4,
        name: 'Mechanical Keyboard',
        price: 129.99,
        discount: 25,
        intro: 'RGB lighting with mechanical switches for gaming',
        image: 'https://via.placeholder.com/280x280?text=Product+4',
        review: '⭐⭐⭐⭐⭐ (4.9/5 - 156 reviews)',
        feedback: 'Perfect for gamers and professionals!'
    },
    5: {
        id: 5,
        name: 'Screen Protector',
        price: 29.99,
        discount: 30,
        intro: 'Tempered glass protection for all screen sizes',
        image: 'https://via.placeholder.com/280x280?text=Product+5',
        review: '⭐⭐⭐⭐ (4.7/5 - 112 reviews)',
        feedback: 'Great protection without affecting screen clarity!'
    },
    6: {
        id: 6,
        name: 'Phone Stand',
        price: 14.99,
        discount: 12,
        intro: 'Adjustable stand for all smartphone sizes',
        image: 'https://via.placeholder.com/280x280?text=Product+6',
        review: '⭐⭐⭐⭐ (4.5/5 - 78 reviews)',
        feedback: 'Lightweight and portable for everyday use!'
    },
    7: {
        id: 7,
        name: 'Portable Power Bank',
        price: 39.99,
        discount: 18,
        intro: '20000mAh capacity with fast charging support',
        image: 'https://via.placeholder.com/280x280?text=Product+7',
        review: '⭐⭐⭐⭐⭐ (4.8/5 - 203 reviews)',
        feedback: 'Reliable power bank for travel and outdoor activities!'
    },
    8: {
        id: 8,
        name: 'USB Hub Adapter',
        price: 59.99,
        discount: 22,
        intro: '7-in-1 multi-port adapter with USB 3.0 support',
        image: 'https://via.placeholder.com/280x280?text=Product+8',
        review: '⭐⭐⭐⭐⭐ (4.7/5 - 134 reviews)',
        feedback: 'Essential gadget for modern computers!'
    }
};

// Increment quantity
function incrementQty(button) {
    const input = button.previousElementSibling;
    input.value = parseInt(input.value) + 1;
    updatePrice(button);
}

// Decrement quantity
function decrementQty(button) {
    const input = button.nextElementSibling;
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
        updatePrice(button);
    }
}

// Update price based on quantity
function updatePrice(element) {
    const card = element.closest('.product-card');
    const priceElement = card.querySelector('.price');
    const discountElement = card.querySelector('.discount');
    const qtyInput = card.querySelector('.qty-value');
    const finalAmountElement = card.querySelector('.final-amount');
    
    if (!priceElement || !discountElement || !qtyInput || !finalAmountElement) return;
    
    const basePrice = parseFloat(priceElement.textContent);
    const discountPercent = parseInt(discountElement.textContent);
    const quantity = parseInt(qtyInput.value);
    
    const discountedPrice = basePrice * (1 - discountPercent / 100);
    const finalPrice = (discountedPrice * quantity).toFixed(2);
    
    finalAmountElement.textContent = '$' + finalPrice;
}

// Add to cart
function addToCart(productId) {
    const product = products[productId];
    const card = document.querySelector(`[data-product-id="${productId}"]`);
    const quantity = parseInt(card.querySelector('.qty-value').value);
    const priceElement = card.querySelector('.price');
    const discountElement = card.querySelector('.discount');
    
    const basePrice = parseFloat(priceElement.textContent);
    const discountPercent = parseInt(discountElement.textContent);
    const discountedPrice = basePrice * (1 - discountPercent / 100);
    
    // Get existing cart or create new
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already in cart
    const existingProduct = cart.find(item => item.id === productId);
    
    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: basePrice,
            discount: discountPercent,
            discountedPrice: discountedPrice,
            quantity: quantity,
            image: product.image
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show toast notification
    showToast(`${product.name} added to cart! Quantity: ${quantity}`);
    
    // Reset quantity
    card.querySelector('.qty-value').value = 1;
    updatePrice(card.querySelector('.qty-value'));
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.5s ease forwards';
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 2500);
}

// Update cart count
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// Show product details (modal)
function showDetails(productId) {
    const product = products[productId];
    alert(`
    ${product.name}
    
    Price: $${product.price}
    Discount: ${product.discount}%
    Final Price: $${(product.price * (1 - product.discount / 100)).toFixed(2)}
    
    Description: ${product.intro}
    
    ${product.review}
    
    Feedback: ${product.feedback}
    `);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initializeAllPrices();
    
    // Hamburger menu functionality
    const hamburger = document.querySelector('.hamburger');
    const mainNav = document.querySelector('.main-nav');
    
    if (hamburger && mainNav) {
        hamburger.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }
});

// Initialize all prices
function initializeAllPrices() {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        updatePrice(card.querySelector('.qty-value'));
    });
}
