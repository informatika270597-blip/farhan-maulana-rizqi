'use strict';

/* ==========================================================
   BETTERHABITS — 4-PAGE E-COMMERCE DEMO
   Pages: index.html, produk.html, tentang.html, keranjang.html
   ========================================================== */

const PRODUCTS = [
  {
    id: 'reset-blueprint', name: 'The Habit Reset Blueprint', shortName: 'Habit Reset Blueprint',
    category: 'E-Book', categoryLabel: 'PANDUAN DIGITAL', price: 49000, oldPrice: 79000,
    badge: 'Best Seller', tone: 'forest', cover: 'forest', coverTitle: 'Reset your habits.', coverSub: 'A practical guide to a better everyday.',
    type: 'digital', featured: true, rating: '4.9', ratingCount: '2.1k',
    description: 'Panduan digital untuk memahami pemicu kebiasaan, mengenali pola yang berulang, dan menyusun langkah kecil yang lebih mudah dijalankan. Cocok untuk kamu yang ingin memulai perubahan tanpa merasa harus mengubah semuanya sekaligus.',
    bullets: ['Panduan mengenali pemicu dan rutinitas', 'Latihan refleksi dan rencana tindakan sederhana', 'File PDF nyaman dibaca di berbagai perangkat', 'Akses digital setelah konfirmasi pesanan demo'],
    details: 'Berisi habit loop, cue awareness, penggantian rutinitas, pengaturan lingkungan, serta lembar refleksi mingguan.'
  },
  {
    id: 'daily-journal', name: 'The Better Days Journal', shortName: 'Better Days Journal',
    category: 'Buku', categoryLabel: 'JURNAL HARIAN', price: 89000,
    badge: 'Pilihan komunitas', tone: 'cream', cover: 'cream', coverTitle: 'Make space for better days.', coverSub: 'Daily reflection journal.',
    type: 'physical', featured: true, rating: '4.8', ratingCount: '860',
    description: 'Jurnal fisik dengan ruang untuk check-in harian, catatan syukur, prioritas, dan refleksi singkat. Dibuat untuk menemani proses mengenali diri dan membangun rutinitas yang lebih terarah.',
    bullets: ['Halaman refleksi harian tanpa tanggal', 'Ruang untuk prioritas dan catatan syukur', 'Format praktis untuk penggunaan rutin', 'Produk fisik dengan simulasi pengiriman'],
    details: 'Memuat daily check-in, tiga prioritas, gratitude notes, refleksi kebiasaan, weekly reset, dan halaman catatan bebas.'
  },
  {
    id: 'habit-tracker', name: '30-Day Habit Tracker', shortName: '30-Day Habit Tracker',
    category: 'Planner', categoryLabel: 'PELACAK KEBIASAAN', price: 29000,
    badge: 'Mudah dimulai', tone: 'sage', cover: 'sage', coverTitle: '30 days of showing up.', coverSub: 'A simple habit tracker.',
    type: 'digital', featured: true, rating: '4.8', ratingCount: '720',
    description: 'Template siap cetak untuk memantau satu hingga beberapa kebiasaan selama 30 hari. Fokus pada konsistensi dan kesadaran, bukan mengejar rangkaian hari yang sempurna.',
    bullets: ['Format PDF siap cetak', 'Tampilan sederhana dan mudah diisi', 'Ruang catatan untuk evaluasi mingguan', 'Akses digital setelah konfirmasi pesanan demo'],
    details: 'Berisi kalender kebiasaan 30 hari, tanda harian, refleksi mingguan, dan catatan progres.'
  },
  {
    id: 'weekly-focus', name: 'Weekly Focus Planner', shortName: 'Weekly Focus Planner',
    category: 'Planner', categoryLabel: 'PLANNER MINGGUAN', price: 39000,
    badge: 'Terbaru', tone: 'amber', cover: 'amber', coverTitle: 'Make the week count.', coverSub: 'Weekly focus planner.',
    type: 'digital', featured: true, rating: '4.8', ratingCount: '510',
    description: 'Planner mingguan untuk membantu memilah prioritas, membagi tugas, dan memberi ruang bagi istirahat. Cocok untuk menyusun minggu dengan lebih tenang dan terarah.',
    bullets: ['Ikhtisar mingguan dan prioritas utama', 'Daftar tugas dan ruang penjadwalan', 'Evaluasi akhir minggu', 'PDF digital yang bisa dicetak'],
    details: 'Mencakup weekly overview, tiga prioritas utama, blok jadwal, daftar tugas, catatan, dan weekly review.'
  },
  {
    id: 'habit-cue-cards', name: 'Habit Cue Cards', shortName: 'Habit Cue Cards',
    category: 'Aksesoris', categoryLabel: 'KARTU PENGINGAT', price: 59000,
    badge: 'Hadiah bermakna', tone: 'cream', cover: 'cream', coverTitle: 'A prompt for a better day.', coverSub: 'Habit cue cards.',
    type: 'physical', featured: false, rating: '4.9', ratingCount: '430',
    description: 'Sekumpulan kartu prompt untuk mengingatkanmu pada tindakan kecil, refleksi, dan kebiasaan yang ingin dibangun. Letakkan di meja, tas, atau area yang sering kamu lihat.',
    bullets: ['Prompt refleksi dan tindakan kecil', 'Mudah diletakkan di area aktivitas', 'Desain minimal dengan pesan singkat', 'Produk fisik dengan simulasi pengiriman'],
    details: 'Berisi prompt niat harian, pertanyaan refleksi, pengingat reset, dan kartu tindakan sederhana.'
  },
  {
    id: 'starter-kit', name: 'BetterHabits Starter Kit', shortName: 'BetterHabits Starter Kit',
    category: 'Aksesoris', categoryLabel: 'PAKET PEMULA', price: 149000,
    badge: 'Nilai terbaik', tone: 'forest', cover: 'dark', coverTitle: 'Start with intention.', coverSub: 'Your everyday habit kit.',
    type: 'physical', featured: false, rating: '4.9', ratingCount: '390',
    description: 'Paket pilihan untuk memulai perjalanan kebiasaan baik. Menggabungkan jurnal, kartu pengingat, dan panduan ringkas dalam satu paket praktis.',
    bullets: ['Kombinasi tools pilihan BetterHabits', 'Cocok sebagai paket awal atau hadiah', 'Mendukung refleksi dan pelacakan kebiasaan', 'Produk fisik dengan simulasi pengiriman'],
    details: 'Paket demo berisi jurnal awal, kartu pengingat pilihan, panduan singkat, dan sampul penyimpanan.'
  },
  {
    id: 'morning-ritual', name: 'Mindful Morning Cards', shortName: 'Mindful Morning Cards',
    category: 'Aksesoris', categoryLabel: 'KARTU REFLEKSI', price: 69000,
    badge: 'Pilihan Pagi', tone: 'sage', cover: 'sage', coverTitle: 'Begin with intention.', coverSub: 'Morning reflection cards.',
    type: 'physical', featured: true, rating: '4.9', ratingCount: '280',
    description: 'Kartu prompt singkat untuk memulai pagi dengan lebih sadar. Pilih satu kartu, baca pertanyaannya, lalu tentukan satu niat kecil untuk hari ini.',
    bullets: ['Prompt singkat untuk refleksi pagi', 'Mudah digunakan tanpa persiapan khusus', 'Mendorong niat dan perhatian harian', 'Produk fisik dengan simulasi pengiriman'],
    details: 'Termasuk prompt niat pagi, pemeriksaan energi, jeda mindful, dan refleksi harian.'
  },
  {
    id: 'habit-workbook', name: 'Habit Loop Workbook', shortName: 'Habit Loop Workbook',
    category: 'E-Book', categoryLabel: 'LEMBAR LATIHAN DIGITAL', price: 69000,
    badge: 'Pendalaman', tone: 'amber', cover: 'amber', coverTitle: 'Understand your patterns.', coverSub: 'Habit loop workbook.',
    type: 'digital', featured: false, rating: '4.9', ratingCount: '210',
    description: 'Workbook digital untuk memetakan pemicu, rutinitas, dan hasil dari kebiasaan sehari-hari. Berisi latihan yang membantumu mengevaluasi lingkungan dan pilihan rutinitas.',
    bullets: ['Lembar pemetaan pola kebiasaan', 'Prompt evaluasi lingkungan', 'Rencana tindakan yang bisa diisi', 'File PDF digital'],
    details: 'Memuat inventaris kebiasaan, peta pemicu, audit rutinitas, refleksi hasil, checklist lingkungan, dan rencana tindakan.'
  }
];


// Product covers are rendered with the shared CSS editorial mockup system.

const STORAGE_KEYS = {
  cart: 'bh4_cart_v1', wishlist: 'bh4_wishlist_v1', theme: 'bh4_theme_v1',
  coupon: 'bh4_coupon_v1', bundle: 'bh4_bundle_v1', tracker: 'bh4_tracker_v1',
  recentlyViewed: 'bh4_recently_viewed_v1', newsletter: 'bh4_newsletter_v1', orders: 'bh4_orders_v1',
  challenge: 'bh4_challenge_v1', savedPlans: 'bh4_saved_plans_v1', quoteFavorites: 'bh4_quote_favorites_v1', guideUsage: 'bh4_guide_usage_v1'
};

const BETTERHABITS_CONFIG = Object.freeze({
  shipping: Object.freeze({ freeThreshold: 250000, regularFee: 15000 }),
  coupons: Object.freeze({ HABIT10: 0.10, WELCOME15: 0.15 }),
  bundleRates: Object.freeze({ 2: 0.05, 3: 0.10, 4: 0.15 }),
  categories: Object.freeze(['E-Book', 'Buku', 'Planner', 'Aksesoris']),
  tracker: Object.freeze({ maxHabits: 12 }),
  newsletterLimit: 100,
  orderHistoryLimit: 8,
  guide: Object.freeze({ dailyLimit: 10, maxMessageLength: 1200, maxHistory: 8 }),
  challenge: Object.freeze({ days: 7 })
});

const memoryStore = new Map();
const WINDOW_NAME_PREFIX = '__BH4_STATE_V1__:';
let storageMode = 'localStorage';
let cart = readStore(STORAGE_KEYS.cart, []);
let wishlist = readStore(STORAGE_KEYS.wishlist, []);
let appliedCoupon = readStore(STORAGE_KEYS.coupon, null);
let appliedBundle = readStore(STORAGE_KEYS.bundle, null);
let activeModal = null;
let lastModalFocus = null;
let inertSnapshot = [];
let toastTimer = null;
let trackerState = null;
let currentCategory = 'all';
let currentQuickProduct = null;
let shopRenderCallback = null;
let lastAddedProduct = null;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const money = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(Number(value) || 0);
const getProduct = id => PRODUCTS.find(product => product.id === String(id));
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]));

// Normalize persisted values before any UI uses them. This protects the app
// from stale or malformed data left by earlier demos or manual storage edits.
cart = Array.isArray(cart) ? cart.filter(row => row && getProduct(row.id)).map(row => ({ id:String(row.id), qty:Math.max(1, Math.min(99, Math.floor(Number(row.qty) || 1))) })) : [];
wishlist = Array.isArray(wishlist) ? [...new Set(wishlist.map(String).filter(id => Boolean(getProduct(id))))] : [];
if (!appliedBundle || !Array.isArray(appliedBundle.ids)) appliedBundle = null;
if (!Object.prototype.hasOwnProperty.call(BETTERHABITS_CONFIG.coupons, appliedCoupon)) appliedCoupon = null;

