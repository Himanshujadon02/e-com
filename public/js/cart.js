function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(i => i._id === product._id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
  showToast(`${product.name} added to cart! 🛒`, 'success');
  renderCart();
}

function removeFromCart(id) {
  saveCart(getCart().filter(i => i._id !== id));
  renderCart();
}

function updateQty(id, delta) {
  const cart = getCart();
  const item = cart.find(i => i._id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) return removeFromCart(id);
  saveCart(cart);
  renderCart();
}

function clearCart() {
  localStorage.removeItem('cart');
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((s, i) => s + i.quantity, 0);
  const el = document.getElementById('cartCount');
  if (el) el.textContent = count;
}

function renderCart() {
  updateCartCount();
  const cart = getCart();
  const container = document.getElementById('cartItems');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = `<div class="empty-state" style="padding:2rem;">
      <div style="font-size:3rem;margin-bottom:0.5rem;">🛒</div>
      <p>Your cart is empty</p>
      <a href="/" class="btn btn-primary" style="margin-top:1rem;">Shop Now</a>
    </div>`;
    document.getElementById('cartTotal').textContent = '₹0';
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/64?text=P'"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty('${item._id}', -1)">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" onclick="updateQty('${item._id}', 1)">+</button>
          <button class="qty-btn" onclick="removeFromCart('${item._id}')" style="color:var(--accent);margin-left:0.5rem;">✕</button>
        </div>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString()}`;
}

function toggleCart() {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.toggle('open');
}

function closeCartOutside(e) {
  if (e.target === document.getElementById('cartOverlay')) toggleCart();
}
