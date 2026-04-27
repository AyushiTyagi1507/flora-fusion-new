// ===== Flora Fusion - App.js =====
// Shared utilities, cart system, API config

const API_BASE = 'http://localhost:5000/api';

// ===== Toast System =====
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `ff-toast toast-${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  toast.innerHTML = `<span>${icons[type] || '✅'}</span><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// ===== Cart System =====
const Cart = {
  get() {
    try { return JSON.parse(localStorage.getItem('ff_cart')) || []; }
    catch { return []; }
  },

  save(items) {
    localStorage.setItem('ff_cart', JSON.stringify(items));
    this.updateBadge();
  },

  add(product, quantity = 1) {
    const items = this.get();
    const idx = items.findIndex(i => i._id === product._id);
    if (idx >= 0) {
      items[idx].quantity = Math.min(items[idx].quantity + quantity, product.stock || 99);
    } else {
      items.push({ ...product, quantity });
    }
    this.save(items);
    showToast(`${product.name} added to cart! 🛒`, 'success');
  },

  remove(id) {
    const items = this.get().filter(i => i._id !== id);
    this.save(items);
  },

  updateQty(id, qty) {
    const items = this.get();
    const idx = items.findIndex(i => i._id === id);
    if (idx >= 0) {
      if (qty <= 0) { items.splice(idx, 1); }
      else { items[idx].quantity = qty; }
    }
    this.save(items);
  },

  clear() {
    localStorage.removeItem('ff_cart');
    this.updateBadge();
  },

  count() { return this.get().reduce((s, i) => s + i.quantity, 0); },

  subtotal() { return this.get().reduce((s, i) => s + (i.price * i.quantity), 0); },

  updateBadge() {
    const badges = document.querySelectorAll('#cartBadge');
    const count = this.count();
    badges.forEach(b => {
      b.textContent = count;
      b.style.display = count > 0 ? 'flex' : 'none';
    });
  }
};

// ===== API Helpers =====
const API = {
  async get(path) {
    const token = localStorage.getItem('ff_token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    const res = await fetch(`${API_BASE}${path}`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  },

  async post(path, data) {
    const token = localStorage.getItem('ff_token');
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || `HTTP ${res.status}`);
    }
    return res.json();
  }
};

// ===== Auth Helpers =====
function getUser() {
  try { return JSON.parse(localStorage.getItem('ff_user')); }
  catch { return null; }
}

function isLoggedIn() { return !!localStorage.getItem('ff_token'); }

function logout() {
  localStorage.removeItem('ff_token');
  localStorage.removeItem('ff_user');
  showToast('Logged out successfully', 'info');
  setTimeout(() => { window.location.href = 'index.html'; }, 800);
}

function handleUserNav() {
  if (isLoggedIn()) {
    const user = getUser();
    if (confirm(`Logged in as ${user?.name || 'User'}.\n\nClick OK to logout.`)) {
      logout();
    }
  } else {
    window.location.href = 'login.html';
  }
}

// ===== Product Card Builder =====
function buildProductCard(product, extraClass = '') {
  const badges = {
    plants: { text: 'Plant', cls: 'badge-new' },
    pots: { text: 'Pot', cls: 'badge-hot' },
    accessories: { text: 'Accessory', cls: 'badge-sale' }
  };
  const badge = badges[product.category] || { text: 'New', cls: 'badge-new' };

  return `
  <div class="product-card ${extraClass}" data-id="${product._id}">
    <div class="product-img-wrap">
      <img src="${product.image}" alt="${product.name}" loading="lazy"
           onerror="this.src='https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=400&q=60'">
      <span class="product-badge ${badge.cls}">${badge.text}</span>
      <div class="product-actions">
        <button class="product-action-btn" onclick="quickView('${product._id}')" title="Quick View">
          <i class="fa fa-eye"></i>
        </button>
        <button class="product-action-btn" title="Wishlist">
          <i class="fa fa-heart"></i>
        </button>
      </div>
    </div>
    <div class="product-body">
      <div class="product-cat">${product.category}</div>
      <div class="product-name">${product.name}</div>
      <div class="product-desc-short">${product.description || ''}</div>
      <div class="product-price-row">
        <span class="product-price">₹${product.price.toLocaleString('en-IN')}</span>
        ${product.originalPrice ? `<span class="product-price-old">₹${product.originalPrice.toLocaleString('en-IN')}</span>` : ''}
      </div>
    </div>
    <div class="product-footer">
      ${product.stock > 0
        ? `<button class="btn-sage" onclick="Cart.add(${JSON.stringify(product).replace(/"/g, '&quot;')})">
             <i class="fa fa-shopping-bag me-1"></i> Add to Cart
           </button>`
        : `<button class="btn-sage" disabled style="opacity:0.5;cursor:not-allowed">Out of Stock</button>`
      }
    </div>
  </div>`;
}

function quickView(id) {
  window.location.href = `product.html?id=${id}`;
}

// ===== Navbar scroll effect =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  }
});

// ===== Intersection Observer for animations =====
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

// ===== Newsletter =====
function subscribeNewsletter() {
  const input = document.getElementById('newsletterEmail');
  if (!input) return;
  const email = input.value.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast('Please enter a valid email address', 'error');
    return;
  }
  showToast('🌿 You\'re subscribed! Welcome to the Flora family.', 'success');
  input.value = '';
}

// ===== Page Loader =====
function hideLoader() {
  const loader = document.getElementById('pageLoader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 400);
  }
}

// ===== Format Price =====
function formatPrice(n) {
  return '₹' + Number(n).toLocaleString('en-IN');
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadge();
  initAnimations();
  hideLoader();
});