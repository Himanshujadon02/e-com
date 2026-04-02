let currentPage = 1;

async function loadCategories() {
  try {
    const res = await fetch('/api/products/meta/categories');
    const cats = await res.json();
    const sel = document.getElementById('categoryFilter');
    if (!sel) return;
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c; opt.textContent = c;
      sel.appendChild(opt);
    });
  } catch (e) {}
}

async function loadProducts(page = 1) {
  currentPage = page;
  const search = document.getElementById('searchInput')?.value || '';
  const category = document.getElementById('categoryFilter')?.value || 'all';
  const grid = document.getElementById('productsGrid');
  if (!grid) return;

  grid.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

  try {
    const res = await fetch(`/api/products?search=${encodeURIComponent(search)}&category=${category}&page=${page}&limit=12`);
    const data = await res.json();
    renderProducts(data.products);
    renderPagination(data.pages, page);
  } catch (e) {
    grid.innerHTML = '<p style="text-align:center;color:var(--gray);padding:3rem;">Failed to load products.</p>';
  }
}

function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!products.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">
      <div style="font-size:3rem;margin-bottom:1rem;">🔍</div>
      <h3>No products found</h3>
      <p>Try a different search or category</p>
    </div>`;
    return;
  }

  grid.innerHTML = products.map(p => {
    const discount = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
    return `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}" class="product-img" onerror="this.src='https://via.placeholder.com/300x220?text=Product'"/>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-price">
          <span class="price">₹${p.price.toLocaleString()}</span>
          ${p.originalPrice ? `<span class="original-price">₹${p.originalPrice.toLocaleString()}</span>` : ''}
          ${discount ? `<span class="discount">${discount}% OFF</span>` : ''}
        </div>
        <div style="font-size:0.8rem;color:${p.stock > 0 ? 'var(--success)' : 'var(--accent)'};margin-top:0.3rem;">
          ${p.stock > 0 ? `✅ In Stock (${p.stock})` : '❌ Out of Stock'}
        </div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick='addToCart(${JSON.stringify(p)})' ${p.stock === 0 ? 'disabled style="opacity:0.5"' : ''}>
            🛒 Add to Cart
          </button>
        </div>
      </div>
    </div>`;
  }).join('');
}

function renderPagination(totalPages, current) {
  const container = document.getElementById('pagination');
  if (!container || totalPages <= 1) { if (container) container.innerHTML = ''; return; }

  let html = '';
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn ${i === current ? 'active' : ''}" onclick="loadProducts(${i})">${i}</button>`;
  }
  container.innerHTML = html;
}
