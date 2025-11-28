// Main customer shopping page functionality

let currentCategory = 'All';
let searchQuery = '';

// Initialize page
function initializePage() {
    loadCategories();
    displayProducts();
    setupEventListeners();
    updateCartDisplay();
}

// Load categories from products
function loadCategories() {
    const products = getProducts();
    const categories = ['All', ...new Set(products.map(p => p.category))];
    const categoryButtons = document.getElementById('categoryButtons');
    
    if (categoryButtons) {
        categoryButtons.innerHTML = categories.map(category => `
            <button class="category-btn ${category === currentCategory ? 'active' : ''}" 
                    data-category="${category}">
                ${category}
            </button>
        `).join('');
        
        // Add event listeners to category buttons
        categoryButtons.querySelectorAll('.category-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentCategory = btn.dataset.category;
                loadCategories(); // Reload to update active state
                displayProducts();
            });
        });
    }
}

// Display products
function displayProducts() {
    const products = getProducts();
    const productsGrid = document.getElementById('productsGrid');
    const noProducts = document.getElementById('noProducts');
    
    // Filter products
    let filteredProducts = products;
    
    // Filter by category
    if (currentCategory !== 'All') {
        filteredProducts = filteredProducts.filter(p => p.category === currentCategory);
    }
    
    // Filter by search query
    if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filteredProducts = filteredProducts.filter(p => 
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    }
    
    // Display products or no products message
    if (filteredProducts.length === 0) {
        if (productsGrid) productsGrid.style.display = 'none';
        if (noProducts) noProducts.style.display = 'block';
    } else {
        if (productsGrid) productsGrid.style.display = 'grid';
        if (noProducts) noProducts.style.display = 'none';
        
        if (productsGrid) {
            productsGrid.innerHTML = filteredProducts.map(product => `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}" class="product-image" 
                         onerror="this.src='https://via.placeholder.com/400?text=No+Image'">
                    <div class="product-info">
                        <div class="product-name">${product.name}</div>
                        <div class="product-category">${product.category}</div>
                        <div class="product-price">$${product.price.toFixed(2)}</div>
                        <button class="add-to-cart-btn" onclick="addItemToCart('${product.id}')">
                            <i class="fas fa-cart-plus"></i>
                            Add to Cart
                        </button>
                    </div>
                </div>
            `).join('');
        }
    }
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            displayProducts();
        });
    }
    
    // Cart sidebar toggle
    const cartBtn = document.getElementById('cartBtn');
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.getElementById('closeCart');
    
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            if (cartSidebar) cartSidebar.classList.add('active');
            if (cartOverlay) cartOverlay.classList.add('active');
        });
    }
    
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', closeCart);
    }
    
    if (cartOverlay) {
        cartOverlay.addEventListener('click', closeCart);
    }
    
    // Clear cart button
    const clearCartBtn = document.getElementById('clearCartBtn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCartItems);
    }
    
    // Register cart update callback
    onCartUpdate(() => {
        // Cart display is updated automatically by cart.js
    });
}

// Close cart sidebar
function closeCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    
    if (cartSidebar) cartSidebar.classList.remove('active');
    if (cartOverlay) cartOverlay.classList.remove('active');
}

// Initialize on page load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializePage);
}

