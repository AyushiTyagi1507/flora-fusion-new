// ===== Shop Page JS =====

let allProducts = [];
let filteredProducts = [];
let currentPage = 1;
const PER_PAGE = 12;

// Active filters
let activeFilters = {
  category: 'all',
  maxPrice: 5000,
  search: '',
  stockOnly: false,
  sort: 'default'
};

async function loadProducts() {
  try {
    const products = await API.get('/products');
    allProducts = products;
  } catch {
    // Fallback to sample data
    allProducts = window.SAMPLE_PRODUCTS || getSampleProducts();
  }

  updateCounts();
  applyFilters();
  checkUrlParams();
}

function getSampleProducts() {
  return [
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
    { _id: '13', name: 'Pothos Golden', category: 'plants', price: 249, stock: 35, description: 'Super easy trailing vine. Thrives in low light. Great for beginners.', image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400&q=70' },
    { _id: '14', name: 'Aloe Vera', category: 'plants', price: 199, stock: 45, description: 'The healing succulent. Natural remedy for burns and skin care.', image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8c10616?w=400&q=70' },
    { _id: '15', name: 'Wooden Plant Stand', category: 'accessories', price: 899, stock: 10, description: 'Solid teak wood plant stand. Adds warmth to any room.', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&q=70' },
    { _id: '16', name: 'Geometric Metal Planter', category: 'pots', price: 649, stock: 18, description: 'Modern geometric design in matte black. Stunning as a display piece.', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&q=70' },
  ];
}

function updateCounts() {
  document.getElementById('countAll').textContent = allProducts.length;
  document.getElementById('countPlants').textContent = allProducts.filter(p => p.category === 'plants').length;
  document.getElementById('countPots').textContent = allProducts.filter(p => p.category === 'pots').length;
  document.getElementById('countAccessories').textContent = allProducts.filter(p => p.category === 'accessories').length;
}

function applyFilters() {
  filteredProducts = allProducts.filter(p => {
    const matchCat = activeFilters.category === 'all' || p.category === activeFilters.category;
    const matchPrice = p.price <= activeFilters.maxPrice;
    const matchSearch = !activeFilters.search ||
      p.name.toLowerCase().includes(activeFilters.search.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(activeFilters.search.toLowerCase()) ||
      p.category.toLowerCase().includes(activeFilters.search.toLowerCase());
    const matchStock = !activeFilters.stockOnly || p.stock > 0;
    return matchCat && matchPrice && matchSearch && matchStock;
  });

  // Sort
  switch (activeFilters.sort) {
    case 'price-asc': filteredProducts.sort((a, b) => a.price - b.price); break;
    case 'price-desc': filteredProducts.sort((a, b) => b.price - a.price); break;
    case 'name-asc': filteredProducts.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'new': filteredProducts.reverse(); break;
  }

  currentPage = 1;
  renderProducts();
  renderPagination();
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  const count = document.getElementById('productCount');

  count.textContent = filteredProducts.length;

  const start = (currentPage - 1) * PER_PAGE;
  const pageProducts = filteredProducts.slice(start, start + PER_PAGE);

  if (!pageProducts.length) {
    grid.innerHTML = `
      <div class="col-12">
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h4 class="empty-title">No products found</h4>
          <p class="empty-desc">Try adjusting your filters or search term</p>
          <button class="btn-primary-ff" onclick="clearFilters()">Clear Filters</button>
        </div>
      </div>`;
    return;
  }

  grid.innerHTML = pageProducts.map((p, i) => `
    <div class="col-md-6 col-lg-4" data-aos="fade-up" style="transition-delay:${(i % 6) * 0.07}s">
      <a href="product.html?id=${p._id}" style="text-decoration:none;display:block">
        ${buildProductCard(p)}
      </a>
    </div>
  `).join('');

  initAnimations();
}

function renderPagination() {
  const pag = document.getElementById('pagination');
  const totalPages = Math.ceil(filteredProducts.length / PER_PAGE);

  if (totalPages <= 1) { pag.innerHTML = ''; return; }

  let html = '<nav><ul class="pagination">';
  html += `<li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
    <a class="page-link" href="#" onclick="changePage(${currentPage - 1})">‹</a></li>`;

  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - currentPage) <= 1) {
      html += `<li class="page-item ${i === currentPage ? 'active' : ''}">
        <a class="page-link" href="#" onclick="changePage(${i})" style="${i === currentPage ? 'background:var(--sage-dark);border-color:var(--sage-dark)' : ''}">${i}</a></li>`;
    } else if (Math.abs(i - currentPage) === 2) {
      html += `<li class="page-item disabled"><span class="page-link">…</span></li>`;
    }
  }

  html += `<li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
    <a class="page-link" href="#" onclick="changePage(${currentPage + 1})">›</a></li>`;
  html += '</ul></nav>';
  pag.innerHTML = html;
}

function changePage(page) {
  const totalPages = Math.ceil(filteredProducts.length / PER_PAGE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderProducts();
  renderPagination();
  window.scrollTo({ top: 300, behavior: 'smooth' });
  return false;
}

// ===== Filter Handlers =====
function handleCatFilter(checkbox) {
  if (checkbox.value === 'all') {
    document.querySelectorAll('[name="category"]').forEach(cb => cb.checked = cb.value === 'all');
    activeFilters.category = 'all';
  } else {
    document.getElementById('catAll').checked = false;
    activeFilters.category = checkbox.checked ? checkbox.value : 'all';
    if (!checkbox.checked && !document.querySelectorAll('[name="category"]:checked').length) {
      document.getElementById('catAll').checked = true;
      activeFilters.category = 'all';
    }
  }
  applyFilters();
}

function handlePriceFilter(input) {
  const val = parseInt(input.value);
  activeFilters.maxPrice = val;
  document.getElementById('priceVal').textContent = `₹${val.toLocaleString('en-IN')}`;
  applyFilters();
}

function handleSearch(val) {
  activeFilters.search = val;
  applyFilters();
}

function handleSort(val) {
  activeFilters.sort = val;
  applyFilters();
}

function handleStockFilter(checkbox) {
  activeFilters.stockOnly = checkbox.checked;
  applyFilters();
}

function clearFilters() {
  activeFilters = { category: 'all', maxPrice: 5000, search: '', stockOnly: false, sort: 'default' };
  document.querySelectorAll('[name="category"]').forEach(cb => cb.checked = cb.value === 'all');
  document.getElementById('priceRange').value = 5000;
  document.getElementById('priceVal').textContent = '₹5000';
  document.getElementById('searchInput').value = '';
  document.getElementById('inStockOnly').checked = false;
  document.getElementById('sortSelect').value = 'default';
  applyFilters();
}

function checkUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  const sort = params.get('sort');
  const q = params.get('q');

  if (cat) {
    activeFilters.category = cat;
    const catMap = { plants: 'catPlants', pots: 'catPots', accessories: 'catAccessories' };
    if (catMap[cat]) {
      document.getElementById('catAll').checked = false;
      document.getElementById(catMap[cat]).checked = true;
    }
    document.getElementById('shopTitle').textContent =
      cat.charAt(0).toUpperCase() + cat.slice(1);
    document.getElementById('shopSubtitle').textContent =
      `Browse our premium ${cat} collection`;
    document.getElementById('breadcrumbCat').textContent =
      cat.charAt(0).toUpperCase() + cat.slice(1);
  }

  if (sort) {
    activeFilters.sort = sort;
    document.getElementById('sortSelect').value = sort;
  }

  if (q) {
    activeFilters.search = q;
    document.getElementById('searchInput').value = q;
  }

  if (cat || sort || q) applyFilters();
}

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
});