/* ---------- Storage adapter with graceful fallbacks ---------- */
function safeParse(value, fallback) {
  if (value === null || value === undefined) return fallback;
  try { return JSON.parse(value); } catch { return fallback; }
}
function cookieRead(key) {
  try {
    const prefix = encodeURIComponent(key) + '=';
    const pair = document.cookie.split('; ').find(part => part.startsWith(prefix));
    return pair ? decodeURIComponent(pair.slice(prefix.length)) : null;
  } catch { return null; }
}
function readWindowNameStore() {
  try {
    const raw = String(window.name || '');
    if (!raw.startsWith(WINDOW_NAME_PREFIX)) return {};
    const parsed = JSON.parse(raw.slice(WINDOW_NAME_PREFIX.length));
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch { return {}; }
}
function writeWindowNameStore(key, value) {
  try {
    const previous = String(window.name || '');
    const data = readWindowNameStore();
    if (previous && !previous.startsWith(WINDOW_NAME_PREFIX) && !Object.prototype.hasOwnProperty.call(data, '__previous')) {
      data.__previous = previous.slice(0, 1200);
    }
    data[key] = value;
    window.name = WINDOW_NAME_PREFIX + JSON.stringify(data);
    return String(window.name).startsWith(WINDOW_NAME_PREFIX);
  } catch { return false; }
}
function readStore(key, fallback) {
  const adapters = [
    () => window.localStorage.getItem(key),
    () => window.sessionStorage.getItem(key),
    () => cookieRead(key),
    () => {
      const data = readWindowNameStore();
      return Object.prototype.hasOwnProperty.call(data, key) ? JSON.stringify(data[key]) : null;
    }
  ];
  for (let index = 0; index < adapters.length; index++) {
    try {
      const raw = adapters[index]();
      if (raw !== null && raw !== undefined) {
        const value = safeParse(raw, undefined);
        if (value !== undefined) {
          storageMode = ['localStorage','sessionStorage','cookie','window.name'][index];
          return value;
        }
      }
    } catch { /* lanjut ke adapter berikutnya */ }
  }
  if (memoryStore.has(key)) { storageMode = 'memori sementara'; return memoryStore.get(key); }
  return fallback;
}
function writeStore(key, value) {
  const serialized = JSON.stringify(value);
  try { window.localStorage.setItem(key, serialized); storageMode = 'localStorage'; return true; } catch { /* lanjut */ }
  try { window.sessionStorage.setItem(key, serialized); storageMode = 'sessionStorage'; return true; } catch { /* lanjut */ }
  try {
    document.cookie = `${encodeURIComponent(key)}=${encodeURIComponent(serialized)}; Path=/; Max-Age=2592000; SameSite=Lax`;
    if (cookieRead(key) === serialized) { storageMode = 'cookie'; return true; }
  } catch { /* lanjut */ }
  if (writeWindowNameStore(key, value)) { storageMode = 'window.name'; return true; }
  memoryStore.set(key, value);
  storageMode = 'memori sementara';
  return false;
}
function detectStorageMode() {
  const testKey = '__bh4_storage_probe__';
  try { window.localStorage.setItem(testKey, '1'); window.localStorage.removeItem(testKey); storageMode = 'localStorage'; return storageMode; } catch {}
  try { window.sessionStorage.setItem(testKey, '1'); window.sessionStorage.removeItem(testKey); storageMode = 'sessionStorage'; return storageMode; } catch {}
  try { document.cookie = `${testKey}=1; Path=/; Max-Age=30; SameSite=Lax`; if (cookieRead(testKey) === '1') { storageMode = 'cookie'; return storageMode; } } catch {}
  if (writeWindowNameStore(testKey, '1') && readWindowNameStore()[testKey] === '1') { storageMode = 'window.name'; return storageMode; }
  storageMode = 'memori sementara';
  return storageMode;
}
function getStorageNotice() {
  if (storageMode === 'localStorage') return 'Data disimpan di browser pada perangkat ini.';
  if (storageMode === 'memori sementara') return 'Penyimpanan browser dibatasi. Data hanya bertahan selama halaman terbuka.';
  return `Penyimpanan menggunakan ${storageMode}; data mengikuti batasan browser.`;
}

/* ---------- Common UI ---------- */
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function updateCartBadges() {
  const count = cart.reduce((sum, item) => sum + Number(item.qty || 0), 0);
  $$('[data-cart-count]').forEach(node => node.textContent = String(count));
}
function initConfigLabels() {
  $$('[data-shipping-threshold]').forEach(node => { node.textContent = money(BETTERHABITS_CONFIG.shipping.freeThreshold); });
  const promoText = Object.entries(BETTERHABITS_CONFIG.coupons)
    .map(([code, rate]) => `${code} (${Math.round(rate * 100)}%)`)
    .join(' · ');
  $$('[data-promo-list]').forEach(node => { node.textContent = promoText; });
}
function promoCodeSummary() {
  return Object.entries(BETTERHABITS_CONFIG.coupons)
    .map(([code, rate]) => `${code} (${Math.round(rate * 100)}%)`)
    .join(' atau ');
}
function applyTheme(theme, persist = true) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  if (persist) writeStore(STORAGE_KEYS.theme, next);
  $$('.theme-toggle').forEach(button => {
    button.innerHTML = next === 'dark'
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"></path></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.1A8.4 8.4 0 0 1 9.9 3.5 8.7 8.7 0 1 0 20.5 14.1Z"></path></svg>';
    button.setAttribute('aria-label', next === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    button.setAttribute('aria-pressed', String(next === 'dark'));
    button.title = next === 'dark' ? 'Gunakan mode terang' : 'Gunakan mode gelap';
  });
}
function initTheme() {
  const saved = readStore(STORAGE_KEYS.theme, 'light');
  applyTheme(saved, false);
  $$('.theme-toggle').forEach(button => button.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  }));
}
function initMobileMenu() {
  const toggle = $('#menuToggle');
  const menu = $('#navLinks');
  if (!toggle || !menu) return;
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '×' : '☰';
  });
  document.addEventListener('click', event => {
    const target = event.target instanceof Element ? event.target : event.target?.parentElement;
    if (target && !menu.contains(target) && !toggle.contains(target)) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
      toggle.focus();
    }
  });
}
function initReveal(root = document) {
  const nodes = $$('[data-reveal]:not(.revealed)', root);
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    nodes.forEach(node => node.classList.add('revealed'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08, rootMargin: '0px 0px -28px 0px' });
  nodes.forEach((node, index) => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * .92 && rect.bottom > 0) {
      node.classList.add('revealed');
    } else {
      node.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 65}ms`);
      observer.observe(node);
    }
  });
}
function initBackToTop() {
  const button = $('.back-top');
  if (!button) return;
  const update = () => button.classList.toggle('visible', window.scrollY > 450);
  window.addEventListener('scroll', update, { passive: true });
  update();
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
function refreshShopCatalog() {
  if (typeof shopRenderCallback === 'function') shopRenderCallback();
}
function populateSearchSuggestions() {
  const list = $('#productSuggestions');
  if (!list) return;
  list.innerHTML = PRODUCTS.map(product => `<option value="${escapeHTML(product.name)}"></option>`).join('');
}
function initGlobalSearch() {
  const navInputs = $$('.nav-search input[name="q"]');
  const catalogInput = $('#productSearch');
  const syncQuery = (value, updateUrl = false) => {
    const query = String(value || '');
    navInputs.forEach(input => { if (input.value !== query) input.value = query; });
    if (catalogInput && catalogInput.value !== query) catalogInput.value = query;
    if (updateUrl && document.body.dataset.page === 'produk') {
      const url = new URL(location.href);
      if (query.trim()) url.searchParams.set('q', query.trim());
      else url.searchParams.delete('q');
      history.replaceState({ ...history.state, search: query.trim() }, '', url);
    }
  };

  navInputs.forEach(input => input.addEventListener('input', () => {
    if (document.body.dataset.page === 'produk') {
      syncQuery(input.value, true);
      refreshShopCatalog();
    }
  }));
  catalogInput?.addEventListener('input', () => {
    syncQuery(catalogInput.value, true);
  });
  $$('.nav-search').forEach(form => {
    form.addEventListener('submit', event => {
      const input = $('input[name="q"]', form);
      const query = input?.value.trim() || '';
      if (!query) { event.preventDefault(); showToast('Masukkan kata kunci produk terlebih dahulu.'); return; }
      if (document.body.dataset.page === 'produk') {
        event.preventDefault();
        syncQuery(query, true);
        refreshShopCatalog();
        catalogInput?.focus();
      }
    });
  });
}
function initPageYear() { $$('[data-year]').forEach(node => node.textContent = String(new Date().getFullYear())); }

/* ---------- Accessible modal manager ---------- */
function modalFocusable(modal) {
  return $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])', modal)
    .filter(element => !element.closest('[aria-hidden="true"]') && element.getClientRects().length > 0);
}
function setBackgroundInert(enable) {
  if (enable) {
    inertSnapshot = [...document.body.children]
      .filter(node => !node.classList.contains('modal-backdrop'))
      .map(node => ({ node, inert: node.inert, ariaHidden: node.getAttribute('aria-hidden') }));
    inertSnapshot.forEach(({ node }) => { node.inert = true; node.setAttribute('aria-hidden', 'true'); });
  } else {
    inertSnapshot.forEach(({ node, inert, ariaHidden }) => {
      node.inert = inert;
      if (ariaHidden === null) node.removeAttribute('aria-hidden');
      else node.setAttribute('aria-hidden', ariaHidden);
    });
    inertSnapshot = [];
  }
}
function openModal(modal, opener = document.activeElement) {
  if (!modal) return;
  if (activeModal && activeModal !== modal) closeModal();
  lastModalFocus = opener;
  activeModal = modal;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setBackgroundInert(true);
  requestAnimationFrame(() => {
    const initial = $('[data-modal-initial-focus]', modal) || modalFocusable(modal)[0] || $('[role="dialog"]', modal);
    initial?.focus({ preventScroll: true });
  });
}
function closeModal() {
  if (!activeModal) return;
  const closing = activeModal;
  closing.classList.remove('open');
  closing.setAttribute('aria-hidden', 'true');
  activeModal = null;
  document.body.classList.remove('modal-open');
  setBackgroundInert(false);
  let target = lastModalFocus;
  lastModalFocus = null;
  if (!target || !target.isConnected || !target.getClientRects().length) {
    target = document.querySelector('.cart-page-heading h2') || document.querySelector('main h1') || document.querySelector('.brand');
  }
  if (target && target.isConnected && typeof target.focus === 'function') requestAnimationFrame(() => target.focus({ preventScroll: true }));
}
function trapModalFocus(event) {
  if (!activeModal || !activeModal.classList.contains('open')) return false;
  if (event.key === 'Escape') { event.preventDefault(); closeModal(); return true; }
  if (event.key !== 'Tab') return false;
  const items = modalFocusable(activeModal);
  if (!items.length) { event.preventDefault(); $('[role="dialog"]', activeModal)?.focus(); return true; }
  const first = items[0], last = items[items.length - 1];
  if (event.shiftKey && (document.activeElement === first || !activeModal.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && (document.activeElement === last || !activeModal.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
  return true;
}

/* ---------- Product presentation ---------- */
function coverMarkup(product, extraClass = '', altText = '') {
  const title = product.coverTitle || product.shortName || product.name;
  const subtitle = product.coverSub || 'Small Changes, Big Impact.';
  const tone = product.cover || 'forest';
  return `<div class="product-cover ${escapeHTML(`cover-${tone}`)} ${escapeHTML(extraClass)}" role="img" aria-label="${escapeHTML(altText || `Sampul ${product.name} BetterHabits`)}">
    <span class="cover-brand">BETTERHABITS · NOTES</span>
    <strong>${escapeHTML(title)}</strong>
    <em>${escapeHTML(subtitle)}</em>
    <span class="cover-edition">SMALL CHANGES · BIG IMPACT</span>
  </div>`;
}
function productCard(product, compact = false) {
  const wished = wishlist.includes(product.id);
  const bestSeller = /best seller|terlaris/i.test(product.badge || '');
  const badgeClass = bestSeller ? 'best-seller' : /terbaru/i.test(product.badge || '') ? 'new-badge' : 'community-badge';
  return `<article class="product-card${compact ? ' compact-card' : ''}" data-reveal>
    <div class="product-art" data-tone="${escapeHTML(product.tone)}">
      <span class="product-art-deco" aria-hidden="true">✳</span>
      ${coverMarkup(product, 'product-card-cover', `Sampul ilustratif ${product.name} BetterHabits.`)}
      ${product.badge ? `<span class="product-badge ${badgeClass}">${escapeHTML(product.badge)}</span>` : ''}
      <button type="button" class="wishlist-btn" data-wish="${escapeHTML(product.id)}" aria-pressed="${wished}" aria-label="${wished ? 'Hapus ' + escapeHTML(product.name) + ' dari favorit' : 'Simpan ' + escapeHTML(product.name) + ' ke favorit'}">${wished ? '♥' : '♡'}</button>
    </div>
    <div class="product-meta">
      <span class="product-category">${escapeHTML(product.categoryLabel)}</span>
      <button type="button" class="product-name product-name-button" data-quick="${escapeHTML(product.id)}">${escapeHTML(product.name)}</button>
      <div class="product-price-row"><span class="product-price">${money(product.price)}</span>${product.oldPrice ? `<span class="product-old">${money(product.oldPrice)}</span>` : ''}</div>
      <div class="product-rating">★ ${escapeHTML(product.rating)} <span>· ${escapeHTML(product.ratingCount)} penilaian demo</span></div>
      <div class="product-actions"><button type="button" class="add-cart" data-add="${escapeHTML(product.id)}">Tambah +</button><button type="button" class="view-detail" data-quick="${escapeHTML(product.id)}">Lihat detail</button></div>
    </div>
  </article>`;
}
function renderProducts(target, items, compact = false) {
  if (!target) return;
  target.innerHTML = items.length
    ? items.map(product => productCard(product, compact)).join('')
    : `<div class="empty-results"><strong>Belum ada produk yang cocok.</strong><p>Coba kata kunci atau kategori lain.</p><button class="btn btn-outline btn-small" type="button" data-reset-products>Reset pencarian</button></div>`;
  initReveal();
}
function initHomeProducts() {
  const featured = ['reset-blueprint', 'daily-journal', 'habit-tracker', 'morning-ritual'].map(getProduct).filter(Boolean);
  renderProducts($('#homeProducts'), featured);
}
function initShopPage() {
  const grid = $('#allProducts');
  if (!grid) return;
  const params = new URLSearchParams(location.search);
  const categoryFromUrl = params.get('kategori') || params.get('category');
  const validCategories = BETTERHABITS_CONFIG.categories;
  if (validCategories.includes(categoryFromUrl)) currentCategory = categoryFromUrl;
  const search = $('#productSearch');
  if (search) search.value = params.get('q') || '';
  $('#navSearch') && ($('#navSearch').value = params.get('q') || '');
  $$('[data-category]').forEach(button => button.classList.toggle('active', button.dataset.category === currentCategory));

  const filterAndRender = () => {
    const query = (search?.value || '').trim().toLowerCase();
    const sort = $('#productSort')?.value || 'featured';
    let results = PRODUCTS.filter(product => {
      const categoryMatch = currentCategory === 'all' || product.category === currentCategory;
      const searchable = `${product.name} ${product.category} ${product.categoryLabel} ${product.description}`.toLowerCase();
      return categoryMatch && searchable.includes(query);
    });
    if (sort === 'price-asc') results.sort((a,b) => a.price-b.price);
    if (sort === 'price-desc') results.sort((a,b) => b.price-a.price);
    if (sort === 'name') results.sort((a,b) => a.name.localeCompare(b.name, 'id'));
    if (sort === 'rating') results.sort((a,b) => Number(b.rating)-Number(a.rating));
    if (sort === 'featured') results.sort((a,b) => Number(b.featured)-Number(a.featured));
    $('#catalogCount').textContent = `Menampilkan ${results.length} dari ${PRODUCTS.length} produk`;
    renderProducts(grid, results);
    renderWishlist();
  };
  shopRenderCallback = filterAndRender;
  search?.addEventListener('input', filterAndRender);
  $('#productSort')?.addEventListener('change', filterAndRender);
  $$('[data-category]').forEach(button => button.addEventListener('click', () => {
    currentCategory = button.dataset.category;
    $$('[data-category]').forEach(item => item.classList.toggle('active', item === button));
    const url = new URL(location.href);
    if (currentCategory === 'all') url.searchParams.delete('kategori'); else url.searchParams.set('kategori', currentCategory);
    history.replaceState({}, '', url);
    filterAndRender();
  }));
  filterAndRender();
  const highlightId = params.get('highlight');
  if (highlightId && getProduct(highlightId)) {
    window.setTimeout(() => {
      const opener = [...document.querySelectorAll('[data-quick]')].find(node => node.dataset.quick === highlightId) || document.querySelector('main h1');
      openQuickView(highlightId, opener);
    }, 80);
  }
}

/* ---------- Wishlist with management panel ---------- */
function saveWishlist() { writeStore(STORAGE_KEYS.wishlist, wishlist); }
function updateWishlistUI() {
  const count = wishlist.length;
  if ($('#wishlistCount')) $('#wishlistCount').textContent = String(count);
  $$('[data-wish]').forEach(button => {
    const active = wishlist.includes(button.dataset.wish);
    button.textContent = active ? '♥' : '♡';
    button.setAttribute('aria-pressed', String(active));
    const product = getProduct(button.dataset.wish);
    button.setAttribute('aria-label', active ? `Hapus ${product?.name || 'produk'} dari favorit` : `Simpan ${product?.name || 'produk'} ke favorit`);
  });
}
function toggleWishlist(id) {
  const product = getProduct(id);
  if (!product) return;
  if (wishlist.includes(id)) { wishlist = wishlist.filter(item => item !== id); showToast('Produk dihapus dari favorit.'); }
  else { wishlist.push(id); showToast('Produk disimpan ke daftar favorit.'); }
  saveWishlist();
  updateWishlistUI();
  renderWishlist();
}
function renderWishlist() {
  const grid = $('#wishlistGrid');
  if (!grid) return;
  const items = wishlist.map(getProduct).filter(Boolean);
  if (items.length) renderProducts(grid, items, true);
  else grid.innerHTML = '';
  $('#wishlistEmpty')?.classList.toggle('hidden', items.length > 0);
  $('#wishlistAddAll')?.toggleAttribute('disabled', items.length === 0);
  $('#wishlistClearAll')?.toggleAttribute('disabled', items.length === 0);
  updateWishlistUI();
}
function clearWishlist() {
  if (!wishlist.length) return;
  wishlist = [];
  saveWishlist();
  renderWishlist();
  showToast('Daftar favorit sudah dikosongkan.');
}
function addWishlistToCart() {
  const items = wishlist.map(getProduct).filter(Boolean);
  if (!items.length) { showToast('Belum ada produk di daftar favorit.'); return; }
  items.forEach(product => {
    const existing = cart.find(row => row.id === product.id);
    if (existing) existing.qty = Math.min(99, existing.qty + 1);
    else cart.push({ id: product.id, qty: 1 });
  });
  saveCart();
  showToast(`${items.length} produk favorit ditambahkan ke keranjang.`);
  openMiniCartDrawer(items[items.length - 1]);
}
function initWishlistPanel() {
  const panel = $('#wishlistPanel');
  const toggle = $('#toggleWishlistPanel');
  if (!panel || !toggle) return;
  toggle.addEventListener('click', () => {
    const willOpen = panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !willOpen);
    toggle.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) { renderWishlist(); initReveal(); panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }
  });
  $('#closeWishlistPanel')?.addEventListener('click', () => { panel.classList.add('hidden'); toggle.setAttribute('aria-expanded','false'); toggle.focus(); });
  $('#wishlistAddAll')?.addEventListener('click', addWishlistToCart);
  $('#wishlistClearAll')?.addEventListener('click', clearWishlist);
  renderWishlist();
}

/* ---------- Product quick view (detail stays inside produk.html) ---------- */
let quickQuantity = 1;
function openQuickView(id, opener = document.activeElement) {
  const product = getProduct(id);
  if (!product) return;
  currentQuickProduct = product;
  rememberRecentlyViewed(product.id);
  quickQuantity = 1;
  if (!$('#quickModal')) return;
  $('#quickCategory').textContent = product.categoryLabel;
  $('#quickBadge').innerHTML = product.badge ? `<span class="quick-badge-inline">${escapeHTML(product.badge)}</span>` : '';
  $('#quickTitle').textContent = product.name;
  $('#quickPrice').textContent = money(product.price);
  $('#quickOldPrice').textContent = product.oldPrice ? money(product.oldPrice) : '';
  $('#quickOldPrice').hidden = !product.oldPrice;
  $('#quickRating').textContent = `★ ${product.rating} · ${product.ratingCount} penilaian demo`;
  $('#quickDescription').textContent = product.description;
  $('#quickDetails').textContent = product.details;
  $('#quickArt').innerHTML = `<span class="product-art-deco" aria-hidden="true">✳</span>${coverMarkup(product, 'quick-product-cover', `Sampul ilustratif ${product.name} BetterHabits.`)}`;
  $('#quickBullets').innerHTML = product.bullets.map(item => `<li>${escapeHTML(item)}</li>`).join('');
  $('#quickType').textContent = product.type === 'physical' ? 'Produk fisik' : 'Produk digital';
  $('#quickDelivery').textContent = product.type === 'physical' ? 'Pengiriman demo' : 'Akses digital demo';
  $('#quickQtyValue').textContent = '1';
  $('#quickAdd').dataset.add = product.id;
  $('#quickAdd').dataset.quantity = '1';
  renderRecentlyViewed();
  openModal($('#quickModal'), opener);
}
function rememberRecentlyViewed(id) {
  let recent = readStore(STORAGE_KEYS.recentlyViewed, []);
  if (!Array.isArray(recent)) recent = [];
  recent = [String(id), ...recent.map(String).filter(item => item !== String(id))].slice(0, 6);
  writeStore(STORAGE_KEYS.recentlyViewed, recent);
}
function renderRecentlyViewed() {
  const panel = $('#recentlyViewedPanel');
  const grid = $('#recentlyViewedGrid');
  if (!panel || !grid) return;
  const ids = readStore(STORAGE_KEYS.recentlyViewed, []);
  const items = (Array.isArray(ids) ? ids : []).map(getProduct).filter(Boolean);
  panel.classList.toggle('hidden', items.length === 0);
  if (items.length) renderProducts(grid, items, true);
  else grid.innerHTML = '';
}
function initRecentlyViewed() {
  renderRecentlyViewed();
  $('#clearRecentlyViewed')?.addEventListener('click', () => {
    writeStore(STORAGE_KEYS.recentlyViewed, []);
    renderRecentlyViewed();
    showToast('Riwayat produk yang dilihat dihapus.');
  });
}

/* ---------- Cart and discount calculation ---------- */
function saveCart() { writeStore(STORAGE_KEYS.cart, cart); updateCartBadges(); renderCartPage(); }
function addToCart(id, quantity = 1, showDrawer = true) {
  const product = getProduct(id);
  if (!product) return;
  const qty = Math.max(1, Math.min(99, Number(quantity) || 1));
  const existing = cart.find(item => item.id === id);
  if (existing) existing.qty = Math.min(99, existing.qty + qty);
  else cart.push({ id, qty });
  saveCart();
  if (showDrawer) openMiniCartDrawer(product);
}
function changeCartQuantity(id, delta) {
  const item = cart.find(row => row.id === id);
  if (!item) return;
  item.qty = Math.max(0, Math.min(99, item.qty + delta));
  if (item.qty === 0) cart = cart.filter(row => row.id !== id);
  saveCart();
}
function removeCartItem(id) {
  cart = cart.filter(row => row.id !== id);
  saveCart();
  showToast('Produk dihapus dari keranjang.');
}
function cartDetails() {
  return cart.map(row => {
    const product = getProduct(row.id);
    return product ? { ...product, qty: Math.max(1, Number(row.qty) || 1) } : null;
  }).filter(Boolean);
}
function getBundleRate(count) { return count >= 4 ? BETTERHABITS_CONFIG.bundleRates[4] : BETTERHABITS_CONFIG.bundleRates[count] || 0; }
function cartTotals() {
  const items = cartDetails();
  const subtotal = items.reduce((sum,item) => sum + item.price * item.qty, 0);
  const physicalSubtotal = items.filter(item => item.type === 'physical').reduce((sum,item) => sum + item.price * item.qty, 0);
  const shipping = physicalSubtotal <= 0 || physicalSubtotal >= BETTERHABITS_CONFIG.shipping.freeThreshold ? 0 : BETTERHABITS_CONFIG.shipping.regularFee;

  // Bundle discount applies only to selected bundle products still present in the cart.
  let bundleIds = Array.isArray(appliedBundle?.ids)
    ? [...new Set(appliedBundle.ids.map(String).filter(id => Boolean(getProduct(id))))]
    : [];
  const availableBundleIds = bundleIds.filter(id => items.some(item => item.id === id));
  if (availableBundleIds.length < 2) {
    bundleIds = [];
    if (appliedBundle) { appliedBundle = null; writeStore(STORAGE_KEYS.bundle, null); }
  } else {
    bundleIds = availableBundleIds;
  }
  // Satu bundel berisi satu unit dari setiap produk yang dipilih.
  // Jika pelanggan punya jumlah tambahan di keranjang, unit ekstra tidak ikut didiskon.
  const bundleSubtotal = items
    .filter(item => bundleIds.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);
  const bundleRate = getBundleRate(bundleIds.length);
  const bundleDiscount = Math.round(bundleSubtotal * bundleRate);

  const couponRate = BETTERHABITS_CONFIG.coupons[appliedCoupon] || 0;
  const couponDiscount = Math.round(subtotal * couponRate);
  // Promo and bundle discounts do not stack. The customer receives the larger valid saving.
  const useCoupon = couponDiscount > bundleDiscount;
  const discount = Math.max(bundleDiscount, couponDiscount);
  const discountLabel = discount === 0 ? 'Diskon' : useCoupon ? `Kupon ${appliedCoupon}` : `Diskon paket (${Math.round(bundleRate*100)}%)`;
  return { items, subtotal, physicalSubtotal, shipping, discount, total: Math.max(0, subtotal + shipping - discount), discountLabel, useCoupon, bundleDiscount, couponDiscount };
}
function renderCartPage() {
  const target = $('#cartItems');
  if (!target) return;
  const totals = cartTotals();
  const empty = totals.items.length === 0;
  $('#emptyCart')?.classList.toggle('hidden', !empty);
  $('#cartLayout')?.classList.toggle('hidden', empty);
  $('#cartItemCount').textContent = `${totals.items.reduce((sum,item)=>sum+item.qty,0)} produk`;
  target.innerHTML = totals.items.map(item => `<article class="cart-item">
    <div class="cart-thumb" data-tone="${escapeHTML(item.tone)}">${coverMarkup(item)}</div>
    <div><div class="cart-item-name">${escapeHTML(item.name)}</div><div class="cart-item-category">${escapeHTML(item.categoryLabel)}</div><span class="format-chip ${item.type === 'digital' ? 'is-digital' : 'is-physical'}">${item.type === 'digital' ? 'Akses digital · tanpa ongkir' : 'Produk fisik · ongkir berlaku'}</span><div class="cart-item-price">${money(item.price)}</div><div class="cart-item-actions"><div class="quantity-control" aria-label="Jumlah ${escapeHTML(item.name)}"><button type="button" data-minus="${escapeHTML(item.id)}" aria-label="Kurangi jumlah ${escapeHTML(item.name)}">−</button><span>${item.qty}</span><button type="button" data-plus="${escapeHTML(item.id)}" aria-label="Tambah jumlah ${escapeHTML(item.name)}">+</button></div><button type="button" class="remove-item" data-remove="${escapeHTML(item.id)}">Hapus</button></div></div>
    <strong class="cart-item-total">${money(item.price * item.qty)}</strong>
  </article>`).join('');
  $('#subtotal').textContent = money(totals.subtotal);
  $('#discount').textContent = totals.discount ? `−${money(totals.discount)}` : money(0);
  $('#discountLabel').textContent = totals.discountLabel;
  $('#shippingCost').textContent = money(totals.shipping);
  $('#grandTotal').textContent = money(totals.total);

  const progress = Math.min(100, totals.physicalSubtotal / BETTERHABITS_CONFIG.shipping.freeThreshold * 100);
  $('#shippingProgress').style.width = `${progress}%`;
  const remaining = Math.max(0, BETTERHABITS_CONFIG.shipping.freeThreshold - totals.physicalSubtotal);
  $('#shippingMessage').textContent = !totals.physicalSubtotal ? 'Tambahkan produk fisik untuk membuka benefit pengiriman.' : remaining > 0 ? `Tambah produk fisik senilai ${money(remaining)} untuk mendapatkan gratis ongkir.` : 'Selamat! Subtotal produk fisikmu sudah memenuhi gratis ongkir.';
  if (appliedCoupon && !Object.prototype.hasOwnProperty.call(BETTERHABITS_CONFIG.coupons, appliedCoupon)) { appliedCoupon = null; writeStore(STORAGE_KEYS.coupon, null); }
  if ($('#couponCode') && appliedCoupon && !$('#couponCode').value) $('#couponCode').value = appliedCoupon;
  $('#couponMessage').textContent = appliedCoupon ? `Kode ${appliedCoupon} tersimpan. Diskon kupon dan paket tidak ditumpuk.` : `Kode tersedia: ${promoCodeSummary()}.`;
  const comparison = $('#discountComparison');
  if (comparison) {
    if (totals.bundleDiscount > 0 && totals.couponDiscount > 0) {
      const winner = totals.bundleDiscount > totals.couponDiscount ? 'paket' : totals.couponDiscount > totals.bundleDiscount ? 'kupon' : 'keduanya sama besar';
      comparison.textContent = `Diskon paket ${money(totals.bundleDiscount)} · kupon ${money(totals.couponDiscount)}. Dipakai: ${winner}.`;
    } else if (totals.bundleDiscount > 0) comparison.textContent = `Diskon paket menghemat ${money(totals.bundleDiscount)}. Tambahkan kupon untuk membandingkan potongan.`;
    else if (totals.couponDiscount > 0) comparison.textContent = `Kupon menghemat ${money(totals.couponDiscount)}. Diskon paket yang lebih besar akan dipilih otomatis.`;
    else comparison.textContent = 'Diskon paket dan kupon tidak ditumpuk; sistem memilih potongan terbesar.';
  }
  updateCartBadges();
}
function applyCoupon() {
  const input = $('#couponCode');
  const message = $('#couponMessage');
  if (!input || !message) return;
  const code = input.value.trim().toUpperCase();
  if (!cart.length) { message.textContent = 'Tambahkan produk sebelum menggunakan kode promo.'; return; }
  if (!Object.prototype.hasOwnProperty.call(BETTERHABITS_CONFIG.coupons, code)) {
    appliedCoupon = null;
    writeStore(STORAGE_KEYS.coupon, null);
    renderCartPage();
    message.textContent = `Kode tidak ditemukan. Coba ${promoCodeSummary()}.`;
    return;
  }
  appliedCoupon = code;
  writeStore(STORAGE_KEYS.coupon, appliedCoupon);
  renderCartPage();
  showToast(`Kode ${code} berhasil diterapkan.`);
}
function initCoupon() { $('#applyCoupon')?.addEventListener('click', applyCoupon); $('#couponCode')?.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); applyCoupon(); } }); }

/* ---------- Bundle Builder on produk.html ---------- */
function selectedBundleProducts() { return $$('[data-bundle-select]:checked').map(input => getProduct(input.dataset.bundleSelect)).filter(Boolean); }
function renderBundleBuilder() {
  if (!$('#bundleChoices')) return;
  const selected = selectedBundleProducts();
  const subtotal = selected.reduce((sum,item) => sum + item.price, 0);
  const rate = getBundleRate(selected.length);
  const discount = Math.round(subtotal * rate);
  $('#bundleCount').textContent = selected.length ? `${selected.length} produk dipilih: ${selected.map(item=>item.shortName).join(', ')}` : 'Belum ada produk dipilih.';
  const policy = $('#bundlePolicyNote');
  if (policy) policy.textContent = selected.length < 2 ? 'Pilih minimal 2 produk. Diskon 5% mulai dari 2 produk, 10% untuk 3, dan 15% untuk 4 atau lebih.' : `Paket ${selected.length} produk mendapatkan diskon ${Math.round(rate*100)}%. Saat checkout, sistem membandingkannya dengan kupon dan memakai potongan terbesar.`;
  $('#bundleSubtotal').textContent = money(subtotal);
  $('#bundleDiscount').textContent = `−${money(discount)} (${Math.round(rate*100)}%)`;
  $('#bundleTotal').textContent = money(subtotal - discount);
  $('#bundleTierProgress').style.width = `${Math.min(100, selected.length/4*100)}%`;
  $('#addBundleToCart').disabled = selected.length < 2;
}
function initBundleBuilder() {
  const root = $('#bundleChoices');
  if (!root) return;
  const options = PRODUCTS.filter(item => item.id !== 'starter-kit');
  const savedBundleIds = Array.isArray(appliedBundle?.ids) ? appliedBundle.ids.map(String) : [];
  root.innerHTML = options.map(product => `<label class="bundle-choice"><input type="checkbox" data-bundle-select="${escapeHTML(product.id)}" ${savedBundleIds.includes(product.id) ? 'checked' : ''}><span class="bundle-cover ${escapeHTML(product.cover)}">${escapeHTML(product.shortName)}</span><span><strong>${escapeHTML(product.name)}</strong><small>${money(product.price)} · ${escapeHTML(product.categoryLabel)}</small></span></label>`).join('');
  root.addEventListener('change', () => {
    const selected = selectedBundleProducts();
    appliedBundle = selected.length >= 2 ? { ids:selected.map(item => item.id), createdAt:Date.now() } : null;
    writeStore(STORAGE_KEYS.bundle, appliedBundle);
    renderBundleBuilder();
  });
  $('#addBundleToCart')?.addEventListener('click', () => {
    const selected = selectedBundleProducts();
    if (selected.length < 2) { showToast('Pilih minimal dua produk untuk membuat paket.'); return; }
    selected.forEach(product => {
      const existing = cart.find(item => item.id === product.id);
      if (existing) existing.qty = Math.min(99, existing.qty + 1); else cart.push({ id: product.id, qty: 1 });
    });
    appliedBundle = { ids: selected.map(item=>item.id), createdAt: Date.now() };
    appliedCoupon = null;
    writeStore(STORAGE_KEYS.bundle, appliedBundle);
    writeStore(STORAGE_KEYS.coupon, null);
    saveCart();
    location.href = 'keranjang.html';
  });
  renderBundleBuilder();
}

/* ---------- Habit Starter Quiz on index.html ---------- */
const QUIZ_RECOMMENDATIONS = {
  focus: { title:'Beri ruang untuk fokus.', text:'Mulai dengan mengurangi distraksi dan menata prioritas. Pilihan ini dapat membantumu menyusun hari dengan lebih tenang.', ids:['weekly-focus','reset-blueprint'] },
  consistency: { title:'Buat rutinitas lebih mudah diulang.', text:'Pilih kebiasaan kecil, beri pengingat yang terlihat, lalu pantau langkahmu tanpa mengejar kesempurnaan.', ids:['habit-tracker','morning-ritual'] },
  planning: { title:'Susun hari dengan lebih terarah.', text:'Mulai dengan menuliskan prioritas dan membuat ruang untuk refleksi mingguan.', ids:['weekly-focus','daily-journal'] },
  mindful: { title:'Mulai dengan check-in sederhana.', text:'Prompt refleksi dan jurnal dapat membantumu berhenti sejenak dan memberi niat pada aktivitas harian.', ids:['morning-ritual','daily-journal'] }
};
function initHabitQuiz() {
  const form = $('#habitQuizForm');
  if (!form) return;
  const result = $('#quizResult');
  const progressTrack = $('.quiz-progress');
  const setProgress = value => { $('#quizProgressBar').style.width = `${value}%`; progressTrack?.setAttribute('aria-valuenow', String(value)); };
  setProgress(0);
  form.addEventListener('change', () => {
    const data = new FormData(form);
    const count = Number(Boolean(data.get('goal'))) + Number(Boolean(data.get('barrier')));
    setProgress(count * 50);
    $('#quizStepLabel').textContent = count === 2 ? 'Jawaban lengkap' : `Terjawab ${count} dari 2`;
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const goal = data.get('goal');
    const barrier = data.get('barrier');
    const recommendation = QUIZ_RECOMMENDATIONS[goal] || QUIZ_RECOMMENDATIONS.consistency;
    let ids = [...recommendation.ids];
    if (barrier === 'starting') ids = ['reset-blueprint','habit-tracker'];
    if (barrier === 'overwhelmed') ids = ['weekly-focus','daily-journal'];
    if (barrier === 'forgetting') ids = ['morning-ritual','habit-cue-cards'];
    $('#quizResultTitle').textContent = recommendation.title;
    $('#quizResultText').textContent = recommendation.text;
    $('#quizResultProducts').innerHTML = ids.map(id => getProduct(id)).filter(Boolean).map(product => `<div class="quiz-mini-product"><span class="mini-cover">${escapeHTML(product.shortName)}</span><span><strong>${escapeHTML(product.name)}</strong><small>${money(product.price)}</small><button type="button" class="text-link" data-quick="${escapeHTML(product.id)}">Lihat produk ↗</button></span></div>`).join('');
    result.classList.remove('hidden');
    $('#quizStepLabel').textContent = 'Rekomendasi siap';
    setProgress(100);
    result.scrollIntoView({ behavior:'smooth', block:'nearest' });
    writeStore('bh4_quiz_last', { goal, barrier, date: new Date().toISOString() });
  });
  $('#quizTryAgain')?.addEventListener('click', () => {
    form.reset(); result.classList.add('hidden'); $('#quizStepLabel').textContent = 'Pertanyaan 1 dari 2'; setProgress(0);
    $('input[name="goal"]', form)?.focus();
  });
}

/* ---------- Weekly Habit Tracker on index.html ---------- */
const TRACKER_DAYS = ['Sen','Sel','Rab','Kam','Jum','Sab','Min'];
function weekStartKey() {
  const date = new Date();
  date.setHours(0,0,0,0);
  date.setDate(date.getDate() - ((date.getDay()+6)%7));
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
function defaultTracker() {
  return { week: weekStartKey(), habits:[
    { id:'read-10', name:'Baca 10 menit', checks:Array(7).fill(false) },
    { id:'journal-5', name:'Jurnal 5 menit', checks:Array(7).fill(false) },
    { id:'move-15', name:'Bergerak 15 menit', checks:Array(7).fill(false) }
  ]};
}
function loadTracker() {
  const saved = readStore(STORAGE_KEYS.tracker, null);
  if (!saved || !Array.isArray(saved.habits)) return defaultTracker();
  const sameWeek = saved.week === weekStartKey();
  return { week:weekStartKey(), habits:saved.habits.slice(0,12).map((habit,index)=>({
    id:String(habit.id || `habit-${index}`), name:String(habit.name || 'Kebiasaan baru').slice(0,42),
    checks:sameWeek && Array.isArray(habit.checks) ? Array.from({length:7},(_,day)=>Boolean(habit.checks[day])) : Array(7).fill(false)
  }))};
}
function saveTracker() { writeStore(STORAGE_KEYS.tracker, trackerState); }
function trackerTodayIndex() { return (new Date().getDay()+6)%7; }
function renderTracker() {
  const root = $('#trackerRows');
  if (!root || !trackerState) return;
  const completed = trackerState.habits.reduce((sum,habit)=>sum+habit.checks.filter(Boolean).length,0);
  const possible = trackerState.habits.length * 7;
  $('#trackerPercent').textContent = `${possible ? Math.round(completed/possible*100) : 0}%`;
  $('#trackerDone').textContent = String(completed);
  $('#trackerToday').textContent = String(trackerState.habits.filter(habit=>habit.checks[trackerTodayIndex()]).length);
  $('#trackerWeekLabel').textContent = `Mulai ${trackerState.week}`;
  const limitNote = $('#trackerLimitNote');
  if (limitNote) limitNote.textContent = `${trackerState.habits.length}/${BETTERHABITS_CONFIG.tracker.maxHabits} kebiasaan digunakan · maksimal 12 kebiasaan.`;
  const addHabitButton = $('#addHabitForm button[type="submit"]');
  if (addHabitButton) addHabitButton.disabled = trackerState.habits.length >= BETTERHABITS_CONFIG.tracker.maxHabits;
  $('#trackerDayLabels').innerHTML = TRACKER_DAYS.map((day,index)=>`<span${index===trackerTodayIndex()?' class="today-label"':''}>${day}</span>`).join('');
  if (!trackerState.habits.length) { root.innerHTML = '<div class="tracker-empty">Belum ada kebiasaan. Tambahkan satu langkah kecil untuk memulai.</div>'; return; }
  root.innerHTML = trackerState.habits.map(habit => `<div class="tracker-row"><strong class="tracker-habit-name">${escapeHTML(habit.name)}</strong>${habit.checks.map((checked,index)=>`<button type="button" class="tracker-day ${checked?'checked':''} ${index===trackerTodayIndex()?'today':''}" data-track-toggle="${escapeHTML(habit.id)}" data-track-day="${index}" aria-pressed="${checked}" aria-label="${checked?'Batalkan':'Tandai'} ${escapeHTML(habit.name)} pada hari ${TRACKER_DAYS[index]}">${checked?'✓':'·'}</button>`).join('')}<button type="button" class="tracker-delete" data-track-delete="${escapeHTML(habit.id)}" aria-label="Hapus kebiasaan ${escapeHTML(habit.name)}">×</button></div>`).join('');
}
function initHabitTracker() {
  if (!$('#trackerRows')) return;
  trackerState = loadTracker();
  renderTracker();
  $('#trackerStorageNote').textContent = `Progres disimpan menggunakan ${storageMode}.`;
  $('#addHabitForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const input = $('#newHabitName');
    const name = input.value.trim();
    if (name.length < 2) { input.setCustomValidity('Nama kebiasaan minimal dua karakter.'); input.reportValidity(); return; }
    if (trackerState.habits.length >= BETTERHABITS_CONFIG.tracker.maxHabits) { showToast(`Maksimal ${BETTERHABITS_CONFIG.tracker.maxHabits} kebiasaan agar tracker tetap mudah dibaca.`); return; }
    input.setCustomValidity('');
    trackerState.habits.push({ id:`habit-${Date.now()}-${Math.floor(Math.random()*10000)}`, name:name.slice(0,42), checks:Array(7).fill(false) });
    saveTracker(); renderTracker(); input.value=''; showToast('Kebiasaan baru berhasil ditambahkan.');
  });
  $('#newHabitName')?.addEventListener('input', event => event.target.setCustomValidity(''));
  $('#restoreStarterHabits')?.addEventListener('click', () => {
    if (trackerState.habits.length >= BETTERHABITS_CONFIG.tracker.maxHabits) { showToast('Tracker sudah mencapai batas 12 kebiasaan. Hapus beberapa kebiasaan terlebih dahulu.'); return; }
    const starter = defaultTracker().habits;
    const existingNames = new Set(trackerState.habits.map(item => item.name.toLowerCase()));
    const missing = starter.filter(item => !existingNames.has(item.name.toLowerCase()));
    trackerState.habits = [...trackerState.habits, ...missing].slice(0, BETTERHABITS_CONFIG.tracker.maxHabits);
    saveTracker(); renderTracker(); showToast(missing.length ? 'Contoh kebiasaan berhasil dimuat.' : 'Contoh kebiasaan sudah tersedia.');
  });
  $('#resetTrackerWeek')?.addEventListener('click', () => {
    trackerState.habits = trackerState.habits.map(habit=>({...habit, checks:Array(7).fill(false)}));
    saveTracker(); renderTracker(); showToast('Tanda minggu ini sudah direset.');
  });
}

/* ---------- About page articles ---------- */
const ARTICLES = {
  'two-minute-rule': {
    category:'MEMULAI · 4 MENIT BACA', title:'Mulai dari dua menit: membuat kebiasaan terasa lebih ringan.',
    body:`<p>Ketika sebuah kebiasaan terasa sulit dimulai, sering kali masalahnya bukan pada tujuan akhir, melainkan pada langkah pertama yang terasa terlalu besar. Coba kecilkan tindakan awal sampai terasa mudah dilakukan.</p><h3>Turunkan hambatan awal</h3><p>Alih-alih menargetkan membaca satu bab, mulai dengan membuka buku dan membaca satu halaman. Alih-alih berolahraga satu jam, mulai dengan mengenakan sepatu dan berjalan beberapa menit.</p><h3>Biarkan kebiasaan berkembang</h3><p>Langkah kecil bukan berarti tujuanmu kecil. Ini adalah cara membangun ritme. Setelah tindakan awal terasa familiar, durasi dan tingkat kesulitannya bisa disesuaikan secara bertahap.</p><ul><li>Pilih satu kebiasaan yang ingin dimulai.</li><li>Tentukan versi dua menitnya.</li><li>Hubungkan dengan rutinitas yang sudah ada.</li><li>Catat bagaimana rasanya setelah dilakukan.</li></ul><p>Tujuan awalnya adalah hadir dan memulai, bukan melakukan semuanya dengan sempurna.</p>`
  },
  'environment-design': {
    category:'LINGKUNGAN · 5 MENIT BACA', title:'Atur lingkungan agar pilihan baik lebih mudah ditemukan.',
    body:`<p>Lingkungan sering memberi petunjuk tentang tindakan yang akan kita lakukan. Benda yang terlihat, akses yang mudah, dan rutinitas di sekitar dapat memengaruhi pilihan sehari-hari.</p><h3>Buat pilihan baik lebih terlihat</h3><p>Letakkan buku di meja yang sering kamu gunakan, siapkan botol minum di dekat area kerja, atau taruh jurnal di samping tempat tidur sebagai pengingat visual.</p><h3>Tambah sedikit hambatan pada distraksi</h3><p>Kamu bisa memindahkan aplikasi tertentu dari layar utama, menaruh ponsel agak jauh saat belajar, atau membuat area kerja lebih sederhana. Pilih perubahan yang nyaman dan realistis.</p><ul><li>Amati satu pemicu di sekitarmu.</li><li>Pilih satu perubahan lingkungan kecil.</li><li>Evaluasi setelah beberapa hari.</li></ul><p>Desain lingkungan bukan soal mengontrol semuanya. Ini tentang membuat pilihan yang kamu inginkan sedikit lebih mudah.</p>`
  },
  'weekly-reset': {
    category:'REFLEKSI · 3 MENIT BACA', title:'Weekly reset: luangkan waktu untuk melihat progres.',
    body:`<p>Rutinitas dapat berubah dari minggu ke minggu. Weekly reset adalah jeda singkat untuk melihat kembali apa yang berjalan, apa yang terasa berat, dan apa yang ingin dicoba selanjutnya.</p><h3>Tiga pertanyaan sederhana</h3><ul><li>Apa satu hal yang berjalan cukup baik minggu ini?</li><li>Bagian mana yang terasa terlalu padat atau tidak realistis?</li><li>Apa satu penyesuaian kecil untuk minggu berikutnya?</li></ul><h3>Jaga agar prosesnya ringan</h3><p>Kamu tidak perlu membuat rencana yang sangat detail. Pilih beberapa prioritas, sisakan ruang untuk istirahat, dan tentukan tindakan pertama yang bisa dilakukan.</p><p>Gunakan refleksi sebagai informasi, bukan penilaian. Minggu yang kurang berjalan sesuai rencana tetap bisa memberi petunjuk untuk langkah berikutnya.</p>`
  }
};
function openArticle(id, opener) {
  const article = ARTICLES[id];
  if (!article) return;
  $('#articleModalCategory').textContent = article.category;
  $('#articleModalTitle').textContent = article.title;
  $('#articleModalBody').innerHTML = article.body;
  openModal($('#articleModal'), opener);
}

/* ---------- Checkout validation ---------- */
function setFieldError(input, message) {
  if (!input) return false;
  const error = document.getElementById(`${input.id}Error`);
  input.setCustomValidity(message || '');
  input.setAttribute('aria-invalid', String(Boolean(message)));
  if (error) error.textContent = message || '';
  return !message;
}
function normalizedPhone(value) { return String(value || '').replace(/[\s().-]/g, ''); }
function validateName() {
  const input = $('#fullName'); if (!input) return true;
  const value = input.value.trim();
  const message = !value ? 'Nama lengkap wajib diisi.' : value.length < 3 ? 'Nama minimal tiga karakter.' : '';
  return setFieldError(input, message);
}
function validateEmail() {
  const input = $('#email'); if (!input) return true;
  const value = input.value.trim();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  const message = !value ? 'Alamat email wajib diisi.' : !valid ? 'Format email belum tepat. Contoh: nama@email.com.' : '';
  return setFieldError(input, message);
}
function validatePhone() {
  const input = $('#phone'); if (!input) return true;
  const value = input.value.trim();
  const normalized = normalizedPhone(value);
  const valid = /^(?:\+62|62|0)8[1-9][0-9]{6,10}$/.test(normalized);
  const message = !value ? 'Nomor WhatsApp wajib diisi.' : !valid ? 'Masukkan nomor WhatsApp Indonesia yang valid, misalnya 081234567890 atau +6281234567890.' : '';
  return setFieldError(input, message);
}
function validateCity() {
  const input = $('#city'); if (!input) return true;
  const value = input.value.trim();
  const message = !value ? 'Kota atau kabupaten wajib diisi.' : value.length < 2 ? 'Nama kota minimal dua karakter.' : '';
  return setFieldError(input, message);
}
function validateAddress() {
  const input = $('#address'); if (!input) return true;
  const value = input.value.trim();
  const message = !value ? 'Alamat lengkap wajib diisi.' : value.length < 10 ? 'Alamat terlalu singkat. Tambahkan nama jalan dan detail lokasi.' : '';
  return setFieldError(input, message);
}
function validatePostal() {
  const input = $('#postal'); if (!input) return true;
  const value = input.value.trim();
  const message = !value ? 'Kode pos wajib diisi.' : !/^\d{5}$/.test(value) ? 'Kode pos harus terdiri dari tepat lima angka.' : '';
  return setFieldError(input, message);
}
function validateTerms() {
  const input = $('#termsCheck'); if (!input) return true;
  const valid = input.checked;
  $('#termsError').textContent = valid ? '' : 'Centang persetujuan sebelum membuat pesanan demo.';
  input.setAttribute('aria-invalid', String(!valid));
  return valid;
}
function validatePayment() {
  const error = $('#paymentError');
  const form = $('#checkoutForm');
  const radios = form ? [...form.querySelectorAll('input[name="payment"]')] : [];
  const selected = radios.find(input => input.checked)?.value || '';
  const hasPhysical = cartDetails().some(item => item.type === 'physical');
  const invalid = selected === 'Bayar di tempat (simulasi)' && !hasPhysical;
  if (error) error.textContent = invalid ? 'Bayar di tempat hanya tersedia jika keranjang berisi produk fisik.' : '';
  radios.forEach(input => input.setAttribute('aria-invalid', String(invalid && input.checked)));
  return !invalid;
}
function initCheckoutValidation() {
  const form = $('#checkoutForm');
  if (!form) return;
  const validators = { fullName:validateName, email:validateEmail, phone:validatePhone, city:validateCity, address:validateAddress, postal:validatePostal };
  Object.entries(validators).forEach(([id, validate]) => {
    const input = document.getElementById(id);
    input?.addEventListener('blur', validate);
    input?.addEventListener('input', () => {
      if (id === 'postal') {
        const start = input.selectionStart;
        const cleaned = input.value.replace(/\D/g,'').slice(0,5);
        if (input.value !== cleaned) { input.value = cleaned; try { input.setSelectionRange(Math.min(start,cleaned.length),Math.min(start,cleaned.length)); } catch {} }
      }
      validate();
    });
  });
  $('#termsCheck')?.addEventListener('change', validateTerms);
  form.querySelectorAll('input[name="payment"]').forEach(input => input.addEventListener('change', validatePayment));
}
function initCheckoutSubmit() {
  const form = $('#checkoutForm');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!cart.length) { showToast('Keranjang masih kosong.'); return; }
    const checks = [validateName(), validateEmail(), validatePhone(), validateCity(), validateAddress(), validatePostal(), validatePayment(), validateTerms()];
    if (checks.some(valid => !valid)) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      firstInvalid?.scrollIntoView({ behavior:'smooth', block:'center' });
      return;
    }
    const totals = cartTotals();
    const formData = new FormData(form);
    const name = String(formData.get('fullName') || '').trim();
    const payment = String(formData.get('payment') || 'Transfer bank (simulasi)');
    const orderNumber = `BH-${Date.now().toString().slice(-8)}`;
    const savedOrders = readStore(STORAGE_KEYS.orders, []);
    const orderRecord = { id:orderNumber, date:new Date().toISOString(), subtotal:totals.subtotal, discount:totals.discount, shipping:totals.shipping, total:totals.total, discountLabel:totals.discountLabel, payment, items:totals.items.map(item => ({ id:item.id, name:item.name, qty:item.qty, price:item.price, type:item.type })) };
    writeStore(STORAGE_KEYS.orders, [orderRecord, ...(Array.isArray(savedOrders) ? savedOrders : [])].slice(0, BETTERHABITS_CONFIG.orderHistoryLimit));
    $('#successMessage').textContent = `Terima kasih, ${name}. Nomor pesanan ${orderNumber}. Total pesanan demo ${money(totals.total)} dengan metode ${payment}. Ringkasan disimpan di riwayat lokal browser ini. Tidak ada pembayaran sungguhan yang diproses.`;
    openModal($('#successModal'), $('.cart-page-heading h2')); 
    cart = [];
    appliedCoupon = null;
    appliedBundle = null;
    writeStore(STORAGE_KEYS.cart, cart);
    writeStore(STORAGE_KEYS.coupon, null);
    writeStore(STORAGE_KEYS.bundle, null);
    updateCartBadges();
    renderCartPage();
    form.reset();
    Object.keys({fullName:1,email:1,phone:1,city:1,address:1,postal:1}).forEach(id => setFieldError(document.getElementById(id),''));
    $('#termsError').textContent = '';
    $('#paymentError').textContent = '';
    form.querySelectorAll('[aria-invalid="true"]').forEach(input => input.setAttribute('aria-invalid', 'false'));
    renderOrderHistory();
  });
}

function renderOrderHistory() {
  const section = $('#orderHistorySection');
  const list = $('#orderHistoryList');
  if (!section || !list) return;
  const orders = readStore(STORAGE_KEYS.orders, []);
  const safeOrders = Array.isArray(orders) ? orders : [];
  section.classList.toggle('hidden', safeOrders.length === 0);
  list.innerHTML = safeOrders.map(order => {
    const date = new Date(order.date);
    const dateLabel = Number.isNaN(date.getTime()) ? 'Tanggal tidak tersedia' : date.toLocaleString('id-ID', { dateStyle:'medium', timeStyle:'short' });
    const itemNames = (Array.isArray(order.items) ? order.items : []).map(item => `${escapeHTML(item.name)} × ${Number(item.qty) || 1}`).join(', ');
    return `<article class="order-history-card"><div><span class="eyebrow">${escapeHTML(order.id)}</span><strong>${dateLabel}</strong><p>${itemNames}</p><small>${escapeHTML(order.discountLabel || 'Tanpa diskon')} · Ongkir ${money(order.shipping || 0)}</small></div><div><strong>${money(order.total)}</strong><small>${escapeHTML(order.payment || 'Pembayaran demo')}</small></div></article>`;
  }).join('');
}
function initOrderHistory() {
  renderOrderHistory();
  $('#clearOrderHistory')?.addEventListener('click', () => { writeStore(STORAGE_KEYS.orders, []); renderOrderHistory(); showToast('Riwayat pesanan demo dihapus dari perangkat ini.'); });
}

/* ---------- Newsletter demo ---------- */
function initNewsletter() {
  const form = $('#newsletterForm');
  if (!form) return;
  const input = $('#newsletterEmail');
  const message = $('#newsletterMessage');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!input.reportValidity()) return;
    const email = input.value.trim().toLowerCase();
    const current = readStore(STORAGE_KEYS.newsletter, []);
    const list = Array.isArray(current) ? current : [];
    if (list.some(entry => String(entry.email || entry).toLowerCase() === email)) {
      message.textContent = 'Alamat email ini sudah terdaftar di daftar demo BetterHabits.';
      message.dataset.state = 'info';
      return;
    }
    const next = [{ email, subscribedAt:new Date().toISOString() }, ...list].slice(0, BETTERHABITS_CONFIG.newsletterLimit);
    const persisted = writeStore(STORAGE_KEYS.newsletter, next);
    message.textContent = persisted
      ? 'Terima kasih! Email berhasil disimpan di daftar demo pada browser ini.'
      : 'Terima kasih! Pendaftaran tercatat sementara selama halaman ini terbuka.';
    message.dataset.state = 'success';
    form.reset();
  });
  input.addEventListener('input', () => { message.textContent = ''; message.removeAttribute('data-state'); });
}

/* ---------- Mini-cart drawer ---------- */
function openMiniCartDrawer(product) {
  const root = $('#miniCartDrawer');
  if (!root || !product) return;
  lastAddedProduct = product;
  $('#miniCartProduct').innerHTML = `<div class="mini-cart-thumb">${coverMarkup(product, 'mini-cart-cover', `Sampul ${product.name}`)}</div><div><span class="eyebrow">${escapeHTML(product.categoryLabel)}</span><strong>${escapeHTML(product.name)}</strong><small>${product.type === 'digital' ? 'Produk digital' : 'Produk fisik'} · ${money(product.price)}</small></div>`;
  $('#miniCartSubtotal').textContent = money(cart.reduce((sum,item) => sum + (getProduct(item.id)?.price || 0) * item.qty, 0));
  openModal(root, document.activeElement);
}

/* ---------- Delegated interactions ---------- */
document.addEventListener('click', event => {
  const rawTarget = event.target;
  const element = rawTarget instanceof Element
    ? rawTarget
    : (rawTarget?.parentElement instanceof Element ? rawTarget.parentElement : null);
  if (!element) return;
  const closest = selector => element.closest(selector);
  const add = closest('[data-add]');
  const quick = closest('[data-quick]');
  const wish = closest('[data-wish]');
  const plus = closest('[data-plus]');
  const minus = closest('[data-minus]');
  const remove = closest('[data-remove]');
  const close = closest('[data-close-modal]');
  const trackerToggle = closest('[data-track-toggle]');
  const trackerDelete = closest('[data-track-delete]');
  const articleButton = closest('[data-article]');
  const reset = closest('[data-reset-products]');
  const quickQtyButton = closest('[data-quick-qty]');
  const quickBuyNow = closest('#quickBuyNow');

  if (quickQtyButton) {
    quickQuantity = Math.max(1, Math.min(99, quickQuantity + Number(quickQtyButton.dataset.quickQty || 0)));
    $('#quickQtyValue').textContent = String(quickQuantity);
    $('#quickAdd').dataset.quantity = String(quickQuantity);
    return;
  }
  if (quickBuyNow && currentQuickProduct) {
    addToCart(currentQuickProduct.id, quickQuantity, false);
    window.location.href = 'keranjang.html';
    return;
  }
  if (wish) { event.preventDefault(); event.stopPropagation(); toggleWishlist(wish.dataset.wish); return; }
  if (add) { event.preventDefault(); event.stopPropagation(); addToCart(add.dataset.add, Number(add.dataset.quantity || 1)); return; }
  if (quick) { event.preventDefault(); event.stopPropagation(); openQuickView(quick.dataset.quick, quick); return; }
  if (plus) { changeCartQuantity(plus.dataset.plus,1); return; }
  if (minus) { changeCartQuantity(minus.dataset.minus,-1); return; }
  if (remove) { removeCartItem(remove.dataset.remove); return; }
  if (trackerToggle && trackerState) {
    const habit = trackerState.habits.find(item => item.id === trackerToggle.dataset.trackToggle);
    const day = Number(trackerToggle.dataset.trackDay);
    if (habit && day >= 0 && day < 7) { habit.checks[day] = !habit.checks[day]; const completed = habit.checks[day]; saveTracker(); renderTracker(); showToast(completed ? 'Satu langkah kecil berhasil dicatat. 🌱' : 'Tanda harian diperbarui.'); }
    return;
  }
  if (trackerDelete && trackerState) { trackerState.habits = trackerState.habits.filter(item => item.id !== trackerDelete.dataset.trackDelete); saveTracker(); renderTracker(); showToast('Kebiasaan dihapus dari tracker.'); return; }
  if (articleButton) { openArticle(articleButton.dataset.article, articleButton); return; }
  if (reset) {
    const search = $('#productSearch'); if (search) search.value = '';
    const navSearch = $('#navSearch'); if (navSearch) navSearch.value = '';
    currentCategory = 'all';
    if ($('#productSort')) $('#productSort').value = 'featured';
    $$('[data-category]').forEach(button => button.classList.toggle('active', button.dataset.category === 'all'));
    const url = new URL(location.href);
    url.searchParams.delete('q'); url.searchParams.delete('kategori'); url.searchParams.delete('category');
    history.replaceState({}, '', url);
    refreshShopCatalog();
    showToast('Pencarian dan filter katalog direset.');
    return;
  }
  if (close) { closeModal(); return; }
  if (element.classList.contains('modal-backdrop') && element === activeModal) closeModal();
  if (closest('[data-home-after-close]')) { closeModal(); window.location.href = 'index.html'; }
});
document.addEventListener('keydown', event => { if (activeModal && trapModalFocus(event)) return; });
document.addEventListener('focusin', event => {
  if (!activeModal || !activeModal.classList.contains('open') || activeModal.contains(event.target)) return;
  const first = modalFocusable(activeModal)[0] || $('[role="dialog"]', activeModal);
  first?.focus({ preventScroll:true });
});


/* ==========================================================
   BETTERHABITS EXPERIENCE LAYER
   7-Day Challenge, Daily Inspiration, and BetterGuide AI
   ========================================================== */

/* ---------- Session-only conversation storage ---------- */
const GUIDE_SESSION_KEY = 'bh4_betterguide_session_v1';
let guideMessages = [];
let guideLastAssistant = '';
let guideApiAvailable = false;
let guideClientId = '';
let guideIsSending = false;
let guideActiveTab = 'chat';

function readGuideSession() {
  try {
    const raw = window.sessionStorage.getItem(GUIDE_SESSION_KEY);
    if (raw) return safeParse(raw, null);
  } catch { /* gunakan fallback tab */ }
  const tabState = readWindowNameStore()[GUIDE_SESSION_KEY];
  if (tabState) return tabState;
  return memoryStore.get(GUIDE_SESSION_KEY) || null;
}
function writeGuideSession(value) {
  try { window.sessionStorage.setItem(GUIDE_SESSION_KEY, JSON.stringify(value)); return 'sessionStorage'; } catch { /* lanjut */ }
  if (writeWindowNameStore(GUIDE_SESSION_KEY, value)) return 'window.name';
  memoryStore.set(GUIDE_SESSION_KEY, value);
  return 'memori sementara';
}
function localDateKey() {
  // Samakan pergantian kuota browser dengan zona waktu backend (WIB).
  return new Intl.DateTimeFormat('en-CA', { timeZone:'Asia/Jakarta', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
}
function getGuideUsage() {
  const saved = readStore(STORAGE_KEYS.guideUsage, null);
  if (!saved || saved.date !== localDateKey()) return { date:localDateKey(), used:0 };
  return { date:localDateKey(), used:Math.max(0, Math.min(BETTERHABITS_CONFIG.guide.dailyLimit, Number(saved.used)||0)) };
}
function setGuideUsage(used) {
  writeStore(STORAGE_KEYS.guideUsage, { date:localDateKey(), used });
  updateGuideQuota();
}
function updateGuideQuota() {
  const usage = getGuideUsage();
  const remaining = Math.max(0, BETTERHABITS_CONFIG.guide.dailyLimit - usage.used);
  const node = $('#guideQuota');
  if (node) node.textContent = `${remaining}/${BETTERHABITS_CONFIG.guide.dailyLimit} konsultasi tersisa hari ini`;
  const send = $('#guideSend');
  if (send) send.disabled = guideIsSending || remaining <= 0;
  const input = $('#guideInput');
  if (input) input.disabled = remaining <= 0 || guideIsSending;
}
function makeGuideClientId() {
  try {
    let id = sessionStorage.getItem('bh4_guide_client_id');
    if (!id) {
      id = (window.crypto?.randomUUID?.() || `bh-${Date.now()}-${Math.random().toString(36).slice(2)}`);
      sessionStorage.setItem('bh4_guide_client_id', id);
    }
    return id;
  } catch {
    return `bh-tab-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`;
  }
}
function safeTextToHTML(text) {
  return escapeHTML(text).replace(/\n/g, '<br>');
}
function guideRecommendations(query) {
  const q = String(query||'').toLowerCase();
  let ids = [];
  if (/fokus|konsentras|prioritas|jadwal|waktu|produktif|planning|rencana/.test(q)) ids = ['weekly-focus','daily-journal'];
  else if (/konsisten|lupa|rutinitas|kebiasaan|habit|mulai|disiplin/.test(q)) ids = ['habit-tracker','reset-blueprint'];
  else if (/refleksi|mindful|pagi|syukur|emosi|jurnal/.test(q)) ids = ['morning-ritual','daily-journal'];
  else if (/pola|pemicu|loop|kebiasaan buruk/.test(q)) ids = ['reset-blueprint','habit-workbook'];
  else if (/hadiah|paket|starter|mulai/.test(q)) ids = ['starter-kit','habit-cue-cards'];
  return ids.map(getProduct).filter(Boolean).slice(0,2);
}
function guideProductCards(products) {
  if (!products?.length) return '';
  return `<div class="guide-product-list">${products.map(product => `
    <article class="guide-product-card">
      <div class="guide-product-cover ${escapeHTML(product.cover)}">${escapeHTML(product.coverTitle)}</div>
      <div class="guide-product-meta"><strong>${escapeHTML(product.name)}</strong><span>${money(product.price)} · ${product.type==='digital'?'Digital':'Fisik'}</span><small>${escapeHTML(product.description.slice(0,110))}${product.description.length>110?'…':''}</small>
      <div class="guide-product-actions"><a href="produk.html?highlight=${encodeURIComponent(product.id)}">Lihat produk</a><button type="button" data-add="${escapeHTML(product.id)}">Tambah +</button></div></div>
    </article>`).join('')}</div>`;
}
function guideRenderMessages() {
  const root = $('#guideMessages');
  if (!root) return;
  if (!guideMessages.length) {
    root.innerHTML = `<div class="guide-welcome"><span class="guide-welcome-mark">✳</span><strong>Halo, selamat datang di BetterGuide.</strong><p>Ceritakan tujuan atau tantangan kecil yang ingin kamu pahami. Kita mulai dari satu langkah yang realistis.</p><div class="guide-suggestions"><button type="button" data-guide-suggestion="Aku ingin lebih konsisten belajar.">Aku ingin lebih konsisten belajar</button><button type="button" data-guide-suggestion="Bantu aku memilih produk yang sesuai kebutuhan.">Bantu pilih produk</button><button type="button" data-guide-suggestion="Bantu susun rutinitas pagi yang sederhana.">Susun rutinitas pagi</button></div></div>`;
  } else {
    root.innerHTML = guideMessages.map((message,index) => {
      const body = `<div class="guide-bubble guide-${message.role}"><span class="guide-role">${message.role==='assistant'?'BetterGuide':'Kamu'}</span><div>${safeTextToHTML(message.text)}</div>${message.products?.length?guideProductCards(message.products.map(getProduct).filter(Boolean)):''}${message.role==='assistant' && message.text ? `<div class="guide-message-actions"><button type="button" data-guide-save-plan="${index}">Simpan sebagai rencana</button><button type="button" data-guide-to-tracker="${index}">Jadikan kebiasaan</button><button type="button" data-guide-new-topic>Topik baru</button></div>`:''}</div>`;
      return body;
    }).join('');
  }
  root.scrollTop = root.scrollHeight;
}
function demoGuideReply(text) {
  const q = String(text||'').toLowerCase();
  if (/bunuh diri|menyakiti diri|self.?harm|melukai diri/.test(q)) {
    return 'Aku ikut prihatin kalau kamu sedang menghadapi hal yang terasa berat. BetterGuide bukan layanan darurat atau tenaga kesehatan. Untuk hal yang menyangkut keselamatanmu, segera ceritakan kepada orang dewasa tepercaya di dekatmu dan minta bantuan langsung. Kamu tidak perlu menghadapi hal berat sendirian.';
  }
  if (/produk|rekomendasi|beli|harga|jurnal|planner|tracker|ebook|e-book|pilih/.test(q)) {
    return 'Bisa. Supaya rekomendasinya tidak asal, kita mulai dari tujuanmu. Kalau kamu ingin menyusun prioritas, Weekly Focus Planner bisa jadi titik awal. Kalau ingin melihat kebiasaan yang kamu jalani, 30-Day Habit Tracker lebih relevan. Pilih satu yang paling dekat dengan kebutuhanmu—kamu tidak harus membeli semuanya.';
  }
  if (/pagi|rutinitas|routine|jadwal harian/.test(q)) {
    return 'Kita buat rutinitas pagi yang ringan dan fleksibel. Coba tiga langkah: (1) pilih satu hal penting sebelum membuka banyak notifikasi, (2) luangkan beberapa menit untuk menyiapkan hari, dan (3) tulis satu prioritas yang realistis. Sisakan ruang untuk perubahan jadwal. Mau rencana ini disimpan sebagai catatanmu?';
  }
  if (/fokus|belajar|menunda|prokrastin|konsentrasi/.test(q)) {
    return 'Mulai dari memperjelas langkah pertama. Sebelum sesi belajar, tulis satu tugas yang paling kecil dan spesifik—misalnya membaca dua halaman atau merangkum satu subtopik. Siapkan alat yang dibutuhkan, jauhkan satu distraksi yang paling sering muncul, lalu coba sesi singkat. Setelah itu, evaluasi apakah durasinya cocok untukmu.';
  }
  if (/konsisten|kebiasaan|habit|sulit memulai|lupa/.test(q)) {
    return 'Konsistensi biasanya lebih mudah dibangun ketika tindakannya kecil, jelas, dan punya pemicu. Pilih satu kebiasaan, kaitkan dengan rutinitas yang sudah ada, lalu buat pengingat yang terlihat. Jangan menilai proses dari satu hari saja. Apa satu kebiasaan paling kecil yang ingin kamu coba minggu ini?';
  }
  if (/refleksi|minggu|progres|evaluasi/.test(q)) {
    return 'Coba refleksi singkat dengan tiga pertanyaan: Apa yang berjalan cukup baik? Apa yang terasa sulit atau tidak realistis? Apa satu penyesuaian kecil untuk pekan berikutnya? Refleksi adalah cara mengumpulkan informasi, bukan menghakimi diri.';
  }
  return 'Terima kasih sudah cerita. Boleh kita pecah menjadi bagian yang lebih sederhana? Ceritakan satu tujuan yang ingin kamu capai dan bagian pertama yang terasa sulit. Gue akan bantu susun beberapa langkah yang ringan dan bisa kamu sesuaikan.';
}
function guideAppendMessage(role, text, products = []) {
  guideMessages.push({ role, text:String(text||''), products:products.map(item=>item.id), time:Date.now() });
  guideMessages = guideMessages.slice(-BETTERHABITS_CONFIG.guide.maxHistory);
  writeGuideSession(guideMessages);
  guideRenderMessages();
}
async function guideSendMessage(text) {
  const message = String(text||'').trim();
  if (!message || guideIsSending) return;
  if (message.length > BETTERHABITS_CONFIG.guide.maxMessageLength) {
    showToast(`Pesan maksimal ${BETTERHABITS_CONFIG.guide.maxMessageLength} karakter.`);
    return;
  }
  const usage = getGuideUsage();
  if (usage.used >= BETTERHABITS_CONFIG.guide.dailyLimit) {
    showToast('Batas konsultasi hari ini sudah tercapai. Coba lagi besok.');
    updateGuideQuota();
    return;
  }
  const prior = guideMessages.slice(-BETTERHABITS_CONFIG.guide.maxHistory).map(item=>({role:item.role,content:item.text}));
  guideAppendMessage('user', message);
  const newUsed = usage.used + 1;
  setGuideUsage(newUsed);
  guideIsSending = true;
  updateGuideQuota();
  const sendBtn = $('#guideSend');
  const typing = $('#guideTyping');
  if (typing) typing.hidden = false;
  const localProducts = guideRecommendations(message);
  let reply = '';
  let responseMode = 'demo';
  try {
    const response = await fetch('/api/betterguide', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body:JSON.stringify({ clientId:guideClientId, message, history:prior, catalog:PRODUCTS.map(p=>({id:p.id,name:p.name,category:p.category,description:p.description,type:p.type})) })
    });
    if (!response.ok) {
      const payload = await response.json().catch(()=>({}));
      if (response.status === 429) throw new Error(`LIMIT_REACHED:${payload.error || 'Batas 10 konsultasi per hari sudah tercapai. Coba lagi besok.'}`);
      throw new Error(payload.error || 'Mode AI belum tersedia.');
    }
    const payload = await response.json();
    if (payload.reply) { reply = payload.reply; responseMode = payload.mode || 'live'; }
  } catch (error) {
    responseMode = 'demo';
    if (String(error?.message || '').startsWith('LIMIT_REACHED:')) {
      reply = String(error.message).slice('LIMIT_REACHED:'.length);
      setGuideUsage(BETTERHABITS_CONFIG.guide.dailyLimit);
    } else {
      reply = demoGuideReply(message);
    }
  }
  if (typing) typing.hidden = true;
  guideIsSending = false;
  guideLastAssistant = reply;
  guideAppendMessage('assistant', reply, localProducts);
  const status = $('#guideModeLabel');
  if (status) status.textContent = responseMode === 'live' ? 'AI aktif' : 'Mode demo';
  const form = $('#guideForm');
  if (form) form.reset();
  updateGuideQuota();
}
function guideSavePlan(index) {
  const item = guideMessages[index];
  if (!item || item.role !== 'assistant' || !item.text) return;
  const plans = readStore(STORAGE_KEYS.savedPlans, []);
  const safePlans = Array.isArray(plans) ? plans : [];
  const plan = { id:`plan-${Date.now()}`, title:'Catatan dari BetterGuide', content:item.text.slice(0,1800), savedAt:new Date().toISOString() };
  writeStore(STORAGE_KEYS.savedPlans, [plan,...safePlans].slice(0,20));
  showToast('Rencana berhasil disimpan di perangkat ini.');
  guideRenderSavedPlans();
}
function guideRenderSavedPlans() {
  const root = $('#guideSavedPlans');
  if (!root) return;
  const plans = readStore(STORAGE_KEYS.savedPlans, []);
  const safePlans = Array.isArray(plans)?plans:[];
  root.innerHTML = safePlans.length ? safePlans.map(plan=>`<article class="guide-saved-plan"><div><strong>${escapeHTML(plan.title || 'Catatan BetterGuide')}</strong><small>${new Date(plan.savedAt).toLocaleDateString('id-ID')}</small></div><p>${safeTextToHTML(plan.content || '')}</p><button type="button" data-guide-delete-plan="${escapeHTML(plan.id)}">Hapus</button></article>`).join('') : '<p class="guide-empty-plans">Belum ada rencana tersimpan. Saat konsultasi, pilih “Simpan sebagai rencana” pada jawaban BetterGuide.</p>';
}

function guideNewTopic() {
  guideMessages = [];
  guideLastAssistant = '';
  writeGuideSession([]);
  guideRenderMessages();
  guideSwitchTab('chat');
  showToast('Percakapan baru dimulai. Chat sebelumnya tidak disimpan permanen.');
}
function guideDeletePlan(id) {
  const plans = readStore(STORAGE_KEYS.savedPlans, []);
  const next = (Array.isArray(plans) ? plans : []).filter(plan => plan.id !== id);
  writeStore(STORAGE_KEYS.savedPlans, next);
  guideRenderSavedPlans();
  showToast('Rencana dihapus dari penyimpanan perangkat ini.');
}
function guideSendHabitToTracker(index) {
  const item = guideMessages[index];
  if (!item || item.role !== 'assistant' || !item.text) return;
  const bullet = item.text.match(/(?:^|\n)\s*(?:[-•*]|\d+[.)])\s*([^\n.!?]{3,70})/);
  const previousUser = [...guideMessages.slice(0, index)].reverse().find(message => message.role === 'user');
  let habitName = bullet?.[1]?.trim() || previousUser?.text || 'Langkah dari BetterGuide';
  habitName = habitName.replace(/^(aku ingin|saya ingin|aku mau|saya mau|bantu aku|tolong)\s+/i, '').replace(/[.!?].*$/, '').trim();
  if (habitName.length < 2) habitName = 'Langkah dari BetterGuide';
  habitName = habitName.slice(0, 42);
  const state = trackerState || loadTracker();
  if (state.habits.length >= BETTERHABITS_CONFIG.tracker.maxHabits) {
    showToast(`Habit Tracker sudah mencapai batas ${BETTERHABITS_CONFIG.tracker.maxHabits} kebiasaan. Hapus satu kebiasaan terlebih dahulu.`);
    return;
  }
  const exists = state.habits.some(habit => habit.name.toLowerCase() === habitName.toLowerCase());
  if (exists) { showToast('Kebiasaan tersebut sudah ada di Habit Tracker.'); return; }
  state.habits.push({ id:`guide-habit-${Date.now()}`, name:habitName, checks:Array(7).fill(false) });
  trackerState = state;
  saveTracker();
  renderTracker();
  showToast('Langkah dari BetterGuide ditambahkan ke Habit Tracker.');
}
function initBetterGuideActions() {
  document.addEventListener('click', event => {
    const raw = event.target;
    const target = raw instanceof Element ? raw : (raw?.parentElement instanceof Element ? raw.parentElement : null);
    if (!target) return;
    const suggestion = target.closest('[data-guide-suggestion]');
    const save = target.closest('[data-guide-save-plan]');
    const toTracker = target.closest('[data-guide-to-tracker]');
    const remove = target.closest('[data-guide-delete-plan]');
    const newTopic = target.closest('[data-guide-new-topic]');
    if (suggestion) { guideSwitchTab('chat'); guideSendMessage(suggestion.dataset.guideSuggestion); }
    else if (save) guideSavePlan(Number(save.dataset.guideSavePlan));
    else if (toTracker) guideSendHabitToTracker(Number(toTracker.dataset.guideToTracker));
    else if (remove) guideDeletePlan(remove.dataset.guideDeletePlan);
    else if (newTopic) guideNewTopic();
  });
}
function guideSwitchTab(tab) {
  guideActiveTab = tab;
  $('#guideChatView')?.classList.toggle('hidden', tab !== 'chat');
  $('#guidePlansView')?.classList.toggle('hidden', tab !== 'plans');
  $$('.guide-tab').forEach(button=>button.setAttribute('aria-selected', String(button.dataset.guideTab===tab)));
  if (tab==='plans') guideRenderSavedPlans();
  if (tab==='chat') $('#guideInput')?.focus();
}
function initBetterGuide() {
  if ($('#betterGuideModal')) return;
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <button class="betterguide-launcher" id="betterGuideLauncher" type="button" aria-label="Buka BetterGuide AI"><span class="betterguide-launcher-icon">✳</span><span>BetterGuide</span><span class="betterguide-launcher-dot"></span></button>
    <div class="modal-backdrop betterguide-backdrop" id="betterGuideModal" aria-hidden="true">
      <aside class="betterguide-panel" role="dialog" aria-modal="true" aria-labelledby="betterGuideTitle" tabindex="-1">
        <header class="betterguide-header"><div class="betterguide-brand"><span class="betterguide-logo">✳</span><div><h2 id="betterGuideTitle">BetterGuide AI</h2><p>Asisten kebiasaan & produk BetterHabits</p></div></div><div class="betterguide-header-actions"><span class="betterguide-status" id="guideModeLabel">Memeriksa AI…</span><button class="modal-close" type="button" data-close-modal aria-label="Tutup BetterGuide" data-modal-initial-focus>×</button></div></header>
        <div class="betterguide-tabs" role="tablist" aria-label="Bagian BetterGuide"><button class="guide-tab" type="button" role="tab" data-guide-tab="chat" aria-selected="true">Konsultasi</button><button class="guide-tab" type="button" role="tab" data-guide-tab="plans" aria-selected="false">Rencana saya</button></div>
        <div class="betterguide-body" id="guideChatView"><div class="betterguide-messages" id="guideMessages" aria-live="polite" aria-relevant="additions text"></div><div class="guide-typing" id="guideTyping" hidden><span></span><span></span><span></span><small>BetterGuide sedang merangkai jawaban…</small></div></div>
        <div class="betterguide-plans hidden" id="guidePlansView"><div class="guide-plans-intro"><span class="eyebrow">TERSIMPAN DI PERANGKAT INI</span><h3>Rencana kecilmu.</h3><p>Hanya jawaban yang kamu pilih untuk simpan yang muncul di sini.</p></div><div id="guideSavedPlans"></div></div>
        <form class="betterguide-composer" id="guideForm"><label class="sr-only" for="guideInput">Tulis pesan untuk BetterGuide</label><textarea id="guideInput" rows="2" maxlength="1200" placeholder="Ceritakan tujuan atau tantanganmu…"></textarea><button id="guideSend" type="submit" aria-label="Kirim pesan"><span aria-hidden="true">↑</span></button><div class="guide-composer-meta"><span id="guideQuota">10/10 konsultasi tersisa hari ini</span><span>Enter untuk kirim · Shift+Enter untuk baris baru</span></div></form>
        <p class="betterguide-privacy">Jangan kirim kata sandi, alamat, atau data pribadi sensitif. Chat bersifat sementara di sesi ini. Rencana hanya disimpan jika kamu memilihnya. Saat AI aktif, pesan dikirim melalui server. BetterGuide bukan layanan medis atau psikologis.</p>
      </aside>
    </div>`;
  // Mount launcher and modal as siblings so the shared modal manager can
  // make every background sibling inert without disabling the dialog itself.
  document.body.append($('#betterGuideLauncher', wrapper), $('#betterGuideModal', wrapper));
  guideClientId = makeGuideClientId();
  const savedSession = readGuideSession();
  guideMessages = Array.isArray(savedSession) ? savedSession.slice(-BETTERHABITS_CONFIG.guide.maxHistory) : [];
  guideRenderMessages();
  updateGuideQuota();
  $('#betterGuideLauncher')?.addEventListener('click', event=>openModal($('#betterGuideModal'), event.currentTarget));
  $$('[data-open-guide]').forEach(button=>button.addEventListener('click', event=>openModal($('#betterGuideModal'), event.currentTarget)));
  $('#guideForm')?.addEventListener('submit', event=>{ event.preventDefault(); const text=$('#guideInput').value; guideSendMessage(text); });
  $('#guideInput')?.addEventListener('keydown', event=>{ if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();$('#guideForm').requestSubmit();} });
  $$('[data-guide-tab]').forEach(button=>button.addEventListener('click',()=>guideSwitchTab(button.dataset.guideTab)));
  fetch('/api/status').then(r=>r.ok?r.json():null).then(data=>{
    guideApiAvailable=Boolean(data?.aiAvailable);
    const status=$('#guideModeLabel');
    if(status) status.textContent=guideApiAvailable?'AI siap':'Mode demo';
  }).catch(()=>{ const status=$('#guideModeLabel'); if(status) status.textContent='Mode demo'; });
  guideRenderSavedPlans();
  initBetterGuideActions();
}

