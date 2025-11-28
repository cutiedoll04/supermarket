// localStorage utilities and data management

// Initialize default products if storage is empty
function initializeDefaultProducts() {
    const existingProducts = getProducts();
    if (existingProducts.length === 0) {
        const defaultProducts = [
            {
                id: '1',
                name: 'Fresh Apples',
                category: 'Groceries',
                price: 2.99,
                image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
                description: 'Fresh red apples, 1lb'
            },
            {
                id: '2',
                name: 'Bananas',
                category: 'Groceries',
                price: 1.49,
                image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400',
                description: 'Fresh yellow bananas, 1lb'
            },
            {
                id: '3',
                name: 'Milk',
                category: 'Groceries',
                price: 3.49,
                image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
                description: 'Fresh whole milk, 1 gallon'
            },
            {
                id: '4',
                name: 'Bread',
                category: 'Groceries',
                price: 2.99,
                image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
                description: 'Fresh white bread loaf'
            },
            {
                id: '5',
                name: 'Eggs',
                category: 'Groceries',
                price: 4.99,
                image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
                description: 'Farm fresh eggs, 12 count'
            },
            {
                id: '6',
                name: 'Laptop',
                category: 'Electronics',
                price: 899.99,
                image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
                description: '15.6" Laptop, 8GB RAM, 256GB SSD'
            },
            {
                id: '7',
                name: 'Smartphone',
                category: 'Electronics',
                price: 699.99,
                image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
                description: '6.1" Smartphone, 128GB'
            },
            {
                id: '8',
                name: 'Headphones',
                category: 'Electronics',
                price: 79.99,
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
                description: 'Wireless Bluetooth headphones'
            },
            {
                id: '9',
                name: 'Coffee',
                category: 'Beverages',
                price: 8.99,
                image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400',
                description: 'Premium ground coffee, 12oz'
            },
            {
                id: '10',
                name: 'Orange Juice',
                category: 'Beverages',
                price: 4.49,
                image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400',
                description: 'Fresh squeezed orange juice, 64oz'
            },
            {
                id: '11',
                name: 'Water Bottles',
                category: 'Beverages',
                price: 5.99,
                image: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400',
                description: 'Pack of 24 water bottles'
            },
            {
                id: '12',
                name: 'Laundry Detergent',
                category: 'Household',
                price: 12.99,
                image: 'https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=400',
                description: 'Liquid laundry detergent, 100oz'
            },
            {
                id: '13',
                name: 'Paper Towels',
                category: 'Household',
                price: 8.99,
                image: 'https://images.unsplash.com/photo-1628177142987-4d64f0c4e0f0?w=400',
                description: 'Paper towels, 8 pack'
            },
            {
                id: '14',
                name: 'Toilet Paper',
                category: 'Household',
                price: 9.99,
                image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400',
                description: 'Toilet paper, 12 pack'
            },
            {
                id: '15',
                name: 'Chicken Breast',
                category: 'Groceries',
                price: 7.99,
                image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
                description: 'Fresh chicken breast, 1lb'
            }
        ];
        saveProducts(defaultProducts);
    }
}

// Product management functions
function getProducts() {
    const products = localStorage.getItem('supermarket_products');
    return products ? JSON.parse(products) : [];
}

function saveProducts(products) {
    localStorage.setItem('supermarket_products', JSON.stringify(products));
}

function addProduct(product) {
    const products = getProducts();
    product.id = Date.now().toString();
    products.push(product);
    saveProducts(products);
    return product;
}

function updateProduct(id, updatedProduct) {
    const products = getProducts();
    const index = products.findIndex(p => p.id === id);
    if (index !== -1) {
        products[index] = { ...updatedProduct, id };
        saveProducts(products);
        return products[index];
    }
    return null;
}

function deleteProduct(id) {
    const products = getProducts();
    const filtered = products.filter(p => p.id !== id);
    saveProducts(filtered);
    return filtered;
}

function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === id);
}

// Cart management functions
function getCart() {
    const cart = localStorage.getItem('supermarket_cart');
    return cart ? JSON.parse(cart) : [];
}

function saveCart(cart) {
    localStorage.setItem('supermarket_cart', JSON.stringify(cart));
}

function addToCart(productId, quantity = 1) {
    const cart = getCart();
    const existingItem = cart.find(item => item.productId === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ productId, quantity });
    }
    
    saveCart(cart);
    return cart;
}

function updateCartItem(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.productId === productId);
    
    if (item) {
        if (quantity <= 0) {
            return removeFromCart(productId);
        }
        item.quantity = quantity;
        saveCart(cart);
    }
    
    return cart;
}

function removeFromCart(productId) {
    const cart = getCart();
    const filtered = cart.filter(item => item.productId !== productId);
    saveCart(filtered);
    return filtered;
}

function clearCart() {
    saveCart([]);
}

function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Sales/Transaction management
function getSales() {
    const sales = localStorage.getItem('supermarket_sales');
    return sales ? JSON.parse(sales) : [];
}

function saveSales(sales) {
    localStorage.setItem('supermarket_sales', JSON.stringify(sales));
}

function addSale(transaction) {
    const sales = getSales();
    transaction.id = Date.now().toString();
    transaction.date = new Date().toISOString().split('T')[0];
    sales.push(transaction);
    saveSales(sales);
    return transaction;
}

function getSalesByMonth(year, month) {
    const sales = getSales();
    return sales.filter(sale => {
        const saleDate = new Date(sale.date);
        return saleDate.getFullYear() === year && saleDate.getMonth() === month;
    });
}

// Admin password management
function setAdminPassword(password) {
    localStorage.setItem('admin_password', password);
}

function getAdminPassword() {
    return localStorage.getItem('admin_password') || 'admin123'; // default password
}

function checkAdminPassword(password) {
    return password === getAdminPassword();
}

// Initialize on load
if (typeof window !== 'undefined') {
    initializeDefaultProducts();
    
    // Set default admin password if not set
    if (!localStorage.getItem('admin_password')) {
        setAdminPassword('admin123');
    }
}

