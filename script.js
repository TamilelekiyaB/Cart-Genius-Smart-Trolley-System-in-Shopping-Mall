// DOM Elements
const loginScreen = document.getElementById('login-screen');
const budgetScreen = document.getElementById('budget-screen');
const productGalleryScreen = document.getElementById('product-gallery-screen');
const shoppingCartScreen = document.getElementById('shopping-cart-screen');
const paymentScreen = document.getElementById('payment-screen');
const paymentSuccessScreen = document.getElementById('payment-success');
const welcomePopup = document.getElementById('welcome-popup');
const budgetAlert = document.getElementById('budget-alert');
const startShoppingBtn = document.getElementById('start-shopping');
const setBudgetBtn = document.getElementById('set-budget');
const viewCartBtn = document.getElementById('view-cart');
const proceedPaymentBtn = document.getElementById('proceed-payment');
const backToProductsBtn = document.getElementById('back-to-products');
const completePaymentBtn = document.getElementById('complete-payment');
const backToCartBtn = document.getElementById('back-to-cart');
const newShoppingBtn = document.getElementById('new-shopping');
const printReceiptBtn = document.getElementById('print-receipt');
const closeWelcomeBtn = document.getElementById('close-welcome');
const closeBudgetAlertBtn = document.getElementById('close-budget-alert');
const notification = document.getElementById('notification');
const paymentMethods = document.querySelectorAll('.payment-method');
const productGallery = document.getElementById('product-gallery');

// User data
let userData = {
    name: '',
    phone: '',
    budget: 0
};

// Cart data
let cart = [];
let totalAmount = 0;

// Sample products for simulation (prices in INR)
const sampleProducts = [
    {
        id: 1,
        name: "Organic Milk",
        price: 85,
        quantity: 1,
        discount: "10% off",
        expiry: "Expires: 2023-12-15",
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 2,
        name: "Whole Wheat Bread",
        price: 60,
        quantity: 1,
        discount: "Buy 1 Get 1 Free",
        expiry: "Expires: 2023-12-10",
        category: "Bakery",
        image: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 3,
        name: "Fresh Apples",
        price: 220,
        quantity: 1,
        discount: "15% off",
        expiry: "Best before: 2023-12-20",
        category: "Produce",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 4,
        name: "Chicken Breast",
        price: 450,
        quantity: 1,
        discount: "No discount",
        expiry: "Use by: 2023-12-08",
        category: "Meat",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 5,
        name: "Pasta Sauce",
        price: 120,
        quantity: 1,
        discount: "20% off",
        expiry: "Best before: 2024-06-15",
        category: "Pantry",
        image: "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 6,
        name: "Greek Yogurt",
        price: 95,
        quantity: 1,
        discount: "5% off",
        expiry: "Expires: 2023-12-12",
        category: "Dairy",
        image: "https://images.unsplash.com/photo-1567336273898-ebbe52f8064b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 7,
        name: "Orange Juice",
        price: 180,
        quantity: 1,
        discount: "Buy 2 Get 1 Free",
        expiry: "Best before: 2023-12-25",
        category: "Beverages",
        image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    },
    {
        id: 8,
        name: "Cereal Box",
        price: 320,
        quantity: 1,
        discount: "10% off",
        expiry: "Best before: 2024-03-15",
        category: "Breakfast",
        image: "https://images.unsplash.com/photo-1627485937980-221c88ac04f9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=500&q=80"
    }
];

// Event Listeners
startShoppingBtn.addEventListener('click', startShopping);
setBudgetBtn.addEventListener('click', setBudget);
viewCartBtn.addEventListener('click', viewCart);
proceedPaymentBtn.addEventListener('click', proceedToPayment);
backToProductsBtn.addEventListener('click', backToProducts);
completePaymentBtn.addEventListener('click', completePayment);
backToCartBtn.addEventListener('click', backToCart);
newShoppingBtn.addEventListener('click', newShopping);
printReceiptBtn.addEventListener('click', printReceipt);
closeWelcomeBtn.addEventListener('click', closeWelcome);
closeBudgetAlertBtn.addEventListener('click', closeBudgetAlert);

// Payment method selection
paymentMethods.forEach(method => {
    method.addEventListener('click', function() {
        // Remove selected class from all methods
        paymentMethods.forEach(m => m.classList.remove('selected'));
        
        // Add selected class to clicked method
        this.classList.add('selected');
        
        // Show card details only if card is selected
        const cardDetails = document.getElementById('card-details');
        if (this.dataset.method === 'card') {
            cardDetails.classList.add('active');
        } else {
            cardDetails.classList.remove('active');
        }
    });
});

