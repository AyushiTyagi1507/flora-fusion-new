// ===== Home Page JS =====

async function loadHomeProducts() {
  try {
    const products = await API.get('/products');

    // New Arrivals - last 8 products
    const newArrivals = [...products].reverse().slice(0, 8);
    renderGrid('newArrivalsGrid', newArrivals);

    // Best Sellers - products with stock > 5 (simulated popularity)
    const bestSellers = products.filter(p => p.stock > 5).slice(0, 8);
    renderGrid('bestSellersGrid', bestSellers.length ? bestSellers : products.slice(0, 8));

  } catch (err) {
    console.error('Failed to load products:', err);
    // Load sample data if API not available
    renderGrid('newArrivalsGrid', SAMPLE_PRODUCTS.slice(0, 8));
    renderGrid('bestSellersGrid', SAMPLE_PRODUCTS.slice(4, 12));
  }
}

function renderGrid(gridId, products) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  if (!products.length) {
    grid.innerHTML = `<div class="col-12"><div class="empty-state"><div class="empty-icon">🌱</div><p class="empty-title">No products found</p></div></div>`;
    return;
  }

  grid.innerHTML = products.map((p, i) => `
    <div class="col-xl-3 col-lg-4 col-md-6" data-aos="fade-up" style="transition-delay:${i * 0.07}s">
      <a href="product.html?id=${p._id}" style="text-decoration:none">
        ${buildProductCard(p)}
      </a>
    </div>
  `).join('');

  // Re-init animations for new elements
  initAnimations();
}

// ===== Sample Products (fallback when API is offline) =====
const SAMPLE_PRODUCTS = [
  { _id: '1', name: 'Monstera Deliciosa', category: 'plants', price: 899, stock: 15, description: 'The iconic split-leaf philodendron. Perfect for bright indirect light.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=70' },
  { _id: '2', name: 'Peace Lily', category: 'plants', price: 449, stock: 20, description: 'Elegant white blooms and air-purifying qualities. Low maintenance.', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&q=70' },
  { _id: '3', name: 'Snake Plant', category: 'plants', price: 349, stock: 30, description: 'Nearly indestructible. Perfect for beginners and busy plant parents.', image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&q=70' },
  { _id: '4', name: 'Fiddle Leaf Fig', category: 'plants', price: 1299, stock: 8, description: 'The statement plant of interior design. Large, dramatic leaves.', image: 'https://images.unsplash.com/photo-1586776977607-310e9c725c37?w=400&q=70' },
  { _id: '5', name: 'Terracotta Round Pot', category: 'pots', price: 299, stock: 50, description: 'Handcrafted terracotta pot with drainage hole. Classic Indian style.', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=70' },
  { _id: '6', name: 'Ceramic Glazed Planter', category: 'pots', price: 599, stock: 25, description: 'Beautiful glazed ceramic in sage green. Modern minimalist design.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=70' },
  { _id: '7', name: 'Hanging Macramé Planter', category: 'accessories', price: 399, stock: 40, description: 'Hand-knotted cotton macramé. Perfect for trailing plants.', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=70' },
  { _id: '8', name: 'Plant Care Kit', category: 'accessories', price: 699, stock: 15, description: 'Complete starter kit with pruning shears, soil scoop, and mister.', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=70' },
  { _id: '9', name: 'ZZ Plant', category: 'plants', price: 549, stock: 18, description: 'Extremely drought tolerant. Gorgeous glossy dark green leaves.', image: 'https://images.unsplash.com/photo-1597305877032-0668b3c6413a?w=400&q=70' },
  { _id: '10', name: 'String of Pearls', category: 'plants', price: 349, originalPrice: 499, stock: 12, description: 'Delicate trailing succulent with bead-like leaves. Stunning in hangers.', image: 'https://images.unsplash.com/photo-1509587584298-0f3620e3125d?w=400&q=70' },
  { _id: '11', name: 'Bamboo Trellis Set', category: 'accessories', price: 199, stock: 60, description: 'Set of 3 natural bamboo trellises for climbing plants.', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=70' },
  { _id: '12', name: 'Concrete Minimalist Pot', category: 'pots', price: 799, stock: 20, description: 'Raw concrete finish with drainage. Industrial-chic aesthetic.', image: 'https://images.unsplash.com/photo-1563911302283-d2bc129e7570?w=400&q=70' },
];

// Store sample products globally for use in other pages
window.SAMPLE_PRODUCTS = SAMPLE_PRODUCTS;

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  loadHomeProducts();
});