/* ---------- 7-Day Better Challenge ---------- */
const CHALLENGE_TASKS = [
  'Pilih satu kebiasaan kecil yang ingin kamu mulai.',
  'Tentukan versi paling ringan dari kebiasaan itu.',
  'Siapkan pengingat atau lingkungan yang mendukung.',
  'Coba lakukan kebiasaanmu pada waktu yang realistis.',
  'Catat apa yang membantu dan apa yang menghambat.',
  'Sesuaikan langkahmu agar tetap terasa mungkin.',
  'Refleksikan proses dan pilih langkah berikutnya.'
];
function challengeTodayKey() { const d=new Date(); d.setHours(0,0,0,0); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
function challengeDayIndex(startDate) {
  if (!startDate) return -1;
  const start = new Date(`${startDate}T00:00:00`);
  const today = new Date(`${challengeTodayKey()}T00:00:00`);
  return Math.max(0, Math.floor((today-start)/86400000));
}
function renderChallenge() {
  const root=$('#challengeDays');
  if(!root) return;
  const state=readStore(STORAGE_KEYS.challenge,null);
  const started=Boolean(state?.startDate);
  const elapsed=started?Math.min(6,challengeDayIndex(state.startDate)):-1;
  const completed=Array.isArray(state?.done)?state.done.slice(0,7):Array(7).fill(false);
  while(completed.length<7) completed.push(false);
  const count=completed.filter(Boolean).length;
  const progress=$('#challengeProgressBar');
  if(progress) progress.style.width=`${count/7*100}%`;
  $('#challengeProgressText').textContent=`${count}/7`;
  $('#challengeTitle').textContent=!started?'Mulai perjalanan tujuh harimu.':count===7?'Kamu sudah menyelesaikan tantangan.':'Satu langkah kecil setiap hari.';
  $('#challengeDescription').textContent=!started?'Pilih tombol mulai. Misi hari pertama akan terbuka, lalu hari berikutnya mengikuti tanggal mulai tantangan.':count===7?'Keren. Ambil waktu untuk melihat apa yang ingin kamu lanjutkan.':'Tandai misi yang sudah kamu coba. Hari berikutnya terbuka mengikuti tanggal mulai tantangan.';
  $('#challengeStatus').textContent=!started?'Belum dimulai':count===7?'Selesai':`Hari ${elapsed+1} dari 7`;
  $('#startChallenge').hidden=started;
  $('#resetChallenge').hidden=!started;
  root.innerHTML=CHALLENGE_TASKS.map((task,index)=>{
    const unlocked=started && index<=elapsed;
    const done=Boolean(completed[index]);
    return `<article class="challenge-day ${done?'is-done':''} ${unlocked?'is-unlocked':'is-locked'}"><div class="challenge-day-top"><span>HARI ${String(index+1).padStart(2,'0')}</span><span class="challenge-day-state">${done?'✓ Selesai':unlocked?'Terbuka':'Terkunci'}</span></div><p>${task}</p><button type="button" data-challenge-toggle="${index}" ${!unlocked?'disabled':''} aria-pressed="${done}">${done?'Batalkan tanda':unlocked?'Tandai selesai':'Belum tersedia'}</button></article>`;
  }).join('');
  $('#challengeStorageNote').textContent=`Progres tantangan disimpan menggunakan ${storageMode}. Kamu bisa melewatkan hari tanpa kehilangan kesempatan untuk melanjutkan.`;
}
function initSevenDayChallenge() {
  if(!$('#challengeDays')) return;
  renderChallenge();
  $('#startChallenge')?.addEventListener('click',()=>{
    writeStore(STORAGE_KEYS.challenge,{startDate:challengeTodayKey(),done:Array(7).fill(false)});
    renderChallenge();
    showToast('Tantangan dimulai. Satu langkah kecil hari ini sudah cukup.');
  });
  $('#resetChallenge')?.addEventListener('click',()=>{
    writeStore(STORAGE_KEYS.challenge,{startDate:challengeTodayKey(),done:Array(7).fill(false)});
    renderChallenge();
    showToast('Tantangan dimulai ulang dari hari pertama.');
  });
  $('#challengeDays')?.addEventListener('click',event=>{
    const target=event.target instanceof Element?event.target:null;
    const button=target?.closest('[data-challenge-toggle]');
    if(!button) return;
    const state=readStore(STORAGE_KEYS.challenge,null);
    if(!state?.startDate) return;
    const index=Number(button.dataset.challengeToggle);
    const elapsed=Math.min(6,challengeDayIndex(state.startDate));
    if(index<0||index>elapsed) return;
    state.done=Array.isArray(state.done)?state.done:Array(7).fill(false);
    state.done[index]=!state.done[index];
    writeStore(STORAGE_KEYS.challenge,state);
    renderChallenge();
    showToast(state.done[index]?'Langkah hari ini berhasil dicatat. 🌱':'Tanda tantangan diperbarui.');
  });
}

/* ---------- Daily Inspiration ---------- */
const DAILY_QUOTES = [
  {text:'Kamu tidak harus menyelesaikan semuanya hari ini. Pilih satu langkah yang bisa dimulai.',by:'Catatan BetterHabits'},
  {text:'Konsistensi bukan tentang tidak pernah berhenti. Konsistensi juga berarti mau kembali mencoba.',by:'Catatan BetterHabits'},
  {text:'Buat kebiasaan baik lebih mudah ditemukan, lalu beri ruang untuk tumbuh.',by:'Catatan BetterHabits'},
  {text:'Progres kecil yang kamu sadari tetaplah progres.',by:'Catatan BetterHabits'},
  {text:'Jadwal yang baik bukan yang paling padat, tetapi yang memberi ruang untuk hal penting dan istirahat.',by:'Catatan BetterHabits'},
  {text:'Mulai dengan niat yang sederhana. Sesuaikan langkahmu seiring kamu belajar.',by:'Catatan BetterHabits'}
];
function renderDailyQuote(index) {
  const quote=DAILY_QUOTES[(index+DAILY_QUOTES.length)%DAILY_QUOTES.length];
  $('#dailyQuote').textContent=quote.text;
  $('#dailyQuoteByline').textContent=quote.by;
  $('#dailyQuote').dataset.quoteIndex=String((index+DAILY_QUOTES.length)%DAILY_QUOTES.length);
  const favorites=readStore(STORAGE_KEYS.quoteFavorites,[]);
  const saved=Array.isArray(favorites)&&favorites.some(item=>item.index===Number($('#dailyQuote').dataset.quoteIndex));
  $('#saveDailyQuote').textContent=saved?'♥ Tersimpan':'♡ Simpan';
  $('#saveDailyQuote').setAttribute('aria-pressed',String(saved));
}
function initDailyInspiration() {
  if(!$('#dailyQuote')) return;
  const dayOfYear=Math.floor((Date.now()-new Date(new Date().getFullYear(),0,0))/86400000);
  renderDailyQuote(dayOfYear%DAILY_QUOTES.length);
  $('#nextDailyQuote')?.addEventListener('click',()=>renderDailyQuote(Number($('#dailyQuote').dataset.quoteIndex)+1));
  $('#saveDailyQuote')?.addEventListener('click',()=>{
    const index=Number($('#dailyQuote').dataset.quoteIndex);
    const favorites=readStore(STORAGE_KEYS.quoteFavorites,[]);
    const list=Array.isArray(favorites)?favorites:[];
    const found=list.some(item=>item.index===index);
    writeStore(STORAGE_KEYS.quoteFavorites,found?list.filter(item=>item.index!==index):[{index,text:DAILY_QUOTES[index].text,savedAt:new Date().toISOString()},...list].slice(0,20));
    renderDailyQuote(index);
    showToast(found?'Inspirasi dihapus dari simpanan.':'Inspirasi disimpan di perangkat ini.');
  });
}


/* ---------- Bootstrap ---------- */
function boot() {
  detectStorageMode();
  if (!Object.prototype.hasOwnProperty.call(BETTERHABITS_CONFIG.coupons, appliedCoupon)) appliedCoupon = null;
  initTheme();
  initMobileMenu();
  initGlobalSearch();
  populateSearchSuggestions();
  initBackToTop();
  initReveal();
  initPageYear();
  updateCartBadges();
  initConfigLabels();
  initHomeProducts();
  initShopPage();
  initWishlistPanel();
  initRecentlyViewed();
  initBundleBuilder();
  initHabitQuiz();
  initHabitTracker();
  initCoupon();
  initCheckoutValidation();
  initCheckoutSubmit();
  initNewsletter();
  initOrderHistory();
  initSevenDayChallenge();
  initDailyInspiration();
  initBetterGuide();
  renderCartPage();
  if (storageMode !== 'localStorage') {
    const note = storageMode === 'memori sementara' ? 'Penyimpanan browser dibatasi; data hanya bertahan sementara.' : `Data memakai penyimpanan alternatif: ${storageMode}.`;
    setTimeout(() => showToast(note), 800);
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