// Functions
function startShopping() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    
    if (!name || !phone) {
        alert('Please enter both your name and phone number');
        return;
    }
    
    userData.name = name;
    userData.phone = phone;
    
    // Show welcome popup
    document.getElementById('welcome-name').textContent = name;
    welcomePopup.classList.add('active');
}

function closeWelcome() {
    welcomePopup.classList.remove('active');
    loginScreen.classList.remove('active');
    budgetScreen.classList.add('active');
}

function closeBudgetAlert() {
    budgetAlert.classList.remove('active');
}

function setBudget() {
    const budget = parseFloat(document.getElementById('budget').value);
    
    if (!budget || budget <= 0) {
        alert('Please enter a valid budget amount');
        return;
    }
    
    userData.budget = budget;
    
    budgetScreen.classList.remove('active');
    productGalleryScreen.classList.add('active');
    
    document.getElementById('current-budget').textContent = budget.toFixed(2);
    updateBudgetDisplay();
    
    // Populate product gallery
    populateProductGallery();
}

function populateProductGallery() {
    productGallery.innerHTML = '';
    
    sampleProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">₹${product.price.toFixed(2)}</div>
                <div class="product-details">
                    <span class="discount">${product.discount}</span><br>
                    <span class="expiry">${product.expiry}</span>
                </div>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        productGallery.appendChild(productCard);
    });
    
    // Add event listeners to Add to Cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

function addToCart(productId) {
    const product = sampleProducts.find(p => p.id === productId);
    
    // Check if product is already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    totalAmount += product.price;
    
    // Check if budget is exceeded
    if (totalAmount > userData.budget) {
        budgetAlert.classList.add('active');
    }
    
    // Update UI
    updateCartBadge();
    updateBudgetDisplay();
    showNotification('Product added to cart successfully!');
}

function removeFromCart(productId) {
    const productIndex = cart.findIndex(item => item.id === productId);
    
    if (productIndex !== -1) {
        const product = cart[productIndex];
        totalAmount -= product.price * product.quantity;
        cart.splice(productIndex, 1);
        
        // Update UI
        updateCartDisplay();
        updateBudgetDisplay();
        updateCartBadge();
        showNotification('Product removed from cart!');
    }
}

function updateQuantity(productId, change) {
    const product = cart.find(item => item.id === productId);
    
    if (product) {
        if (change > 0) {
            // Adding item
            if (totalAmount + product.price > userData.budget) {
                budgetAlert.classList.add('active');
                return;
            }
            product.quantity += change;
            totalAmount += product.price;
        } else if (change < 0 && product.quantity > 1) {
            // Removing item (but not completely)
            product.quantity += change;
            totalAmount += product.price * change;
        }
        
        // Update UI
        updateCartDisplay();
        updateBudgetDisplay();
        updateCartBadge();
    }
}

function updateCartBadge() {
    const cartBadge = document.getElementById('cart-badge');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = totalItems;
}

function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const productItem = document.createElement('div');
        productItem.className = 'product-item';
        productItem.innerHTML = `
            <div class="product-info-cart">
                <div class="product-name-cart">${item.name}</div>
                <div class="product-details-cart">
                    <span>${item.category}</span> | 
                    <span class="discount">${item.discount}</span> | 
                    <span class="expiry">${item.expiry}</span>
                </div>
                <div class="quantity-controls">
                    <div class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</div>
                    <div class="quantity">Qty: ${item.quantity}</div>
                    <div class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</div>
                </div>
            </div>
            <div>
                <div class="product-price-cart">₹${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-from-cart" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
        cartItems.appendChild(productItem);
    });
    
    document.getElementById('total-amount').textContent = totalAmount.toFixed(2);
}

function updateBudgetDisplay() {
    const budgetProgress = document.getElementById('budget-progress');
    const budgetStatus = document.getElementById('budget-status');
    const budgetProgressCart = document.getElementById('budget-progress-cart');
    const budgetStatusCart = document.getElementById('budget-status-cart');
    const budgetMessage = document.getElementById('budget-message');
    
    const percentage = (totalAmount / userData.budget) * 100;
    budgetProgress.style.width = `${Math.min(percentage, 100)}%`;
    budgetProgressCart.style.width = `${Math.min(percentage, 100)}%`;
    
    if (percentage < 50) {
        budgetStatus.textContent = `You've spent ₹${totalAmount.toFixed(2)} of your ₹${userData.budget.toFixed(2)} budget`;
        budgetStatus.className = 'budget-success';
        budgetStatusCart.textContent = `You've spent ₹${totalAmount.toFixed(2)} of your ₹${userData.budget.toFixed(2)} budget`;
        budgetStatusCart.className = 'budget-success';
        budgetMessage.textContent = 'You are within your budget!';
        budgetMessage.className = 'budget-success';
    } else if (percentage < 80) {
        budgetStatus.textContent = `You've spent ₹${totalAmount.toFixed(2)} of your ₹${userData.budget.toFixed(2)} budget`;
        budgetStatus.className = '';
        budgetStatusCart.textContent = `You've spent ₹${totalAmount.toFixed(2)} of your ₹${userData.budget.toFixed(2)} budget`;
        budgetStatusCart.className = '';
        budgetMessage.textContent = 'You are approaching your budget limit.';
        budgetMessage.className = '';
    } else {
        budgetStatus.textContent = `You've spent ₹${totalAmount.toFixed(2)} of your ₹${userData.budget.toFixed(2)} budget`;
        budgetStatus.className = 'budget-warning';
        budgetStatusCart.textContent = `You've spent ₹${totalAmount.toFixed(2)} of your ₹${userData.budget.toFixed(2)} budget`;
        budgetStatusCart.className = 'budget-warning';
        budgetMessage.textContent = 'You have exceeded your budget!';
        budgetMessage.className = 'budget-warning';
    }
    
    document.getElementById('current-budget-cart').textContent = userData.budget.toFixed(2);
}

