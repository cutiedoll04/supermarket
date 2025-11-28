// Billing and payment functionality

let currentQRCode = null;

// Open checkout modal
function openCheckout() {
    const cartItems = getCartWithProducts();
    if (cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.classList.add('active');
        generateBillSummary();
        generateQRCode();
    }
}

// Close checkout modal
function closeCheckout() {
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal) {
        checkoutModal.classList.remove('active');
        if (currentQRCode) {
            currentQRCode = null;
        }
    }
}

// Generate bill summary
function generateBillSummary() {
    const cartItems = getCartWithProducts();
    const totals = calculateCartTotals();
    const billSummary = document.getElementById('billSummary');
    
    if (billSummary) {
        let html = '<h3>Bill Summary</h3>';
        
        cartItems.forEach(item => {
            const itemTotal = (item.product.price * item.quantity).toFixed(2);
            html += `
                <div class="bill-item">
                    <span>${item.product.name} x${item.quantity}</span>
                    <span>$${itemTotal}</span>
                </div>
            `;
        });
        
        html += `
            <div class="bill-item">
                <span>Subtotal:</span>
                <span>$${totals.subtotal}</span>
            </div>
            <div class="bill-item">
                <span>Tax (10%):</span>
                <span>$${totals.tax}</span>
            </div>
            <div class="bill-total">
                <span>Total:</span>
                <span>$${totals.total}</span>
            </div>
        `;
        
        billSummary.innerHTML = html;
    }
}

// Generate QR code for payment
function generateQRCode() {
    const totals = calculateCartTotals();
    const qrCodeContainer = document.getElementById('qrCodeContainer');
    
    if (qrCodeContainer && typeof QRCode !== 'undefined') {
        // Clear previous QR code
        qrCodeContainer.innerHTML = '';
        
        // Create payment data (UPI format example)
        const paymentData = `upi://pay?pa=siva-3@okicici&pn=SuperMarket&am=${totals.total}&cu=USD&tn=Payment for groceries`;
        
        // Create canvas element
        const canvas = document.createElement('canvas');
        qrCodeContainer.appendChild(canvas);
        
        // Generate QR code
        QRCode.toCanvas(canvas, paymentData, {
            width: 200,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        }, function (error) {
            if (error) {
                console.error('QR Code generation error:', error);
                qrCodeContainer.innerHTML = '<p>QR Code generation failed. Please try again.</p>';
            }
        });
    } else if (qrCodeContainer) {
        // Fallback: show a static placeholder QR image
        qrCodeContainer.innerHTML = `
            <div style="text-align:center;">
                <p style="margin-bottom:0.5rem;">Scan to pay</p>
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent('upi://pay?pa=sivasankarijayakumar7-3@okicici&pn=SuperMarket')}" alt="QR Code placeholder" style="width:200px;height:200px;border-radius:10px;box-shadow:0 4px 12px rgba(0,0,0,0.15);" />
                <p style="font-size:0.85rem;color:#666;margin-top:0.5rem;">(Static QR fallback)</p>
            </div>
        `;
    }
}

// Print bill
function printBill() {
    const cartItems = getCartWithProducts();
    if (cartItems.length === 0) {
        alert('No items to print!');
        return;
    }
    
    // Create print window content
    const printContent = generatePrintContent();
    const printWindow = window.open('', '_blank');
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    printWindow.focus();
    
    // Wait for content to load, then print
    setTimeout(() => {
        printWindow.print();
    }, 250);
}

