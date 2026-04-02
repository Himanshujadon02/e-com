function getToken() { return localStorage.getItem('token'); }
function getUser() { return JSON.parse(localStorage.getItem('user') || 'null'); }

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = '/login.html';
}

function requireAuth() {
  if (!getToken()) window.location.href = '/login.html';
}

function requireAdmin() {
  const user = getUser();
  if (!user || user.role !== 'admin') window.location.href = '/';
}

function initNav() {
  const user = getUser();
  if (user) {
    const loginEl = document.getElementById('nav-login');
    const logoutEl = document.getElementById('nav-logout');
    const ordersEl = document.getElementById('nav-orders');
    const adminEl = document.getElementById('nav-admin');
    if (loginEl) loginEl.style.display = 'none';
    if (logoutEl) logoutEl.style.display = 'inline';
    if (ordersEl) ordersEl.style.display = 'inline';
    if (adminEl && user.role === 'admin') adminEl.style.display = 'inline';
  }
}

function authHeaders() {
  return { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` };
}

function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.className = 'toast', 3000);
}
