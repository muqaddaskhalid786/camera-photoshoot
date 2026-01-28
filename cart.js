// Cart JavaScript

// Product information for reference
const productInfo = {
    1: { name: 'Premium Headphones', price: 99.99, discount: 15 },
    2: { name: 'Wireless Mouse', price: 49.99, discount: 20 },
    3: { name: 'USB-C Cable', price: 19.99, discount: 10 },
    4: { name: 'Mechanical Keyboard', price: 129.99, discount: 25 },
    5: { name: 'Screen Protector', price: 29.99, discount: 30 },
    6: { name: 'Phone Stand', price: 14.99, discount: 12 },
    7: { name: 'Portable Power Bank', price: 39.99, discount: 18 },
    8: { name: 'USB Hub Adapter', price: 59.99, discount: 22 }
};

// Load and display cart
function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const emptyCartMessage = document.getElementById('emptyCartMessage');

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        emptyCartMessage.style.display = 'block';
        document.querySelector('.cart-summary').style.display = 'none';
        updateCartCount();
        return;
    }

    emptyCartMessage.style.display = 'none';
    document.querySelector('.cart-summary').style.display = 'block';

    cart.forEach((item, index) => {
        const itemTotal = (item.discountedPrice * item.quantity).toFixed(2);
        const cartItemHTML = `
            <div class="cart-item-card">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-name">${item.name}</h3>
                    <p class="cart-item-price">Price: <span>$${item.price.toFixed(2)}</span></p>
                    <p class="cart-item-discount">Discount: ${item.discount}% (-$${(item.price - item.discountedPrice).toFixed(2)})</p>
                    <p class="cart-item-subtotal">Final Price per Unit: $${item.discountedPrice.toFixed(2)}</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="qty-btn" onclick="decreaseQuantity(${index})">-</button>
                        <div class="qty-display">${item.quantity}</div>
                        <button class="qty-btn" onclick="increaseQuantity(${index})">+</button>
                    </div>
                    <div style="text-align: center;">
                        <p style="font-size: 0.85rem; color: #666; margin-bottom: 0.5rem;">Subtotal</p>
                        <p style="font-size: 1.1rem; font-weight: 700; color: #667eea;">$${itemTotal}</p>
                    </div>
                    <button class="btn-remove" onclick="removeFromCart(${index})">Remove</button>
                </div>
            </div>
        `;
        cartItemsContainer.innerHTML += cartItemHTML;
    });

    updateCartSummary();
    updateCartCount();
}

// Increase quantity
function increaseQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    showToast(`Quantity increased to ${cart[index].quantity}`);
}

// Decrease quantity
function decreaseQuantity(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCart();
        showToast(`Quantity decreased to ${cart[index].quantity}`);
    } else {
        showToast('Quantity cannot be less than 1');
    }
}

// Remove item from cart
function removeFromCart(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const removedItem = cart[index];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    showToast(`${removedItem.name} removed from cart`);
}

// Update cart summary
function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    let subtotal = 0;
    let totalDiscount = 0;

    cart.forEach(item => {
        const itemSubtotal = item.price * item.quantity;
        const itemDiscount = (item.price - item.discountedPrice) * item.quantity;
        subtotal += itemSubtotal;
        totalDiscount += itemDiscount;
    });

    const shipping = subtotal > 50 ? 0 : 10; // Free shipping for orders over $50
    const total = subtotal - totalDiscount + shipping;

    document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('totalDiscount').textContent = '-$' + totalDiscount.toFixed(2);
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2);
    document.getElementById('totalAmount').textContent = '$' + total.toFixed(2);
}

// Update cart count in navbar
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// Proceed to checkout
function proceedToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        showToast('Your cart is empty');
        return;
    }

    // You can add checkout logic here
    alert(`
    ========== CHECKOUT ==========
    
    Total Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}
    Total Amount: ${document.getElementById('totalAmount').textContent}
    
    Thank you for your order!
    
    This is a demo. In a real application, 
    you would be redirected to a payment gateway.
    
    =============================
    `);

    // Clear cart after checkout (optional)
    // localStorage.removeItem('cart');
    // loadCart();
}

// Show toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideUp 0.5s ease reverse forwards';
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 2500);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadCart();

    // Hamburger menu functionality
    const hamburger = document.querySelector('.hamburger');
    const mainNav = document.querySelector('.main-nav');

    if (hamburger && mainNav) {
        hamburger.addEventListener('click', () => {
            mainNav.classList.toggle('open');
        });
    }
});
