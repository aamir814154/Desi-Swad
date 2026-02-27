

import MENU_DATA from './assets/js/data.js';
// State Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || { name: 'Guest User', email: 'guest@example.com' };
let currentCategory = 'Ramen';
let searchQuery = '';
let userLocation = localStorage.getItem('userLocation') || '';
// DOM Elements
const menuGrid = document.getElementById('menu-grid');
const categoryList = document.getElementById('category-list');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const locationText = document.getElementById('current-location');
const authBtn = document.getElementById('auth-btn');
const profileBtn = document.getElementById('profile-btn');
const foodSearchInput = document.getElementById('food-search');
// Profile Elements
const profileNameVal = document.getElementById('profile-name-val');
const profileEmailVal = document.getElementById('profile-email-val');
const orderHistoryList = document.getElementById('order-history-list');
const favoritesGrid = document.getElementById('favorites-grid');
const editProfileForm = document.getElementById('edit-profile-form');
const userInfoDisplay = document.getElementById('user-info-display');
// Initialize
window.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderMenu();
    updateCartUI();
    updateProfileUI();
    if (userLocation) locationText.innerText = userLocation;
    checkAuth();
    // Search Listener
    foodSearchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderMenu();
    });
});
// Rendering Functions
function renderCategories() {
    const categories = ['Ramen', 'Breakfast', 'Lunch', 'Dinner', 'Mexican', 'Italian', 'Desserts', 'Drinks'];
    categoryList.innerHTML = categories.map(cat => `
        <button class="category-btn ${cat === currentCategory ? 'active' : ''}" onclick="window.setCategory('${cat}')">
            ${cat}
        </button>
    `).join('');
}
function renderMenu() {
    let filteredMenu = MENU_DATA;
    // Filter by Category
    if (!searchQuery) {
        filteredMenu = MENU_DATA.filter(item => item.category === currentCategory);
    } else {
        // Filter by Search
        filteredMenu = MENU_DATA.filter(item =>
            item.name.toLowerCase().includes(searchQuery) ||
            item.category.toLowerCase().includes(searchQuery) ||
            item.description.toLowerCase().includes(searchQuery)
        );
    }
    if (filteredMenu.length === 0) {
        menuGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
            <i class="fas fa-search" style="font-size: 3rem; color: var(--glass); margin-bottom: 1rem;"></i>
            <p>No food found matching your search.</p>
        </div>`;
        return;
    }
    menuGrid.innerHTML = filteredMenu.map(item => `
        <div class="menu-card">
            <button class="favorite-btn ${favorites.includes(item.id) ? 'active' : ''}" onclick="window.toggleFavorite(${item.id})">
                <i class="fas fa-heart"></i>
            </button>
            <div class="food-img-container">
                <img src="${item.image}" alt="${item.name}">
                <div class="price-tag">₹${item.price}</div>
            </div>
            <div class="rating">
                ${Array(5).fill().map((_, i) => `<i class="${i < Math.floor(item.rating) ? 'fas' : 'far'} fa-star"></i>`).join('')}
                <span>(${item.rating})</span>
            </div>
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <div class="card-footer">
                <button class="btn-primary" onclick="window.addToCart(${item.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}
// Favorites Logic
window.toggleFavorite = (id) => {
    const index = favorites.indexOf(id);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderMenu();
    updateProfileUI();
};
function renderFavorites() {
    const favItems = MENU_DATA.filter(item => favorites.includes(item.id));
    if (favItems.length === 0) {
        favoritesGrid.innerHTML = `<p style="color: var(--text-gray);">You haven't added any favorites yet.</p>`;
        return;
    }
    favoritesGrid.innerHTML = favItems.map(item => `
        <div class="menu-card" style="padding: 1rem;">
             <div class="food-img-container" style="height: 120px;">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <h4 style="font-size: 1rem; margin: 0.5rem 0;">${item.name}</h4>
            <button class="btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;" onclick="window.addToCart(${item.id})">Add to Cart</button>
        </div>
    `).join('');
}
// Profile Management
window.updateProfileUI = () => {
    profileNameVal.innerText = currentUser.name;
    profileEmailVal.innerText = currentUser.email;
    // Order History
    if (orderHistory.length === 0) {
        orderHistoryList.innerHTML = `<p style="color: var(--text-gray);">No orders yet.</p>`;
    } else {
        orderHistoryList.innerHTML = orderHistory.map(order => `
            <div class="order-history-card">
                <span class="date">${order.date}</span>
                <div style="display: flex; justify-content: space-between;">
                    <strong>Order #${order.id}</strong>
                    <span style="color: var(--primary);">₹${order.total}</span>
                </div>
                <p style="font-size: 0.8rem; color: var(--text-gray); margin-top: 5px;">${order.items.map(i => i.name).join(', ')}</p>
            </div>
        `).reverse().join('');
    }
    renderFavorites();
};
window.toggleProfileModal = () => {
    const modal = document.getElementById('profile-modal');
    modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
};
window.toggleEditProfile = () => {
    userInfoDisplay.style.display = userInfoDisplay.style.display === 'none' ? 'block' : 'none';
    editProfileForm.style.display = editProfileForm.style.display === 'none' ? 'flex' : 'none';
    if (editProfileForm.style.display === 'flex') {
        document.getElementById('edit-name').value = currentUser.name;
        document.getElementById('edit-email').value = currentUser.email;
    }
};
editProfileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentUser.name = document.getElementById('edit-name').value;
    currentUser.email = document.getElementById('edit-email').value;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateProfileUI();
    toggleEditProfile();
});
// Category and Cart Handlers
window.setCategory = (cat) => {
    currentCategory = cat;
    searchQuery = ''; // Clear search when category changes
    foodSearchInput.value = '';
    renderCategories();
    renderMenu();
};
window.addToCart = (id) => {
    const item = MENU_DATA.find(i => i.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    updateCartUI();
    window.toggleCart(true);
};
window.toggleCart = (forceOpen = false) => {
    if (forceOpen) {
        cartSidebar.classList.add('active');
    } else {
        cartSidebar.classList.toggle('active');
    }
};
window.removeFromCart = (id) => {
    cart = cart.filter(i => i.id !== id);
    updateCartUI();
};
function updateCartUI() {
    localStorage.setItem('cart', JSON.stringify(cart));
    cartCount.innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div style="flex: 1;">
                <h4>${item.name}</h4>
                <p>₹${item.price} x ${item.quantity}</p>
            </div>
            <i class="fas fa-trash" style="cursor: pointer; color: var(--primary);" onclick="window.removeFromCart(${item.id})"></i>
        </div>
    `).join('');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalPrice.innerText = `₹${total}`;
}
// Order Logic Level
window.processOrder = () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    if (!userLocation) {
        window.toggleLocationModal();
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    // Save to Order History
    const newOrder = {
        id: Math.floor(1000 + Math.random() * 9000),
        date: new Date().toLocaleString(),
        total: total,
        items: cart.map(i => ({ name: i.name, quantity: i.quantity, price: i.price }))
    };
    orderHistory.push(newOrder);
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
    updateProfileUI();
    // WhatsApp Preparation
    const restaurantOwnerNumber = "911234567890";
    let orderDetails = `*New Order from Desi Swad*%0A%0A`;
    cart.forEach(item => {
        orderDetails += `• ${item.name} x ${item.quantity} - ₹${item.price * item.quantity}%0A`;
    });
    orderDetails += `%0A*Total: ₹${total}*%0A`;
    orderDetails += `*Delivery Location:* ${userLocation}%0A`;
    orderDetails += `*Customer:* ${currentUser.name}%0A`;
    orderDetails += `%0A_Desi by Heart_`;
    const whatsappUrl = `https://wa.me/${restaurantOwnerNumber}?text=${orderDetails}`;
    // Clear Cart
    cart = [];
    updateCartUI();
    window.toggleCart(false);
    window.open(whatsappUrl, '_blank');
};
// Auth and Location Modals
window.toggleAuthModal = () => {
    document.getElementById('auth-modal').style.display =
        document.getElementById('auth-modal').style.display === 'flex' ? 'none' : 'flex';
};
window.toggleLocationModal = () => {
    document.getElementById('location-modal').style.display =
        document.getElementById('location-modal').style.display === 'flex' ? 'none' : 'flex';
};
window.saveLocation = () => {
    const input = document.getElementById('location-input');
    userLocation = input.value;
    localStorage.setItem('userLocation', userLocation);
    locationText.innerText = userLocation;
    window.toggleLocationModal();
};
document.getElementById('auth-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    checkAuth();
    window.toggleAuthModal();
});
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn) {
        authBtn.innerText = "Logout";
        profileBtn.style.display = "flex";
        authBtn.onclick = () => {
            localStorage.removeItem('isLoggedIn');
            checkAuth();
        };
    } else {
        authBtn.innerText = "Login";
        profileBtn.style.display = "none";
        authBtn.onclick = window.toggleAuthModal;
    }
}