// Generate print content
function generatePrintContent() {
    const cartItems = getCartWithProducts();
    const totals = calculateCartTotals();
    const date = new Date().toLocaleString();
    
    let html = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Bill - SuperMarket</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    max-width: 600px;
                    margin: 0 auto;
                    padding: 20px;
                }
                .bill-header {
                    text-align: center;
                    border-bottom: 2px solid #333;
                    padding-bottom: 20px;
                    margin-bottom: 20px;
                }
                .bill-header h1 {
                    margin: 0;
                    color: #2c3e50;
                }
                .bill-info {
                    margin-bottom: 20px;
                }
                .bill-items {
                    margin-bottom: 20px;
                }
                .bill-item {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 0;
                    border-bottom: 1px solid #ddd;
                }
                .bill-total {
                    margin-top: 20px;
                    padding-top: 20px;
                    border-top: 2px solid #333;
                    font-size: 1.2em;
                    font-weight: bold;
                    display: flex;
                    justify-content: space-between;
                }
                .bill-footer {
                    margin-top: 30px;
                    text-align: center;
                    color: #666;
                    font-size: 0.9em;
                }
            </style>
        </head>
        <body>
            <div class="bill-header">
                <h1>SuperMarket</h1>
                <p>Thank you for your purchase!</p>
            </div>
            <div class="bill-info">
                <p><strong>Date:</strong> ${date}</p>
            </div>
            <div class="bill-items">
    `;
    
    cartItems.forEach(item => {
        const itemTotal = (item.product.price * item.quantity).toFixed(2);
        html += `
            <div class="bill-item">
                <span>${item.product.name} x${item.quantity}</span>
                <span>$${itemTotal}</span>
            </div>
        `;
    });
    
    html += `
            </div>
            <div class="bill-total">
                <span>Subtotal:</span>
                <span>$${totals.subtotal}</span>
            </div>
            <div class="bill-total">
                <span>Tax (10%):</span>
                <span>$${totals.tax}</span>
            </div>
            <div class="bill-total">
                <span>Total:</span>
                <span>$${totals.total}</span>
            </div>
            <div class="bill-footer">
                <p>Visit us again!</p>
            </div>
        </body>
        </html>
    `;
    
    return html;
}

// Confirm payment
function confirmPayment() {
    const cartItems = getCartWithProducts();
    if (cartItems.length === 0) {
        alert('No items to process!');
        return;
    }
    
    if (confirm('Confirm payment and complete transaction?')) {
        const totals = calculateCartTotals();
        
        // Create transaction record
        const transaction = {
            items: cartItems.map(item => ({
                productId: item.productId,
                productName: item.product.name,
                quantity: item.quantity,
                price: item.product.price,
                subtotal: item.product.price * item.quantity
            })),
            subtotal: parseFloat(totals.subtotal),
            tax: parseFloat(totals.tax),
            total: parseFloat(totals.total)
        };
        
        // Save transaction
        addSale(transaction);
        
        // Clear cart
        clearCart();
        updateCartDisplay();
        
        // Close checkout modal
        closeCheckout();
        
        // Show success message
        alert('Payment confirmed! Thank you for your purchase.');
        
        // Redirect or refresh
        window.location.reload();
    }
}

// Initialize billing functionality
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const checkoutBtn = document.getElementById('checkoutBtn');
        const closeCheckoutBtn = document.getElementById('closeCheckout');
        const printBillBtn = document.getElementById('printBillBtn');
        const confirmPaymentBtn = document.getElementById('confirmPaymentBtn');
        
        if (checkoutBtn) {
            checkoutBtn.addEventListener('click', openCheckout);
        }
        
        if (closeCheckoutBtn) {
            closeCheckoutBtn.addEventListener('click', closeCheckout);
        }
        
        if (printBillBtn) {
            printBillBtn.addEventListener('click', printBill);
        }
        
        if (confirmPaymentBtn) {
            confirmPaymentBtn.addEventListener('click', confirmPayment);
        }
        
        // Close modal on overlay click
        const checkoutModal = document.getElementById('checkoutModal');
        if (checkoutModal) {
            checkoutModal.addEventListener('click', (e) => {
                if (e.target === checkoutModal) {
                    closeCheckout();
                }
            });
        }
    });
}

// Make functions globally available
if (typeof window !== 'undefined') {
    window.openCheckout = openCheckout;
    window.closeCheckout = closeCheckout;
    window.printBill = printBill;
    window.confirmPayment = confirmPayment;
}

