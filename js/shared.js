// ── NaariCare Shared JS – API-backed version ─────────────────────────────────

const API_BASE = 'http://localhost:3001/api';

// ── Token helpers ─────────────────────────────────────────────────────────────
function getToken()  { return localStorage.getItem('nc_token'); }
function setToken(t) { localStorage.setItem('nc_token', t); }
function clearToken(){ localStorage.removeItem('nc_token'); localStorage.removeItem('nc_user_cache'); }

// ── Core fetch wrapper ────────────────────────────────────────────────────────
async function apiRequest(method, path, body = null) {
  const opts = { method, headers: { 'Content-Type': 'application/json' } };
  const token = getToken();
  if (token) opts.headers['Authorization'] = 'Bearer ' + token;
  if (body)  opts.body = JSON.stringify(body);
  const res  = await fetch(API_BASE + path, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'HTTP ' + res.status);
  return data;
}

const api = {
  get:    (path)       => apiRequest('GET',    path),
  post:   (path, body) => apiRequest('POST',   path, body),
  put:    (path, body) => apiRequest('PUT',    path, body),
  delete: (path)       => apiRequest('DELETE', path),
};

// ── Auth ──────────────────────────────────────────────────────────────────────
function getRootPath() {
  return window.location.pathname.includes('/pages/') ? '../' : '';
}

async function requireAuth() {
  const token = getToken();
  if (!token) { window.location.href = getRootPath() + 'index.html'; return null; }
  try {
    const cached = JSON.parse(localStorage.getItem('nc_user_cache') || 'null');
    if (cached && (Date.now() - cached._ts < 60000)) return cached;
    const user = await api.get('/auth/me');
    user._ts = Date.now();
    localStorage.setItem('nc_user_cache', JSON.stringify(user));
    return user;
  } catch {
    clearToken();
    window.location.href = getRootPath() + 'index.html';
    return null;
  }
}

async function loginUser(email, password) {
  const data = await api.post('/auth/login', { email, password });
  setToken(data.token);
  return data.user;
}

async function registerUser(name, email, password) {
  const data = await api.post('/auth/register', { name, email, password });
  setToken(data.token);
  return data.user;
}

function logout() {
  clearToken();
  window.location.href = getRootPath() + 'index.html';
}

// ── Domain APIs ───────────────────────────────────────────────────────────────
const cycleAPI = {
  getAll:       ()     => api.get('/cycle'),
  getLatest:    ()     => api.get('/cycle/latest'),
  save:         (d)    => api.post('/cycle', d),
  delete:       (id)   => api.delete('/cycle/' + id),
  getSymptoms:  ()     => api.get('/cycle/symptoms'),
  saveSymptoms: (d)    => api.post('/cycle/symptoms', d),
};

const moodAPI = {
  getAll:  ()   => api.get('/mood'),
  getWeek: ()   => api.get('/mood/week'),
  save:    (d)  => api.post('/mood', d),
  delete:  (id) => api.delete('/mood/' + id),
};

const pcosAPI = {
  getAll:    ()  => api.get('/pcos'),
  getLatest: ()  => api.get('/pcos/latest'),
  save:      (d) => api.post('/pcos', d),
};

const profileAPI = {
  get:    ()  => api.get('/auth/me'),
  update: (d) => api.put('/auth/profile', d),
};

// ── UI helpers ────────────────────────────────────────────────────────────────
function initUser(user) {
  if (!user) return;
  const el = document.getElementById('user-name-chip');
  const av = document.getElementById('user-avatar');
  if (el) el.textContent = user.name;
  if (av) av.textContent = user.name.charAt(0).toUpperCase();
}

function showToast(msg, type = 'success') {
  const existing = document.querySelector('.nc-toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'nc-toast';
  t.textContent = msg;
  const bg = type === 'error' ? '#C62828' : type === 'info' ? '#1565C0' : '#C2185B';
  Object.assign(t.style, {
    position: 'fixed', bottom: '28px', right: '28px',
    background: bg, color: '#fff', padding: '13px 22px', borderRadius: '12px',
    fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: '500',
    boxShadow: '0 6px 24px rgba(0,0,0,0.18)', zIndex: '999',
    transform: 'translateY(20px)', opacity: '0', transition: 'all .3s'
  });
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.transform = 'translateY(0)'; t.style.opacity = '1'; });
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
}

function buildSidebar(activePage) {
  return `
  <div class="sidebar-brand">
    <div class="logo-row"><span class="logo-icon">🌸</span><h2>NaariCare</h2></div>
    <p>Women's Health Companion</p>
  </div>
  <div class="sidebar-section">
    <div class="sidebar-section-label">Overview</div>
    <a href="dashboard.html" class="nav-item ${activePage==='dashboard'?'active':''}" data-page="dashboard"><span class="icon">🏠</span> Dashboard</a>
  </div>
  <div class="sidebar-section">
    <div class="sidebar-section-label">Health Tools</div>
    <a href="cycle.html"    class="nav-item ${activePage==='cycle'?'active':''}"    data-page="cycle"><span class="icon">🌙</span> Cycle Prediction</a>
    <a href="mood.html"     class="nav-item ${activePage==='mood'?'active':''}"     data-page="mood"><span class="icon">💜</span> Mood Tracking</a>
    <a href="pcos.html"     class="nav-item ${activePage==='pcos'?'active':''}"     data-page="pcos"><span class="icon">🔬</span> PCOS/PCOD Detection</a>
    <a href="wellness.html" class="nav-item ${activePage==='wellness'?'active':''}" data-page="wellness"><span class="icon">🧘</span> Wellness Room</a>
    <a href="plans.html"    class="nav-item ${activePage==='plans'?'active':''}"    data-page="plans"><span class="icon">🥗</span> Diet & Fitness Plans</a>
  </div>
  <div class="sidebar-section">
    <div class="sidebar-section-label">Account</div>
    <a href="profile.html" class="nav-item ${activePage==='profile'?'active':''}" data-page="profile"><span class="icon">👤</span> My Profile</a>
    <button class="nav-item" onclick="logout()"><span class="icon">🚪</span> Sign Out</button>
  </div>
  <div class="sidebar-footer">
    <div class="user-chip">
      <div class="user-avatar" id="user-avatar">?</div>
      <div class="user-info">
        <div class="user-name" id="user-name-chip">Loading…</div>
        <div class="user-label">Member</div>
      </div>
    </div>
  </div>`;
}

function buildTopbar(title, sub) {
  return `
  <div class="topbar-left"><h1>${title}</h1>${sub ? '<p>'+sub+'</p>' : ''}</div>
  <div class="topbar-right">
    <div class="icon-btn" title="Notifications">🔔</div>
    <div class="icon-btn" title="Settings">⚙️</div>
  </div>`;
}

async function initPage(activePage, title, sub) {
  const user = await requireAuth();
  document.getElementById('sidebar').innerHTML = buildSidebar(activePage);
  document.getElementById('topbar').innerHTML  = buildTopbar(title, sub);
  initUser(user);
  return user;
}
