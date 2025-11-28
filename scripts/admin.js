// Admin dashboard functionality

let isAuthenticated = false;
let editingProductId = null;

// Initialize admin page
function initializeAdmin() {
    checkAuthStatus();
    setupEventListeners();
}

// Check authentication status
function checkAuthStatus() {
    const loginScreen = document.getElementById('loginScreen');
    const adminDashboard = document.getElementById('adminDashboard');
    
    // Check if user is authenticated (stored in sessionStorage for this session)
    const authStatus = sessionStorage.getItem('admin_authenticated');
    
    if (authStatus === 'true') {
        isAuthenticated = true;
        if (loginScreen) loginScreen.style.display = 'none';
        if (adminDashboard) adminDashboard.style.display = 'block';
        loadProductsTable();
        initializeSalesReport();
    } else {
        isAuthenticated = false;
        if (loginScreen) loginScreen.style.display = 'flex';
        if (adminDashboard) adminDashboard.style.display = 'none';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    // Logout button
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Tab switching
    const tabButtons = document.querySelectorAll('.tab-btn');
    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            switchTab(tab);
        });
    });
    
    // Product management
    const addProductBtn = document.getElementById('addProductBtn');
    const productForm = document.getElementById('productForm');
    const closeModalBtn = document.getElementById('closeModal');
    const cancelProductBtn = document.getElementById('cancelProductBtn');
    
    if (addProductBtn) {
        addProductBtn.addEventListener('click', () => openProductModal());
    }
    
    if (productForm) {
        productForm.addEventListener('submit', handleProductSubmit);
    }
    
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeProductModal);
    }
    
    if (cancelProductBtn) {
        cancelProductBtn.addEventListener('click', closeProductModal);
    }
    
    // Sales report
    const generateReportBtn = document.getElementById('generateReportBtn');
    const printReportBtn = document.getElementById('printReportBtn');
    
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateSalesReport);
    }
    
    if (printReportBtn) {
        printReportBtn.addEventListener('click', printSalesReport);
    }
}

// Handle login
function handleLogin(e) {
    e.preventDefault();
    const passwordInput = document.getElementById('adminPassword');
    const errorMessage = document.getElementById('loginError');
    
    if (passwordInput) {
        const password = passwordInput.value;
        
        if (checkAdminPassword(password)) {
            sessionStorage.setItem('admin_authenticated', 'true');
            passwordInput.value = '';
            if (errorMessage) errorMessage.textContent = '';
            checkAuthStatus();
        } else {
            if (errorMessage) {
                errorMessage.textContent = 'Incorrect password. Please try again.';
            }
            passwordInput.value = '';
        }
    }
}

// Handle logout
function handleLogout() {
    sessionStorage.removeItem('admin_authenticated');
    checkAuthStatus();
}

// Switch tabs
function switchTab(tabName) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabButtons.forEach(btn => {
        if (btn.dataset.tab === tabName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    tabContents.forEach(content => {
        if (content.id === `${tabName}Tab`) {
            content.classList.add('active');
        } else {
            content.classList.remove('active');
        }
    });
}

// Product Management Functions
function openProductModal(productId = null) {
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('modalTitle');
    const productForm = document.getElementById('productForm');
    
    editingProductId = productId;
    
    if (modal) {
        if (productId) {
            // Edit mode
            const product = getProductById(productId);
            if (product && modalTitle) {
                modalTitle.textContent = 'Edit Product';
            }
            if (product && productForm) {
                document.getElementById('productId').value = product.id;
                document.getElementById('productName').value = product.name;
                document.getElementById('productCategory').value = product.category;
                document.getElementById('productPrice').value = product.price;
                document.getElementById('productImage').value = product.image;
                document.getElementById('productDescription').value = product.description || '';
            }
        } else {
            // Add mode
            if (modalTitle) {
                modalTitle.textContent = 'Add Product';
            }
            if (productForm) {
                productForm.reset();
                document.getElementById('productId').value = '';
            }
        }
        
        modal.classList.add('active');
    }
}

function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('active');
        editingProductId = null;
        const productForm = document.getElementById('productForm');
        if (productForm) {
            productForm.reset();
        }
    }
}

function handleProductSubmit(e) {
    e.preventDefault();
    
    const productId = document.getElementById('productId').value;
    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const image = document.getElementById('productImage').value;
    const description = document.getElementById('productDescription').value;
    
    if (!name || !category || !price || !image) {
        alert('Please fill in all required fields');
        return;
    }
    
    const product = {
        name,
        category,
        price,
        image,
        description
    };
    
    if (productId && editingProductId) {
        // Update existing product
        updateProduct(productId, product);
        alert('Product updated successfully!');
    } else {
        // Add new product
        addProduct(product);
        alert('Product added successfully!');
    }
    
    closeProductModal();
    loadProductsTable();
}

