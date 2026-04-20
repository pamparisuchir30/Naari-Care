// ── NaariCare Shared JS ──

// Auth guard
function requireAuth() {
  const user = JSON.parse(localStorage.getItem('nc_user') || 'null');
  if (!user) { window.location.href = '../index.html'; return null; }
  return user;
}

// Init user chip in sidebar
function initUser(user) {
  if (!user) return;
  const el = document.getElementById('user-name-chip');
  const av = document.getElementById('user-avatar');
  if (el) el.textContent = user.name;
  if (av) av.textContent = user.name.charAt(0).toUpperCase();
}

// Logout
function logout() {
  localStorage.removeItem('nc_user');
  window.location.href = '../index.html';
}

// Active nav
function setActiveNav() {
  const page = window.location.pathname.split('/').pop().replace('.html','');
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

// Toast notification
function showToast(msg, type = 'success') {
  const existing = document.querySelector('.nc-toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'nc-toast';
  t.textContent = msg;
  Object.assign(t.style, {
    position: 'fixed', bottom: '28px', right: '28px',
    background: type === 'success' ? '#C2185B' : '#2E7D32',
    color: '#fff', padding: '13px 22px', borderRadius: '12px',
    fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: '500',
    boxShadow: '0 6px 24px rgba(0,0,0,0.18)', zIndex: '999',
    transform: 'translateY(20px)', opacity: '0', transition: 'all .3s'
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.transform = 'translateY(0)'; t.style.opacity = '1'; });
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
}

// Sidebar HTML builder
function buildSidebar(activePage) {
  return `
  <div class="sidebar-brand">
    <div class="logo-row">
      <span class="logo-icon">🌸</span>
      <h2>NaariCare</h2>
    </div>
    <p>Women's Health Companion</p>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-label">Overview</div>
    <a href="dashboard.html" class="nav-item ${activePage==='dashboard'?'active':''}" data-page="dashboard">
      <span class="icon">🏠</span> Dashboard
    </a>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-label">Health Tools</div>
    <a href="cycle.html" class="nav-item ${activePage==='cycle'?'active':''}" data-page="cycle">
      <span class="icon">🌙</span> Cycle Prediction
    </a>
    <a href="mood.html" class="nav-item ${activePage==='mood'?'active':''}" data-page="mood">
      <span class="icon">💜</span> Mood Tracking
    </a>
    <a href="pcos.html" class="nav-item ${activePage==='pcos'?'active':''}" data-page="pcos">
      <span class="icon">🔬</span> PCOS/PCOD Detection
    </a>
    <a href="wellness.html" class="nav-item ${activePage==='wellness'?'active':''}" data-page="wellness">
      <span class="icon">🧘</span> Wellness Room
    </a>
    <a href="plans.html" class="nav-item ${activePage==='plans'?'active':''}" data-page="plans">
      <span class="icon">🥗</span> Diet & Fitness Plans
    </a>
  </div>

  <div class="sidebar-section">
    <div class="sidebar-section-label">Account</div>
    <a href="profile.html" class="nav-item ${activePage==='profile'?'active':''}" data-page="profile">
      <span class="icon">👤</span> My Profile
    </a>
    <button class="nav-item" onclick="logout()">
      <span class="icon">🚪</span> Sign Out
    </button>
  </div>

  <div class="sidebar-footer">
    <div class="user-chip">
      <div class="user-avatar" id="user-avatar">?</div>
      <div class="user-info">
        <div class="user-name" id="user-name-chip">Loading…</div>
        <div class="user-label">Member</div>
      </div>
    </div>
  </div>
  `;
}

// Topbar HTML
function buildTopbar(title, sub) {
  return `
  <div class="topbar-left">
    <h1>${title}</h1>
    ${sub ? `<p>${sub}</p>` : ''}
  </div>
  <div class="topbar-right">
    <div class="icon-btn" title="Notifications">🔔</div>
    <div class="icon-btn" title="Settings">⚙️</div>
  </div>
  `;
}

// Init page
function initPage(activePage, title, sub) {
  const user = requireAuth();
  document.getElementById('sidebar').innerHTML = buildSidebar(activePage);
  document.getElementById('topbar').innerHTML = buildTopbar(title, sub);
  initUser(user);
  return user;
}
