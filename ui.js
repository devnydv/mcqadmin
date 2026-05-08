// ============================================================
//  ui.js  –  Shared UI helpers (toast, modal, confirm, sidebar)
// ============================================================

// ── Toast ────────────────────────────────────────────────────
let _toastContainer = null;
function getToastContainer() {
  if (!_toastContainer) {
    _toastContainer = document.createElement('div');
    _toastContainer.className = 'toast-container';
    document.body.appendChild(_toastContainer);
  }
  return _toastContainer;
}
export function toast(msg, type = 'success') {
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.innerHTML = `<span>${icons[type] || '•'}</span><span>${msg}</span>`;
  getToastContainer().appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

// ── Confirm Dialog ───────────────────────────────────────────
export function confirm(msg, title = 'Are you sure?') {
  return new Promise(resolve => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay open';
    overlay.innerHTML = `
      <div class="confirm-box">
        <h4>${title}</h4>
        <p>${msg}</p>
        <div class="confirm-actions">
          <button class="btn btn-ghost btn-sm" data-cancel>Cancel</button>
          <button class="btn btn-danger btn-sm" data-ok>Delete</button>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.querySelector('[data-cancel]').onclick = () => { overlay.remove(); resolve(false); };
    overlay.querySelector('[data-ok]').onclick    = () => { overlay.remove(); resolve(true);  };
  });
}

// ── Sidebar toggle ───────────────────────────────────────────
export function initSidebar() {
  const sidebar  = document.getElementById('sidebar');
  const menuBtn  = document.getElementById('menuBtn');
  if (!sidebar || !menuBtn) return;

  let overlay = document.getElementById('sidebarOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.id = 'sidebarOverlay';
    document.body.appendChild(overlay);
  }

  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
  });
  overlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
  });
}

// ── Active nav ───────────────────────────────────────────────
export function setActiveNav(page) {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
}

// ── Generic Modal ────────────────────────────────────────────
export function openModal(id) {
  document.getElementById(id)?.classList.add('open');
}
export function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
}
export function initModalClose() {
  document.querySelectorAll('.modal-close, [data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay')?.classList.remove('open');
    });
  });
}

// ── Slug generator ───────────────────────────────────────────
export function slugify(str) {
  return str.toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

// ── Format date ──────────────────────────────────────────────
export function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ── Loading helper ───────────────────────────────────────────
export function setLoading(container, show) {
  if (show) {
    container.innerHTML = `<div class="spinner-wrap"><div class="spinner"></div><span>Loading…</span></div>`;
  }
}
