// Cart management functionality

let cartUpdateCallbacks = [];

// Register callback for cart updates
function onCartUpdate(callback) {
    cartUpdateCallbacks.push(callback);
}

// Notify all callbacks of cart update
function notifyCartUpdate() {
    cartUpdateCallbacks.forEach(callback => callback());
}

// Get cart with product details
function getCartWithProducts() {
    const cart = getCart();
    const products = getProducts();
    
    return cart.map(cartItem => {
        const product = products.find(p => p.id === cartItem.productId);
        if (product) {
            return {
                ...cartItem,
                product: product
            };
        }
        return null;
    }).filter(item => item !== null);
}

// Calculate cart totals
function calculateCartTotals() {
    const cartItems = getCartWithProducts();
    const subtotal = cartItems.reduce((sum, item) => {
        return sum + (item.product.price * item.quantity);
    }, 0);
    
    const tax = subtotal * 0.10; // 10% tax
    const total = subtotal + tax;
    
    return {
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2),
        total: total.toFixed(2),
        itemCount: getCartItemCount()
    };
}

// Update cart display
function updateCartDisplay() {
    const cartItems = getCartWithProducts();
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const totals = calculateCartTotals();
    
    // Update cart count
    if (cartCount) {
        cartCount.textContent = totals.itemCount;
    }
    
    // Update cart items
    if (cartItemsContainer) {
        if (cartItems.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = cartItems.map(item => `
                <div class="cart-item">
                    <img src="${item.product.image}" alt="${item.product.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.product.name}</div>
                        <div class="cart-item-price">$${item.product.price.toFixed(2)} each</div>
                        <div class="cart-item-controls">
                            <button class="quantity-btn" onclick="decreaseQuantity('${item.productId}')">
                                <i class="fas fa-minus"></i>
                            </button>
                            <input type="number" class="quantity-input" value="${item.quantity}" 
                                   min="1" onchange="updateQuantity('${item.productId}', this.value)">
                            <button class="quantity-btn" onclick="increaseQuantity('${item.productId}')">
                                <i class="fas fa-plus"></i>
                            </button>
                            <button class="remove-item-btn" onclick="removeCartItem('${item.productId}')">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Update totals
    const subtotalEl = document.getElementById('cartSubtotal');
    const taxEl = document.getElementById('cartTax');
    const totalEl = document.getElementById('cartTotal');
    
    if (subtotalEl) subtotalEl.textContent = `$${totals.subtotal}`;
    if (taxEl) taxEl.textContent = `$${totals.tax}`;
    if (totalEl) totalEl.textContent = `$${totals.total}`;
    
    notifyCartUpdate();
}

// Add item to cart
function addItemToCart(productId) {
    addToCart(productId, 1);
    updateCartDisplay();
    
    // Show feedback
    const product = getProductById(productId);
    if (product) {
        showNotification(`${product.name} added to cart!`);
    }
}

// Increase quantity
function increaseQuantity(productId) {
    const cart = getCart();
    const item = cart.find(item => item.productId === productId);
    if (item) {
        updateCartItem(productId, item.quantity + 1);
        updateCartDisplay();
    }
}

// Decrease quantity
function decreaseQuantity(productId) {
    const cart = getCart();
    const item = cart.find(item => item.productId === productId);
    if (item && item.quantity > 1) {
        updateCartItem(productId, item.quantity - 1);
        updateCartDisplay();
    }
}

// Update quantity
function updateQuantity(productId, quantity) {
    const qty = parseInt(quantity);
    if (qty > 0) {
        updateCartItem(productId, qty);
        updateCartDisplay();
    }
}

// Remove item from cart
function removeCartItem(productId) {
    const product = getProductById(productId);
    removeFromCart(productId);
    updateCartDisplay();
    
    if (product) {
        showNotification(`${product.name} removed from cart`);
    }
}

// Clear cart
function clearCartItems() {
    if (confirm('Are you sure you want to clear your cart?')) {
        clearCart();
        updateCartDisplay();
        showNotification('Cart cleared');
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success-color);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Initialize cart display on page load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        updateCartDisplay();
    });
}

// Make functions globally available
if (typeof window !== 'undefined') {
    window.addItemToCart = addItemToCart;
    window.increaseQuantity = increaseQuantity;
    window.decreaseQuantity = decreaseQuantity;
    window.updateQuantity = updateQuantity;
    window.removeCartItem = removeCartItem;
    window.clearCartItems = clearCartItems;
    window.getCartWithProducts = getCartWithProducts;
    window.calculateCartTotals = calculateCartTotals;
}