function showNotification(message) {
    notification.textContent = message;
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function viewCart() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add some products before viewing your cart.');
        return;
    }
    
    updateCartDisplay();
    productGalleryScreen.classList.remove('active');
    shoppingCartScreen.classList.add('active');
}

function backToProducts() {
    shoppingCartScreen.classList.remove('active');
    productGalleryScreen.classList.add('active');
}

function proceedToPayment() {
    if (cart.length === 0) {
        alert('Your cart is empty. Please add some products before proceeding to payment.');
        return;
    }
    
    if (totalAmount > userData.budget) {
        budgetAlert.classList.add('active');
        return;
    }
    
    shoppingCartScreen.classList.remove('active');
    paymentScreen.classList.add('active');
}

function completePayment() {
    // Check if payment method is selected
    const selectedMethod = document.querySelector('.payment-method.selected');
    if (!selectedMethod) {
        alert('Please select a payment method');
        return;
    }
    
    // If card is selected, validate card details
    if (selectedMethod.dataset.method === 'card') {
        const cardNumber = document.getElementById('card-number').value;
        const cardName = document.getElementById('card-name').value;
        const expiryDate = document.getElementById('expiry-date').value;
        const cvv = document.getElementById('cvv').value;
        
        if (!cardNumber || !cardName || !expiryDate || !cvv) {
            alert('Please fill in all card details');
            return;
        }
    }
    
    // Show payment success screen
    paymentScreen.classList.remove('active');
    paymentSuccessScreen.classList.add('active');
    
    // Generate receipt
    generateReceipt();
}

function backToCart() {
    paymentScreen.classList.remove('active');
    shoppingCartScreen.classList.add('active');
}

function newShopping() {
    // Reset everything
    cart = [];
    totalAmount = 0;
    userData.budget = 0;
    
    // Go back to login screen
    paymentSuccessScreen.classList.remove('active');
    loginScreen.classList.add('active');
    
    // Clear form fields
    document.getElementById('name').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('budget').value = '';
    
    // Reset cart badge
    updateCartBadge();
}

function printReceipt() {
    window.print();
}

function generateReceipt() {
    const receiptItems = document.getElementById('receipt-items');
    receiptItems.innerHTML = '';
    
    // Generate random order ID
    const orderId = 'CG' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('receipt-order-id').textContent = orderId;
    
    // Set current date
    const now = new Date();
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    document.getElementById('receipt-date').textContent = now.toLocaleDateString('en-IN', options);
    
    // Add items to receipt
    cart.forEach(item => {
        const receiptRow = document.createElement('tr');
        receiptRow.innerHTML = `
            <td class="item-name">${item.name}</td>
            <td class="item-qty">${item.quantity}</td>
            <td class="item-price">₹${item.price.toFixed(2)}</td>
            <td class="item-total">₹${(item.price * item.quantity).toFixed(2)}</td>
        `;
        receiptItems.appendChild(receiptRow);
    });
    
    document.getElementById('receipt-total').textContent = totalAmount.toFixed(2);
}