function loadProductsTable() {
    const products = getProducts();
    const tableBody = document.getElementById('productsTableBody');
    
    if (tableBody) {
        if (products.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; padding: 2rem;">
                        No products found. Add your first product!
                    </td>
                </tr>
            `;
        } else {
            tableBody.innerHTML = products.map(product => `
                <tr>
                    <td>
                        <img src="${product.image}" alt="${product.name}" class="table-image"
                             onerror="this.src='https://via.placeholder.com/60?text=No+Image'">
                    </td>
                    <td>${product.name}</td>
                    <td>${product.category}</td>
                    <td>$${product.price.toFixed(2)}</td>
                    <td>
                        <div class="action-buttons">
                            <button class="action-btn edit-btn" onclick="editProduct('${product.id}')">
                                <i class="fas fa-edit"></i> Edit
                            </button>
                            <button class="action-btn delete-btn" onclick="deleteProductHandler('${product.id}')">
                                <i class="fas fa-trash"></i> Delete
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }
    }
}

function editProduct(productId) {
    openProductModal(productId);
}

function deleteProductHandler(productId) {
    const product = getProductById(productId);
    if (product && confirm(`Are you sure you want to delete "${product.name}"?`)) {
        // Call the storage.js deleteProduct function
        const products = getProducts();
        const filtered = products.filter(p => p.id !== productId);
        saveProducts(filtered);
        alert('Product deleted successfully!');
        loadProductsTable();
    }
}

// Sales Report Functions
function initializeSalesReport() {
    // Populate month and year dropdowns
    const monthSelect = document.getElementById('reportMonth');
    const yearSelect = document.getElementById('reportYear');
    
    if (monthSelect) {
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];
        monthSelect.innerHTML = months.map((month, index) => 
            `<option value="${index}">${month}</option>`
        ).join('');
        // Set to current month
        monthSelect.value = new Date().getMonth();
    }
    
    if (yearSelect) {
        const currentYear = new Date().getFullYear();
        const years = [];
        for (let i = currentYear; i >= currentYear - 5; i--) {
            years.push(i);
        }
        yearSelect.innerHTML = years.map(year => 
            `<option value="${year}">${year}</option>`
        ).join('');
        yearSelect.value = currentYear;
    }
}

function generateSalesReport() {
    const monthSelect = document.getElementById('reportMonth');
    const yearSelect = document.getElementById('reportYear');
    const reportSummary = document.getElementById('reportSummary');
    const reportTableContainer = document.getElementById('reportTableContainer');
    const salesTableBody = document.getElementById('salesTableBody');
    const printReportBtn = document.getElementById('printReportBtn');
    
    if (!monthSelect || !yearSelect) return;
    
    const month = parseInt(monthSelect.value);
    const year = parseInt(yearSelect.value);
    
    const sales = getSalesByMonth(year, month);
    
    if (sales.length === 0) {
        if (reportSummary) reportSummary.style.display = 'none';
        if (reportTableContainer) reportTableContainer.style.display = 'none';
        if (printReportBtn) printReportBtn.style.display = 'none';
        alert('No sales data found for the selected month.');
        return;
    }
    
    // Calculate summary
    const totalSales = sales.reduce((sum, sale) => sum + sale.total, 0);
    const totalTransactions = sales.length;
    const totalItems = sales.reduce((sum, sale) => 
        sum + sale.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0);
    const averageTransaction = totalSales / totalTransactions;
    
    // Display summary
    if (reportSummary) {
        reportSummary.innerHTML = `
            <div class="summary-card">
                <div class="summary-card-label">Total Sales</div>
                <div class="summary-card-value">$${totalSales.toFixed(2)}</div>
            </div>
            <div class="summary-card">
                <div class="summary-card-label">Transactions</div>
                <div class="summary-card-value">${totalTransactions}</div>
            </div>
            <div class="summary-card">
                <div class="summary-card-label">Items Sold</div>
                <div class="summary-card-value">${totalItems}</div>
            </div>
            <div class="summary-card">
                <div class="summary-card-label">Avg. Transaction</div>
                <div class="summary-card-value">$${averageTransaction.toFixed(2)}</div>
            </div>
        `;
        reportSummary.style.display = 'grid';
    }
    
    // Display sales table
    if (salesTableBody) {
        salesTableBody.innerHTML = sales.map(sale => {
            const itemsList = sale.items.map(item => 
                `${item.productName} x${item.quantity}`
            ).join(', ');
            
            return `
                <tr>
                    <td>${new Date(sale.date).toLocaleDateString()}</td>
                    <td>${itemsList}</td>
                    <td>$${sale.subtotal.toFixed(2)}</td>
                    <td>$${sale.tax.toFixed(2)}</td>
                    <td>$${sale.total.toFixed(2)}</td>
                </tr>
            `;
        }).join('');
    }
    
    if (reportTableContainer) reportTableContainer.style.display = 'block';
    if (printReportBtn) printReportBtn.style.display = 'inline-flex';
}

function printSalesReport() {
    window.print();
}

// Make functions globally available
if (typeof window !== 'undefined') {
    window.editProduct = editProduct;
    window.deleteProductHandler = deleteProductHandler;
}

// Initialize on page load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeAdmin);
}

