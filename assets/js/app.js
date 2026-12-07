/* Yashvi Fashion storefront. Static demo: cart, wishlist, account and orders live in this browser (localStorage). */
(function () {
  "use strict";
  const S = YF.settings;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const money = p => "₹" + (p / 100).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const params = () => new URLSearchParams(location.search);
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("yf_" + k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("yf_" + k, JSON.stringify(v)); } catch { toast("Storage is full or blocked in this browser"); } }
  };

  /* ---------- Icons ---------- */
  const I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 20s-7-4.4-9-9.2C1.8 7.4 4 4 7.4 4c2 0 3.4 1.2 4.6 2.6C13.2 5.2 14.6 4 16.6 4 20 4 22.2 7.4 21 10.8 19 15.6 12 20 12 20Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    left: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M2 6h12v10H2zM14 10h4l4 3v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M4 8h14l-4-4M20 16H6l4 4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 17 17 3l4 4L7 21z"/><path d="m7 13 2 2m1-5 2 2m1-5 2 2"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    wa: '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.53 1.74 6.5L3 29l6.68-1.75A12.96 12.96 0 0 0 16.04 29C23.2 29 29.04 23.18 29.04 16S23.2 3 16.04 3Zm0 23.8c-1.98 0-3.91-.53-5.6-1.53l-.4-.24-3.96 1.04 1.06-3.86-.26-.4A10.76 10.76 0 0 1 5.23 16c0-5.96 4.85-10.8 10.81-10.8 5.96 0 10.8 4.84 10.8 10.8 0 5.96-4.84 10.8-10.8 10.8Zm5.92-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.21.32-.83 1.06-1.02 1.27-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.6-1.91-1.8-2.23-.19-.32-.02-.5.14-.66.15-.14.32-.38.48-.56.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.59 1.16 3.12 1.32 3.34.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.04.13.62-.09 1.92-.79 2.19-1.54.27-.76.27-1.4.19-1.54-.08-.13-.29-.21-.61-.37Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="m12 2 3 6.6 7 .7-5.3 4.8 1.6 7L12 17.5 5.7 21.1l1.6-7L2 9.3l7-.7z"/></svg>',
    expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
    insta: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>'
  };

  /* ---------- Catalog helpers ---------- */
  const P = YF.products;
  const bySlug = s => P.find(p => p.slug === s);
  const byId = id => P.find(p => p.id === id);
  const catName = s => (YF.categories.find(c => c.slug === s) || {}).name || s;
  const stockOf = (p, color, size) => { const v = p.stock[color + "|" + size]; return v === undefined ? p.defaultStock : v; };
  const totalStock = p => p.colors.reduce((a, c) => a + p.sizes.reduce((b, s) => b + stockOf(p, c.name, s), 0), 0);
  const skuOf = (p, color, size) => `${p.id}-${color.replace(/\s+/g, "").slice(0, 4).toUpperCase()}-${size}`;
  function placeholder(p, color) {
    let hex = (color || p.colors[0]).hex;
    const n = parseInt(hex.slice(1), 16), lum = (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255;
    if (lum > 0.8) hex = "#b76e79";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#faf7f2"/><stop offset="1" stop-color="#efe6db"/></linearGradient></defs><rect width="300" height="400" fill="url(#g)"/><g transform="translate(150 180)" fill="none" stroke="${hex}" stroke-width="3"><path d="M0-62a12 12 0 1 1 12 12c-6 0-12 4-12 10v6"/><path d="M0-34 95 26H-95Z" fill="${hex}" fill-opacity=".18"/></g><text x="150" y="268" text-anchor="middle" font-family="Jost,Arial" font-size="17" letter-spacing="3" fill="#121212" fill-opacity=".7">${esc(catName(p.category).toUpperCase())}</text><text x="150" y="296" text-anchor="middle" font-family="Jost,Arial" font-size="12" letter-spacing="2" fill="#121212" fill-opacity=".45">PHOTO COMING SOON</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  /* Image paths: online URLs (https://...) get size parameters, local paths get "-sm.webp" or ".webp". */
  const src = (s, small = false) => /^https?:/.test(s) ? s + (s.includes("?") ? "&" : "?") + `auto=format&fit=crop&crop=faces,top&w=${small ? 600 : 1200}&h=${small ? 800 : 1600}&q=75` : s + (small ? "-sm.webp" : ".webp");
  const wide = (s, w = 1920) => /^https?:/.test(s) ? s + (s.includes("?") ? "&" : "?") + `auto=format&fit=crop&crop=faces,top&w=${w}&h=${Math.round(w * .55)}&q=75` : s + ".webp";
  const img = (p, i = 0, small = false) => p.images[i] ? src(p.images[i], small) : placeholder(p);
  /* ---------- Owner photos ----------
     Any photo saved in the "photos" folder with the right name replaces the sample photo automatically.
     Products: photos/products/YF004/1.jpg, 2.jpg ... (up to 12). Homepage: photos/home/slide-1.jpg etc.
     Open photo-guide.html on the site to see every file name. */
  const OWN = "photos/";
  const ownP = (p, n) => `${OWN}products/${p.id}/${n}.jpg`;
  const pa = (local, fb) => `src="${local}" data-fb="${fb}" onerror="this.onerror=null;this.src=this.dataset.fb"`;
  const pimg = (p, i = 0, small = false) => pa(ownP(p, i + 1), img(p, i, small));
  const probe = u => new Promise(ok => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = u; });
  const waLink = (text = "") => `https://wa.me/${S.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  const productUrl = p => new URL("product.html?slug=" + p.slug, location.href).href;
  const waProduct = p => waLink(`Hi Yashvi Fashion, I am interested in "${p.name}" (${p.id}, ${money(p.price)}). Please share available sizes and more photos.\n${productUrl(p)}`);
  /* Swiper (https://swiperjs.com) is bundled in assets/vendor and loaded only on pages that use it. */
  let swiperP;
  function loadSwiper() {
    if (window.Swiper) return Promise.resolve(window.Swiper);
    return swiperP || (swiperP = new Promise((ok, no) => {
      const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "assets/vendor/swiper/swiper-bundle.min.css"; document.head.appendChild(l);
      const sc = document.createElement("script"); sc.src = "assets/vendor/swiper/swiper-bundle.min.js"; sc.onload = () => ok(window.Swiper); sc.onerror = no; document.head.appendChild(sc);
    }));
  }
  const altOf = p => p.images.length ? `${p.name}, ${p.colors[0].name}, worn by model` : `${p.name} placeholder image`;
  const isNew = p => (Date.now() - new Date(p.added)) / 864e5 < 30;
  const minPrice = p => p.price;

  /* ---------- Cart ---------- */
  const Cart = {
    items() { return store.get("cart", []); },
    save(items) { store.set("cart", items); renderCount(); },
    add(p, color, size, qty) {
      const items = this.items(); const sku = skuOf(p, color, size);
      const max = stockOf(p, color, size); const ex = items.find(i => i.sku === sku);
      const want = (ex ? ex.qty : 0) + qty;
      if (want > max) { toast(max ? `Only ${max} available in this size` : "This size is sold out"); return false; }
      if (ex) ex.qty = want; else items.push({ sku, id: p.id, color, size, qty });
      this.save(items); return true;
    },
    setQty(sku, qty) {
      let items = this.items(); const it = items.find(i => i.sku === sku); if (!it) return;
      const p = byId(it.id); const max = stockOf(p, it.color, it.size);
      if (qty > max) { toast(`Only ${max} available`); qty = max; }
      if (qty <= 0) items = items.filter(i => i.sku !== sku); else it.qty = qty;
      this.save(items);
    },
    remove(sku) { this.save(this.items().filter(i => i.sku !== sku)); },
    clear() { this.save([]); store.set("coupon", null); },
    count() { return this.items().reduce((a, i) => a + i.qty, 0); },
    lines() { return this.items().map(i => ({ ...i, p: byId(i.id) })).filter(l => l.p); },
    totals(couponCode) {
      const lines = this.lines();
      const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
      let discount = 0, coupon = null, couponError = "";
      const code = couponCode !== undefined ? couponCode : store.get("coupon", null);
      if (code) {
        const c = YF.coupons[code];
        if (!c) couponError = "This code is not valid";
        else if (subtotal < c.minSpend) couponError = `Add ${money(c.minSpend - subtotal)} more to use ${code}`;
        else { coupon = code; discount = c.type === "percent" ? Math.round(subtotal * c.value / 10000) * 100 : Math.min(c.value, subtotal); }
      }
      const after = subtotal - discount;
      const shipping = lines.length === 0 || after >= S.freeShippingAbove ? 0 : S.shippingFee;
      return { lines, subtotal, discount, coupon, couponError, shipping, total: after + shipping };
    }
  };
  const Wish = {
    ids() { return store.get("wishlist", []); },
    has(id) { return this.ids().includes(id); },
    toggle(id) { const s = new Set(this.ids()); s.has(id) ? s.delete(id) : s.add(id); store.set("wishlist", [...s]); renderCount(); return s.has(id); }
  };
  const Auth = {
    user() { return store.get("user", null); },
    login(u) { store.set("user", u); },
    logout() { store.set("user", null); }
  };

  /* ---------- UI helpers ---------- */
  let toastTimer;
  function toast(msg) {
    let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function renderCount() {
    const c = Cart.count(); $$("[data-cart-count]").forEach(e => e.textContent = c || "");
    const w = Wish.ids().length; $$("[data-wish-count]").forEach(e => e.textContent = w || "");
  }
  let lastFocus;
  function openPanel(el) {
    lastFocus = document.activeElement; el.classList.add("open"); $(".overlay").classList.add("open");
    el.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; document.body.classList.add("panel-open");
    const f = el.querySelector("input,button,a"); f && setTimeout(() => f.focus(), 50);
  }
  function closePanels() {
    $$(".drawer.open,.search-modal.open,.modal.open").forEach(e => { e.classList.remove("open"); e.setAttribute("aria-hidden", "true"); });
    $(".overlay").classList.remove("open"); document.body.style.overflow = ""; document.body.classList.remove("panel-open"); lastFocus && lastFocus.focus && lastFocus.focus();
  }
  function trapFocus(e) {
    const open = $(".drawer.open,.search-modal.open,.modal.open"); if (!open || e.key !== "Tab") return;
    const f = $$('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]', open).filter(x => x.offsetParent !== null);
    if (!f.length) return; const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function reveal() {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -40px 0px" });
    els.forEach(e => io.observe(e));
  }

  /* ---------- Layout ---------- */
  const page = document.body.dataset.page || "";
  function header() {
    const cats = YF.categories.map(c => `<li><a href="shop.html?category=${c.slug}">${esc(c.name)}</a></li>`).join("");
    const nav = [
      ["index.html", "Home", "home"], ["shop.html?collection=new-arrivals", "New Arrivals", "new"], ["shop.html?collection=sale", "Sale", "sale"], ["shop.html", "All Collection", "shop"], ["about.html", "About Us", "about"]
    ];
    const cur = page === "home" ? "home" : page === "shop" ? (params().get("collection") === "new-arrivals" ? "new" : params().get("collection") === "sale" ? "sale" : params().get("category") ? "cat" : "shop") : page;
    const ann = S.announcement;
    return `
    <a class="skip-link" href="#main">Skip to content</a>
    ${S.demoMode ? `<div class="demo-strip"><span class="hide-sm">Online payments coming soon. </span>To order, WhatsApp us on <a href="${waLink("Hi Yashvi Fashion, I would like to place an order.")}" target="_blank" rel="noopener">${esc(S.phone)}</a></div>` : ""}
    <div class="announcement" role="region" aria-label="Announcement">
      <div class="announcement__inner page-width">
        ${ann.length > 1 ? `<button type="button" data-ann="-1" aria-label="Previous announcement">${I.left}</button>` : ""}
        <p class="announcement__msg" aria-live="polite">${esc(ann[0])}</p>
        ${ann.length > 1 ? `<button type="button" data-ann="1" aria-label="Next announcement">${I.right}</button>` : ""}
      </div>
    </div>
    <header class="site-header">
      <div class="header page-width">
        <button class="icon-btn menu-toggle" type="button" data-open="menu" aria-label="Open menu">${I.menu}</button>
        <a class="header__logo" href="index.html" aria-label="Yashvi Fashion home">
          <img src="assets/images/brand/logo-mark.jpg" alt="" width="56" height="56">
          <span class="header__logo-text"><strong>Yashvi</strong><span>Fashion</span></span>
        </a>
        <nav class="header__nav" aria-label="Main">
          <ul>
            ${nav.map(n => `<li><a href="${n[0]}" ${cur === n[2] ? 'aria-current="page"' : ""}><span>${n[1]}</span></a></li>`).join("")}
            <li class="has-dropdown"><button type="button" aria-expanded="false" ${cur === "cat" ? 'aria-current="page"' : ""}><span>Categories</span>${I.chev}</button><ul class="dropdown">${cats}</ul></li>
            <li><a href="contact.html" ${cur === "contact" ? 'aria-current="page"' : ""}><span>Contact</span></a></li>
          </ul>
        </nav>
        <div class="header__icons">
          <span class="region-label">India | INR ₹</span>
          <button class="icon-btn" type="button" data-open="search" aria-label="Search">${I.search}</button>
          <a class="icon-btn hide-sm" href="wishlist.html" aria-label="Wishlist">${I.heart}<span class="bubble" data-wish-count></span></a>
          <a class="icon-btn hide-sm" href="account.html" aria-label="Account">${I.user}</a>
          <button class="icon-btn" type="button" data-open="cart" aria-label="Cart">${I.bag}<span class="bubble" data-cart-count></span></button>
        </div>
      </div>
    </header>
    <div class="overlay" data-close></div>
    <div class="search-modal" id="search" role="dialog" aria-modal="true" aria-label="Search" aria-hidden="true">
      <form action="shop.html" role="search">
        <div class="field" style="margin:0"><label class="visually-hidden" for="q">Search</label><input class="input" id="q" name="q" type="search" placeholder="Search tops, shirts, jeans, SKU" autocomplete="off"></div>
        <button class="icon-btn" type="submit" aria-label="Submit search">${I.search}</button>
        <button class="icon-btn" type="button" data-close aria-label="Close search">${I.close}</button>
      </form>
      <div class="search-results" id="search-results" aria-live="polite"></div>
    </div>
    <aside class="drawer drawer--left" id="menu" aria-label="Menu" aria-hidden="true">
      <div class="drawer__head"><h2>Menu</h2><button class="icon-btn" data-close aria-label="Close menu">${I.close}</button></div>
      <nav class="drawer__body mobile-nav" aria-label="Mobile">
        ${nav.map(n => `<a href="${n[0]}" ${cur === n[2] ? 'aria-current="page"' : ""}>${n[1]}</a>`).join("")}
        <details class="mobile-nav__cats" ${cur === "cat" ? "open" : ""}><summary>Categories ${I.chev}</summary>
          <div class="sub">${YF.categories.map(c => `<a href="shop.html?category=${c.slug}">${esc(c.name)}</a>`).join("")}</div>
        </details>
        <a href="contact.html" ${cur === "contact" ? 'aria-current="page"' : ""}>Contact</a>
        <div class="mobile-nav__icons"><a href="wishlist.html">${I.heart} Wishlist</a><a href="account.html">${I.user} Account</a></div>
      </nav>
      <div class="drawer__foot mobile-nav__foot">
        <a class="btn btn--wa btn--block" href="${waLink("Hi Yashvi Fashion, I have an inquiry.")}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a>
        <a class="btn btn--outline btn--block" href="tel:${S.phone.replace(/\s/g, "")}">${I.phone} Call ${esc(S.phone)}</a>
      </div>
    </aside>
    <aside class="drawer drawer--right" id="cart" aria-label="Cart" aria-hidden="true">
      <div class="drawer__head"><h2>Your cart</h2><button class="icon-btn" data-close aria-label="Close cart">${I.close}</button></div>
      <div class="drawer__body" id="cart-drawer-body"></div>
      <div class="drawer__foot" id="cart-drawer-foot"></div>
    </aside>`;
  }
  function footer() {
    return `<footer class="footer">
      <div class="footer__top page-width">
        <div class="footer__brand">
          <img src="assets/images/brand/logo-mark.jpg" alt="Yashvi Fashion logo" width="90" height="90" loading="lazy">
          <p class="small">Premium western wear for women, from the heart of ${esc(S.city)}. Designed for everyday confidence.</p>
          <ul class="footer__contact small">
            <li>${I.phone}<a href="tel:${S.phone.replace(/\s/g, "")}">${esc(S.phone)}</a></li>
            <li>${I.wa}<a href="${waLink()}" target="_blank" rel="noopener">WhatsApp us</a></li>
            <li>${I.pin}<span>${esc(S.address)}</span></li>
          </ul>
          <div class="socials"><a class="icon-btn" href="${esc(S.instagram)}" aria-label="Instagram">${I.insta}</a></div>
        </div>
        <div><h2>Shop</h2><ul>
          <li><a href="shop.html?collection=new-arrivals">New Arrivals</a></li><li><a href="shop.html?collection=sale">Sale</a></li>
          ${YF.categories.slice(0, 5).map(c => `<li><a href="shop.html?category=${c.slug}">${esc(c.name)}</a></li>`).join("")}
        </ul></div>
        <div><h2>More Information</h2><ul>
          <li><a href="about.html">About Us</a></li><li><a href="contact.html">Contact Us</a></li>
          <li><a href="policy.html?p=shipping">Shipping Policy</a></li><li><a href="policy.html?p=returns">Return and Cancellation Policy</a></li>
          <li><a href="policy.html?p=privacy">Privacy Policy</a></li><li><a href="policy.html?p=terms">Terms of Service</a></li>
          <li><a href="order.html">Track Order</a></li>
        </ul></div>
        <div><h2>Subscribe to our emails</h2>
          <p class="small">Be the first to know about new arrivals and offers.</p>
          <form class="newsletter-form" data-newsletter novalidate>
            <label class="visually-hidden" for="nl-email">Email</label>
            <input class="input" id="nl-email" type="email" placeholder="Email" required autocomplete="email">
            <button type="submit" aria-label="Subscribe">${I.arrow}</button>
          </form>
        </div>
      </div>
      <div class="footer__bottom page-width">
        <span>India | INR ₹</span>
        <span>© ${Math.max(2027, new Date().getFullYear())}, Yashvi Fashion</span>
      </div>
    </footer>`;
  }

  function cardHTML(p) {
    const out = totalStock(p) === 0, sale = p.mrp && p.mrp > p.price, w = Wish.has(p.id);
    return `<li class="reveal"><div class="card">
      <div class="card__media">
        <a href="product.html?slug=${p.slug}" tabindex="-1" aria-hidden="true"><img ${pimg(p, 0, true)} alt="" loading="lazy" width="450" height="600">${p.images[1] ? `<img class="card__alt" ${pimg(p, 1, true)} alt="" loading="lazy" width="450" height="600">` : ""}</a>
        ${p.images.length > 1 ? `<span class="card__count">${p.images.length} photos</span>` : ""}
        ${out ? '<span class="badge badge--dark">Sold out</span>' : sale ? '<span class="badge">Sale</span>' : isNew(p) ? '<span class="badge badge--dark">New</span>' : ""}
      </div>
      <button class="card__wish" type="button" data-wish="${p.id}" aria-pressed="${w}" aria-label="${w ? "Remove from" : "Add to"} wishlist: ${esc(p.name)}">${I.heart}</button>
      <div class="card__info">
        <h3 class="card__title"><a href="product.html?slug=${p.slug}">${esc(p.name)}</a></h3>
        <div class="swatch-dots" aria-label="${p.colors.length} colours">${p.colors.map(c => `<i style="background:${c.hex}" title="${esc(c.name)}"></i>`).join("")}</div>
        <div class="price">${sale ? `<s><span class="visually-hidden">Regular price</span>${money(p.mrp)}</s><span class="visually-hidden">Sale price</span>` : ""}${money(p.price)}</div>
        <button class="card__quick" type="button" data-quick="${p.slug}" ${out ? "disabled" : ""}>${out ? "Sold out" : "Choose options"}</button>
      </div>
    </div></li>`;
  }

  /* ---------- Cart drawer ---------- */
  function lineHTML(l, compact) {
    return `<div class="cart-line">
      <a href="product.html?slug=${l.p.slug}"><img ${pimg(l.p, 0, true)} alt="${esc(l.p.name)}" loading="lazy"></a>
      <div>
        <h3><a href="product.html?slug=${l.p.slug}">${esc(l.p.name)}</a></h3>
        <div class="price small">${money(l.p.price)}</div>
        <dl><dt>Colour: </dt><dd>${esc(l.color)}</dd> · <dt>Size: </dt><dd>${esc(l.size)}</dd></dl>
        <div style="display:flex;gap:1.2rem;align-items:center;margin-top:.6rem">
          <div class="qty"><button type="button" data-qty="${l.sku}" data-d="-1" aria-label="Decrease quantity of ${esc(l.p.name)}">−</button><input type="number" min="0" value="${l.qty}" data-qty-input="${l.sku}" aria-label="Quantity of ${esc(l.p.name)}"><button type="button" data-qty="${l.sku}" data-d="1" aria-label="Increase quantity of ${esc(l.p.name)}">+</button></div>
          <button class="link small" type="button" data-remove="${l.sku}">Remove</button>
        </div>
      </div>
      ${compact ? "" : `<div class="price line-total">${money(l.p.price * l.qty)}</div>`}
    </div>`;
  }
  function freeShipHTML(t) {
    const left = S.freeShippingAbove - (t.subtotal - t.discount);
    const pct = Math.min(100, ((t.subtotal - t.discount) / S.freeShippingAbove) * 100);
    return `<div class="free-ship">${left > 0 ? `Add <b>${money(left)}</b> more for free shipping` : "You have unlocked free shipping"}<div class="progress"><span style="width:${pct}%"></span></div></div>`;
  }
  function renderDrawer() {
    const t = Cart.totals(), body = $("#cart-drawer-body"), foot = $("#cart-drawer-foot"); if (!body) return;
    if (!t.lines.length) {
      body.innerHTML = `<div class="empty"><p>Your cart is empty</p><a class="btn" href="shop.html">Continue shopping</a></div>`; foot.innerHTML = ""; return;
    }
    body.innerHTML = freeShipHTML(t) + t.lines.map(l => lineHTML(l, true)).join("");
    foot.innerHTML = `<div class="summary-row"><span>Subtotal</span><span class="price">${money(t.subtotal)}</span></div>
      <p class="small muted">Taxes included. Discounts and shipping calculated at checkout.</p>
      <div style="display:grid;gap:1rem"><a class="btn btn--block" href="checkout.html">Check out</a><a class="btn btn--outline btn--block" href="cart.html">View cart</a></div>`;
  }
  function refreshCartViews() { renderDrawer(); renderCount(); if (page === "cart") renderCartPage(); if (page === "checkout") renderCheckoutSummary(); }

  /* ---------- Quick add modal ---------- */
  function quickAdd(slug) {
    const p = bySlug(slug); if (!p) return;
    let m = $("#quick"); if (!m) { m = document.createElement("div"); m.className = "modal"; m.id = "quick"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true"); m.setAttribute("aria-label", "Choose options"); document.body.appendChild(m); }
    m.innerHTML = `<div class="overlay open" data-close></div><div class="modal__box">
      <button class="icon-btn modal__close" data-close aria-label="Close">${I.close}</button>
      <div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:2.4rem">
        <img ${pimg(p, 0, true)} alt="${esc(altOf(p))}" style="aspect-ratio:3/4;object-fit:cover;width:100%">
        <div><h2 style="font-size:2.4rem">${esc(p.name)}</h2><div class="product__price">${money(p.price)}</div><p class="tax-note">Taxes included.</p>
        <form data-variant-form="${p.slug}">${variantFields(p, "q")}<button class="btn btn--block" type="submit">Add to cart</button></form>
        <a class="btn btn--wa btn--block" style="margin-top:1rem" href="${waProduct(p)}" target="_blank" rel="noopener">${I.wa} Inquire on WhatsApp</a>
        <p style="margin-top:1.6rem"><a class="link" href="product.html?slug=${p.slug}">View all ${p.images.length || 1} photos and details</a></p></div>
      </div></div>`;
    lastFocus = document.activeElement; m.classList.add("open"); bindVariantForm($("form", m), p);
    setTimeout(() => $("input:not(:disabled)", m)?.focus(), 50);
  }
  function variantFields(p, pre) {
    const firstColor = p.colors.find(c => p.sizes.some(s => stockOf(p, c.name, s) > 0)) || p.colors[0];
    return `<fieldset><legend>Colour: <b data-color-label>${esc(firstColor.name)}</b></legend><div class="opt-row">
      ${p.colors.map(c => `<label class="opt-swatch" title="${esc(c.name)}"><input type="radio" name="color" value="${esc(c.name)}" ${c === firstColor ? "checked" : ""} aria-label="${esc(c.name)}"><span style="background:${c.hex}"></span></label>`).join("")}
      </div></fieldset>
      <fieldset><legend>Size <span data-size-label></span></legend><div class="opt-row" data-sizes>
      ${p.sizes.map(s => `<label class="opt-pill"><input type="radio" name="size" value="${esc(s)}"><span>${esc(s)}</span></label>`).join("")}
      </div><div class="field__error" data-size-error hidden>Please select a size</div></fieldset>
      <div class="stock-note" data-stock aria-live="polite">Select a size to see availability</div>
      <fieldset><legend>Quantity</legend><div class="qty"><button type="button" data-step="-1" aria-label="Decrease quantity">−</button><input type="number" name="qty" value="1" min="1" max="10" aria-label="Quantity"><button type="button" data-step="1" aria-label="Increase quantity">+</button></div></fieldset>`;
  }
  function bindVariantForm(form, p, onChange) {
    const update = () => {
      const color = form.color.value || p.colors[0].name;
      $("[data-color-label]", form).textContent = color;
      $$("input[name=size]", form).forEach(i => { const st = stockOf(p, color, i.value); i.disabled = st <= 0; if (i.disabled && i.checked) i.checked = false; i.nextElementSibling.title = st <= 0 ? "Sold out" : ""; });
      const size = form.querySelector("input[name=size]:checked")?.value, note = $("[data-stock]", form);
      const btn = form.querySelector("button[type=submit]");
      note.className = "stock-note";
      if (!size) { note.textContent = "Select a size to see availability"; note.classList.add("low"); }
      else { const st = stockOf(p, color, size); note.textContent = st > 3 ? "In stock, ready to ship" : `In stock (${st} left)`; if (st <= 3) note.classList.add("low"); $("[data-size-error]", form).hidden = true; }
      if (p.colors.every(c => p.sizes.every(s => stockOf(p, c.name, s) <= 0))) { note.textContent = "Sold out"; note.className = "stock-note out"; btn.disabled = true; btn.textContent = "Sold out"; }
      onChange && onChange(color, size);
    };
    form.addEventListener("change", update);
    form.addEventListener("click", e => { const b = e.target.closest("[data-step]"); if (!b) return; const q = form.qty; q.value = Math.max(1, Math.min(10, (+q.value || 1) + +b.dataset.step)); });
    form.addEventListener("submit", e => {
      e.preventDefault();
      const size = form.querySelector("input[name=size]:checked")?.value;
      if (!size) { $("[data-size-error]", form).hidden = false; form.querySelector("input[name=size]:not(:disabled)")?.focus(); return; }
      const qty = Math.max(1, Math.min(10, parseInt(form.qty.value, 10) || 1));
      if (form.dataset.buyNow === "1") { form.dataset.buyNow = ""; if (Cart.add(p, form.color.value, size, qty)) location.href = "checkout.html"; return; }
      if (Cart.add(p, form.color.value, size, qty)) { closePanels(); $("#quick")?.classList.remove("open"); refreshCartViews(); openPanel($("#cart")); }
    });
    update();
  }

  /* ---------- Search ---------- */
  function searchProducts(q) {
    q = q.trim().toLowerCase(); if (!q) return P;
    const terms = q.split(/\s+/);
    return P.filter(p => { const hay = [p.name, p.id, catName(p.category), p.fabric, p.fit, p.description, ...p.colors.map(c => c.name), ...p.colors.flatMap(c => p.sizes.map(s => skuOf(p, c.name, s)))].join(" ").toLowerCase(); return terms.every(t => hay.includes(t)); });
  }
  function bindSearch() {
    const input = $("#q"), out = $("#search-results"); let t;
    input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => {
      const q = input.value.trim(); if (q.length < 2) { out.innerHTML = ""; return; }
      const r = searchProducts(q).slice(0, 6);
      out.innerHTML = r.length ? `<p class="small muted">Products</p>` + r.map(p => `<a href="product.html?slug=${p.slug}"><img ${pimg(p, 0, true)} alt=""><span>${esc(p.name)}<br><span class="price small">${money(p.price)}</span></span></a>`).join("") + `<p style="margin-top:1rem"><a class="link" href="shop.html?q=${encodeURIComponent(q)}">Search for "${esc(q)}"</a></p>`
        : `<p>No results for "${esc(q)}"</p>`;
    }, 150); });
  }

  /* ---------- Global events ---------- */
  function bindGlobal() {
    document.addEventListener("click", e => {
      const t = e.target;
      const open = t.closest("[data-open]"); if (open) { const id = open.dataset.open; if (id === "cart") renderDrawer(); openPanel($("#" + id)); return; }
      if (t.closest("[data-close]")) { closePanels(); return; }
      const w = t.closest("[data-wish]"); if (w) { const on = Wish.toggle(w.dataset.wish); $$(`[data-wish="${w.dataset.wish}"]`).forEach(b => { b.setAttribute("aria-pressed", on); }); toast(on ? "Added to wishlist" : "Removed from wishlist"); if (page === "wishlist") renderWishlist(); return; }
      const q = t.closest("[data-quick]"); if (q) { quickAdd(q.dataset.quick); return; }
      const qb = t.closest("[data-qty]"); if (qb) { const it = Cart.items().find(i => i.sku === qb.dataset.qty); if (it) { Cart.setQty(it.sku, it.qty + +qb.dataset.d); refreshCartViews(); } return; }
      const rm = t.closest("[data-remove]"); if (rm) { Cart.remove(rm.dataset.remove); refreshCartViews(); toast("Item removed"); return; }
      const dd = t.closest(".has-dropdown > button"); if (dd) { const li = dd.parentElement; const o = li.classList.toggle("open"); dd.setAttribute("aria-expanded", o); return; }
      if (!t.closest(".has-dropdown")) $$(".has-dropdown.open").forEach(li => { li.classList.remove("open"); li.firstElementChild.setAttribute("aria-expanded", "false"); });
    });
    document.addEventListener("change", e => { const i = e.target.closest("[data-qty-input]"); if (i) { Cart.setQty(i.dataset.qtyInput, parseInt(i.value, 10) || 0); refreshCartViews(); } });
    document.addEventListener("keydown", e => { if (e.key === "Escape") { closePanels(); $("#quick")?.classList.remove("open"); } trapFocus(e); });
    document.addEventListener("submit", e => {
      const f = e.target.closest("[data-newsletter]"); if (!f) return; e.preventDefault();
      const em = f.querySelector("input"); if (!/^\S+@\S+\.\S+$/.test(em.value)) { em.setAttribute("aria-invalid", "true"); toast("Please enter a valid email"); return; }
      em.removeAttribute("aria-invalid"); const l = store.get("newsletter", []); l.push(em.value); store.set("newsletter", l); em.value = ""; toast("Thanks for subscribing (demo: saved in this browser only)");
    });
    // announcement rotation
    let ai = 0; const msg = $(".announcement__msg");
    const showAnn = d => { ai = (ai + d + S.announcement.length) % S.announcement.length; msg.style.opacity = 0; setTimeout(() => { msg.textContent = S.announcement[ai]; msg.style.opacity = 1; }, 200); };
    $$("[data-ann]").forEach(b => b.addEventListener("click", () => showAnn(+b.dataset.ann)));
    if (S.announcement.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => showAnn(1), 5000);
    // hide header on scroll down
    let lastY = 0; const hd = $(".site-header");
    addEventListener("scroll", () => { const y = scrollY; hd.classList.toggle("is-hidden", y > lastY && y > 300); lastY = y; }, { passive: true });
    bindSearch();
  }
  function bindSliders(root = document) {
    $$("[data-slider]", root).forEach(w => {
      const s = $(".slider", w), prev = $("[data-prev]", w), next = $("[data-next]", w), cnt = $("[data-count]", w);
      const upd = () => { const per = Math.round(s.clientWidth / (s.firstElementChild?.clientWidth || 1)); const total = Math.max(1, Math.ceil(s.children.length / per)); const cur = Math.min(total, Math.round(s.scrollLeft / s.clientWidth) + 1); cnt.textContent = `${cur} / ${total}`; prev.disabled = s.scrollLeft < 5; next.disabled = s.scrollLeft + s.clientWidth >= s.scrollWidth - 5; };
      prev.onclick = () => s.scrollBy({ left: -s.clientWidth, behavior: "smooth" });
      next.onclick = () => s.scrollBy({ left: s.clientWidth, behavior: "smooth" });
      s.addEventListener("scroll", () => requestAnimationFrame(upd), { passive: true }); addEventListener("resize", upd); upd();
    });
  }
  function sliderHTML(list) {
    return `<div class="slider-wrap" data-slider><ul class="slider" role="list" aria-label="Products">${list.map(cardHTML).join("")}</ul>
      <div class="slider-buttons"><button type="button" data-prev aria-label="Previous slide">${I.left}</button><span data-count aria-live="polite">1 / 1</span><button type="button" data-next aria-label="Next slide">${I.right}</button></div></div>`;
  }

  /* ---------- Pages ---------- */
  const Pages = {};

  Pages.home = () => {
    const H = YF.home, main = $("#main");
    const newest = [...P].sort((a, b) => (a.demo ? 1 : 0) - (b.demo ? 1 : 0) || b.added.localeCompare(a.added));
    const best = P.filter(p => p.collections.includes("bestsellers"));
    const catImg = slug => { const p = P.find(x => x.category === slug && x.images.length) || P.find(x => x.category === slug); return pa(`${OWN}home/category-${slug}.jpg`, p ? img(p, 0, true) : ""); };
    const href = h => h === "whatsapp" ? `${waLink("Hi Yashvi Fashion, I would like to know more about your collection.")}" target="_blank" rel="noopener` : h;
    main.innerHTML = `
      <section class="hero-slider" aria-label="Featured collections">
        <div class="swiper hero-swiper"><div class="swiper-wrapper">
          ${H.slides.map((s, i) => `<div class="swiper-slide hero-slide${s.portrait ? " hero-slide--portrait" : ""}">
            <img class="hero-slide__img" ${pa(`${OWN}home/slide-${i + 1}.jpg`, s.portrait ? src(s.image) : wide(s.image))} alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>
            ${s.portrait ? `<img class="hero-slide__portrait" ${pa(`${OWN}home/slide-${i + 1}.jpg`, src(s.image))} alt="Yashvi Fashion pink stripe wrap shirt" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>` : ""}
            <div class="hero-slide__shade"></div>
            <div class="hero-slide__content page-width">
              <div class="hero-slide__box">
                <div class="hero__eyebrow">${esc(s.eyebrow)}</div>
                <${i ? "h2" : "h1"} class="hero-slide__title">${esc(s.title)}<span class="hero__script">${esc(s.script)}</span></${i ? "h2" : "h1"}>
                <p class="hero__text">${esc(s.text)}</p>
                <a class="btn btn--light" href="${href(s.cta.href)}">${esc(s.cta.label)}</a>
              </div>
            </div>
          </div>`).join("")}
        </div>
        <div class="swiper-pagination"></div>
        <button class="hero-nav hero-nav--prev" type="button" aria-label="Previous slide">${I.left}</button>
        <button class="hero-nav hero-nav--next" type="button" aria-label="Next slide">${I.right}</button>
        </div>
      </section>
      <section class="marquee" aria-label="Highlights"><div class="marquee__track">${Array(2).fill(["Premium Western Wear", "Sizes XS to 3XL", "New Arrivals Every Week", "Made for Bhavnagar Women", "Order on WhatsApp"].map(t => `<span>${t}</span>`).join("")).join("")}</div></section>
      <section class="section page-width">
        <div class="section-head section-head--center reveal"><span class="eyebrow">Explore</span><h2>Shop By Category</h2></div>
        <div class="swiper cat-swiper reveal"><div class="swiper-wrapper">
          ${YF.categories.map(c => `<div class="swiper-slide"><a class="cat-tile" href="shop.html?category=${c.slug}"><img ${catImg(c.slug)} alt="" loading="lazy"><span>${esc(c.name)}</span></a></div>`).join("")}
        </div></div>
      </section>
      <section class="section page-width">
        <div class="section-head reveal"><h2>Latest Styles</h2><a class="link" href="shop.html?collection=new-arrivals">View all</a></div>
        ${sliderHTML(newest.slice(0, 10))}
      </section>
      <section class="section page-width">
        <div class="promo-grid">${H.promo.map((b, i) => `<a class="promo reveal" href="${b.href}"><img ${pa(`${OWN}home/promo-${i + 1}.jpg`, src(b.image))} alt="" loading="lazy"><div class="promo__text"><h3>${esc(b.title)}</h3><p>${esc(b.text)}</p><span class="link">Shop now</span></div></a>`).join("")}</div>
      </section>
      <section class="section page-width">
        <div class="section-head reveal"><h2>Customer Favourites</h2><a class="link" href="shop.html?collection=bestsellers">View all</a></div>
        <ul class="grid">${best.slice(0, 4).map(cardHTML).join("")}</ul>
      </section>
      <section class="store-band">
        <div class="store-band__media"><img ${pa(`${OWN}home/store.jpg`, wide(H.storeImage, 1400))} alt="" loading="lazy"></div>
        <div class="store-band__text reveal">
          <span class="eyebrow">Our Boutique</span>
          <h2>Visit Yashvi Fashion in ${esc(S.city)}</h2>
          <p>Step into our store to see the full collection, feel the fabrics and try on your size. Our team will help you style the perfect look for work, college, travel or a special evening.</p>
          <p class="small">${I.pin} ${esc(S.address)}<br>${I.clock} ${esc(S.hours)}</p>
          <div class="btn-row"><a class="btn btn--wa" href="${waLink("Hi Yashvi Fashion, I would like to visit your store. Please share the location.")}" target="_blank" rel="noopener">${I.wa} WhatsApp us</a><a class="btn btn--outline" href="contact.html">Get directions</a></div>
        </div>
      </section>
      <section class="section page-width">
        <div class="section-head section-head--center reveal"><span class="eyebrow">Lookbook</span><h2>Styled by Yashvi</h2><p class="muted">Tap any look to view it larger.</p></div>
        <div class="lookbook">${H.lookbook.map((s, i) => `<button type="button" class="lookbook__item reveal" data-lb="${i}" aria-label="View look ${i + 1}"><img ${pa(`${OWN}home/lookbook-${i + 1}.jpg`, src(s, true))} alt="" loading="lazy"></button>`).join("")}</div>
      </section>
      <section class="section page-width" aria-label="Why shop with us">
        <div class="features reveal">
          <div>${I.wa}<h3>Order on WhatsApp</h3><p>Ask for sizes, more photos and videos</p></div>
          <div>${I.swap}<h3>Easy exchange</h3><p>Within ${S.returnWindowDays} days on eligible items</p></div>
          <div>${I.ruler}<h3>Sizes XS to 3XL</h3><p>Body and garment size charts</p></div>
          <div>${I.truck}<h3>Shipping across India</h3><p>Free above ${money(S.freeShippingAbove)} on prepaid orders</p></div>
        </div>
      </section>
      <section class="section testimonials">
        <div class="page-width">
          <div class="section-head section-head--center reveal"><span class="eyebrow">Happy Customers</span><h2>What our customers say</h2></div>
          <div class="swiper testi-swiper"><div class="swiper-wrapper">
            ${H.testimonials.map(t => `<div class="swiper-slide"><figure class="testi"><div class="testi__stars" aria-hidden="true">${I.star.repeat(5)}</div><blockquote>${esc(t.text)}</blockquote><figcaption>${esc(t.name)}, ${esc(t.city)}</figcaption></figure></div>`).join("")}
          </div><div class="swiper-pagination"></div></div>
        </div>
      </section>
      <section class="section wa-band">
        <div class="page-width wa-band__inner reveal">
          <div><h2>Saw something you like?</h2><p>Send us a WhatsApp message and get more photos, videos, size help and the best price on any product.</p></div>
          <a class="btn btn--wa btn--lg" href="${waLink("Hi Yashvi Fashion, I have an inquiry.")}" target="_blank" rel="noopener">${I.wa} Chat on WhatsApp</a>
        </div>
      </section>`;
    bindSliders(main);
    $$("[data-lb]").forEach(b => b.onclick = () => lightbox($$(".lookbook img").map((im, k) => im.src.includes("unsplash") ? src(H.lookbook[k]) : im.src), +b.dataset.lb));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    loadSwiper().then(Swiper => {
      new Swiper(".hero-swiper", { loop: true, speed: 900, effect: "fade", fadeEffect: { crossFade: true }, autoplay: still ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }, pagination: { el: ".hero-swiper .swiper-pagination", clickable: true }, navigation: { prevEl: ".hero-nav--prev", nextEl: ".hero-nav--next" }, a11y: true });
      new Swiper(".cat-swiper", { slidesPerView: 2.3, spaceBetween: 12, freeMode: true, autoplay: still ? false : { delay: 2500, disableOnInteraction: true }, loop: true, breakpoints: { 750: { slidesPerView: 4.2, spaceBetween: 16 }, 1100: { slidesPerView: 6, spaceBetween: 20 } } });
      new Swiper(".testi-swiper", { slidesPerView: 1, spaceBetween: 20, loop: true, autoplay: still ? false : { delay: 6000 }, pagination: { el: ".testi-swiper .swiper-pagination", clickable: true }, breakpoints: { 750: { slidesPerView: 2 }, 1100: { slidesPerView: 3 } } });
    }).catch(() => document.body.classList.add("no-swiper"));
  };

  /* ---------- Fullscreen image viewer ---------- */
  function lightbox(list, start = 0) {
    let i = start, lb = $("#lightbox");
    if (!lb) { lb = document.createElement("div"); lb.id = "lightbox"; lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image viewer"); document.body.appendChild(lb); }
    lb.innerHTML = `<button class="lightbox__close" type="button" aria-label="Close">${I.close}</button>
      <button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Previous image">${I.left}</button>
      <img class="lightbox__img" alt="">
      <button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Next image">${I.right}</button>
      <div class="lightbox__count"></div>`;
    const im = $(".lightbox__img", lb), ct = $(".lightbox__count", lb);
    const show = n => { i = (n + list.length) % list.length; im.src = list[i]; ct.textContent = `${i + 1} / ${list.length}`; };
    const close = () => { lb.classList.remove("open"); document.removeEventListener("keydown", key); document.body.style.overflow = ""; };
    const key = e => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); };
    $(".lightbox__close", lb).onclick = close; lb.onclick = e => { if (e.target === lb) close(); };
    $(".lightbox__nav--prev", lb).onclick = () => show(i - 1); $(".lightbox__nav--next", lb).onclick = () => show(i + 1);
    let x0 = null; lb.ontouchstart = e => { x0 = e.touches[0].clientX; }; lb.ontouchend = e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; };
    $$(".lightbox__nav", lb).forEach(b => b.hidden = list.length < 2);
    document.addEventListener("keydown", key); document.body.style.overflow = "hidden";
    show(start); lb.classList.add("open"); $(".lightbox__close", lb).focus();
  }

  Pages.shop = () => {
    const main = $("#main"); const PER = 12;
    const sizesAll = [...new Set(P.flatMap(p => p.sizes))];
    const colorsAll = [...new Map(P.flatMap(p => p.colors).map(c => [c.name, c])).values()];
    const fitsAll = [...new Set(P.map(p => p.fit))].sort();
    function state() {
      const u = params(); const list = k => (u.get(k) || "").split(",").filter(Boolean);
      return { q: u.get("q") || "", category: list("category"), collection: u.get("collection") || "", size: list("size"), color: list("color"), fit: list("fit"), avail: u.get("avail") || "",
        min: +(u.get("min") || 0), max: +(u.get("max") || 0), sort: u.get("sort") || "featured", page: Math.max(1, +(u.get("page") || 1)) };
    }
    function setState(patch, resetPage = true) {
      const st = { ...state(), ...patch }; if (resetPage && !("page" in patch)) st.page = 1;
      const u = new URLSearchParams();
      if (st.q) u.set("q", st.q); if (st.collection) u.set("collection", st.collection);
      ["category", "size", "color", "fit"].forEach(k => st[k].length && u.set(k, st[k].join(",")));
      if (st.avail) u.set("avail", st.avail); if (st.min) u.set("min", st.min); if (st.max) u.set("max", st.max);
      if (st.sort !== "featured") u.set("sort", st.sort); if (st.page > 1) u.set("page", st.page);
      history.pushState(null, "", "shop.html" + (u.toString() ? "?" + u : "")); render();
    }
    function filtered(st) {
      let list = st.q ? searchProducts(st.q) : [...P];
      if (st.collection) list = list.filter(p => p.collections.includes(st.collection));
      if (st.category.length) list = list.filter(p => st.category.includes(p.category));
      if (st.size.length) list = list.filter(p => p.colors.some(c => st.size.some(s => p.sizes.includes(s) && stockOf(p, c.name, s) > 0)));
      if (st.color.length) list = list.filter(p => p.colors.some(c => st.color.includes(c.name)));
      if (st.fit.length) list = list.filter(p => st.fit.includes(p.fit));
      if (st.avail === "in") list = list.filter(p => totalStock(p) > 0);
      if (st.avail === "out") list = list.filter(p => totalStock(p) === 0);
      if (st.min) list = list.filter(p => p.price >= st.min * 100);
      if (st.max) list = list.filter(p => p.price <= st.max * 100);
      const sorts = { featured: (a, b) => (b.demo ? 0 : 1) - (a.demo ? 0 : 1) || b.added.localeCompare(a.added), newest: (a, b) => b.added.localeCompare(a.added), "price-asc": (a, b) => a.price - b.price, "price-desc": (a, b) => b.price - a.price, "name-asc": (a, b) => a.name.localeCompare(b.name) };
      return list.sort(sorts[st.sort] || sorts.featured);
    }
    const checks = (name, items, sel, label = x => x, val = x => x) => items.map(i => `<label><input type="checkbox" name="${name}" value="${esc(val(i))}" ${sel.includes(val(i)) ? "checked" : ""}> ${label(i)}</label>`).join("");
    function filterGroups(st, idp) {
      return [
        ["Availability", `<label><input type="radio" name="avail${idp}" value="" ${!st.avail ? "checked" : ""}> All</label><label><input type="radio" name="avail${idp}" value="in" ${st.avail === "in" ? "checked" : ""}> In stock</label><label><input type="radio" name="avail${idp}" value="out" ${st.avail === "out" ? "checked" : ""}> Out of stock</label>`],
        ["Price", `<div class="price-range"><div class="field"><label for="min${idp}">From ₹</label><input class="input" id="min${idp}" type="number" name="min" min="0" placeholder="500" value="${st.min || ""}"></div><div class="field"><label for="max${idp}">To ₹</label><input class="input" id="max${idp}" type="number" name="max" min="0" placeholder="2000" value="${st.max || ""}"></div></div><button class="btn btn--sm" type="button" data-apply-price>Apply</button>`],
        ["Category", checks("category", YF.categories, st.category, c => esc(c.name), c => c.slug)],
        ["Size", checks("size", sizesAll, st.size)],
        ["Colour", checks("color", colorsAll, st.color, c => `<i style="display:inline-block;width:1.4rem;height:1.4rem;border-radius:50%;background:${c.hex};border:1px solid #ccc"></i> ${esc(c.name)}`, c => c.name)],
        ["Fit", checks("fit", fitsAll, st.fit, esc)]
      ];
    }
    let openFacet = -1;
    function render() {
      const st = state(), list = filtered(st), pages = Math.max(1, Math.ceil(list.length / PER)), pg = Math.min(st.page, pages);
      const shown = list.slice((pg - 1) * PER, pg * PER);
      const title = st.q ? `Search: “${esc(st.q)}”` : st.collection ? esc((YF.collections.find(c => c.slug === st.collection) || {}).name || "Collection") : st.category.length === 1 ? esc(catName(st.category[0])) : "All Products";
      document.title = title.replace(/<[^>]+>|&\w+;/g, "") + " | Yashvi Fashion";
      const chips = [];
      st.category.forEach(v => chips.push(["category", v, catName(v)])); st.size.forEach(v => chips.push(["size", v, "Size " + v])); st.color.forEach(v => chips.push(["color", v, v])); st.fit.forEach(v => chips.push(["fit", v, v]));
      if (st.avail) chips.push(["avail", "", st.avail === "in" ? "In stock" : "Out of stock"]); if (st.min || st.max) chips.push(["price", "", `₹${st.min || 0} to ₹${st.max || "any"}`]); if (st.q) chips.push(["q", "", "Search: " + st.q]);
      const groups = filterGroups(st, "d");
      const counts = [st.avail ? 1 : 0, st.min || st.max ? 1 : 0, st.category.length, st.size.length, st.color.length, st.fit.length];
      main.innerHTML = `<div class="page-width">
        <div class="collection-hero"><h1>${title}</h1>${st.collection === "sale" ? '<p class="muted">Sale prices shown are against the item\'s own earlier selling price.</p>' : ""}</div>
        <div class="facets" id="facets">
          <div class="facets__left"><span class="muted">Filter:</span>
            <button class="pill filter-open" type="button" data-open="filters">Filter and sort</button>
            ${groups.map((g, i) => `<div class="facet${i === openFacet ? " open" : ""}" data-facet><button type="button" aria-expanded="${i === openFacet}" aria-controls="fp${i}">${g[0]}${counts[i] ? ` (${counts[i]})` : ""} ${I.chev}</button><div class="facet__panel" id="fp${i}">${g[1]}</div></div>`).join("")}
          </div>
          <div class="facets__right"><label class="hide-sm-label">Sort by: <select id="sort" aria-label="Sort by">
            ${[["featured", "Featured"], ["newest", "Newest"], ["price-asc", "Price, low to high"], ["price-desc", "Price, high to low"], ["name-asc", "Alphabetically, A to Z"]].map(o => `<option value="${o[0]}" ${st.sort === o[0] ? "selected" : ""}>${o[1]}</option>`).join("")}
          </select></label><span class="muted" aria-live="polite">${list.length} product${list.length === 1 ? "" : "s"}</span></div>
        </div>
        ${chips.length ? `<div class="active-filters">${chips.map(c => `<button class="pill" type="button" data-chip="${c[0]}" data-v="${esc(c[1])}" aria-label="Remove filter ${esc(c[2])}">${esc(c[2])} ${I.close.replace('<svg', '<svg width="12" height="12"')}</button>`).join("")}<button class="link small" type="button" data-chip="all">Remove all</button></div>` : ""}
        ${shown.length ? `<ul class="grid" id="product-grid">${shown.map(cardHTML).join("")}</ul>` : `<div class="empty"><h2>No products found</h2><p>Try removing a filter or searching for something else.</p><button class="btn" type="button" data-chip="all">Clear filters</button></div>`}
        ${pages > 1 ? `<nav aria-label="Pagination"><ul class="pagination">${pg > 1 ? `<li><a href="#" data-pg="${pg - 1}" aria-label="Previous page">${I.left}</a></li>` : ""}${Array.from({ length: pages }, (_, i) => `<li>${i + 1 === pg ? `<span aria-current="page">${i + 1}</span>` : `<a href="#" data-pg="${i + 1}" aria-label="Page ${i + 1}">${i + 1}</a>`}</li>`).join("")}${pg < pages ? `<li><a href="#" data-pg="${pg + 1}" aria-label="Next page">${I.right}</a></li>` : ""}</ul></nav>` : ""}
      </div>
      <aside class="drawer drawer--right" id="filters" aria-label="Filter and sort" aria-hidden="true">
        <div class="drawer__head"><h2>Filter and sort</h2><button class="icon-btn" data-close aria-label="Close filters">${I.close}</button></div>
        <form class="drawer__body accordion" id="mobile-filters">
          <div class="field"><label for="msort">Sort by</label><select class="select" id="msort" name="sort">${[["featured", "Featured"], ["newest", "Newest"], ["price-asc", "Price, low to high"], ["price-desc", "Price, high to low"]].map(o => `<option value="${o[0]}" ${st.sort === o[0] ? "selected" : ""}>${o[1]}</option>`).join("")}</select></div>
          ${filterGroups(st, "m").map(g => `<details><summary>${g[0]}</summary><div class="acc-body facet__panel" style="display:block;position:static;border:0;box-shadow:none;padding:0">${g[1].replace(/<button[^>]*data-apply-price[^>]*>Apply<\/button>/, "")}</div></details>`).join("")}
        </form>
        <div class="drawer__foot row" style="flex-direction:row"><button class="btn btn--outline" type="button" data-chip="all" style="flex:1">Clear</button><button class="btn" type="button" id="apply-mobile" style="flex:1">Apply</button></div>
      </aside>`;
      reveal();
      // events
      $$("[data-facet]>button", main).forEach(b => b.onclick = e => { e.stopPropagation(); const f = b.parentElement, o = !f.classList.contains("open"); $$("[data-facet]").forEach(x => { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", "false"); }); f.classList.toggle("open", o); b.setAttribute("aria-expanded", o); openFacet = o ? $$("[data-facet]", main).indexOf(f) : -1; });
      $("#facets").addEventListener("change", e => {
        const t = e.target; if (t.id === "sort") return setState({ sort: t.value }, false);
        if (t.name === "availd") return setState({ avail: t.value });
        if (["category", "size", "color", "fit"].includes(t.name)) { const cur = st[t.name]; setState({ [t.name]: t.checked ? [...cur, t.value] : cur.filter(x => x !== t.value) }); }
      });
      const price = (a, b) => { a = Math.max(0, +a || 0); b = Math.max(0, +b || 0); return a && b && a > b ? { min: b, max: a } : { min: a, max: b }; };
      $("[data-apply-price]", main).onclick = () => setState(price($("#mind").value, $("#maxd").value));
      ["#mind", "#maxd"].forEach(id => $(id).addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); setState(price($("#mind").value, $("#maxd").value)); } }));
      $("#apply-mobile").onclick = () => {
        const f = $("#mobile-filters"), g = n => $$(`input[name=${n}]:checked`, f).map(i => i.value);
        closePanels(); setState({ sort: f.sort.value, avail: f.querySelector("input[name=availm]:checked")?.value || "", category: g("category"), size: g("size"), color: g("color"), fit: g("fit"), ...price($("#minm").value, $("#maxm").value) });
      };
      $("#mobile-filters").onsubmit = e => { e.preventDefault(); $("#apply-mobile").click(); };
      main.onclick = e => {
        const c = e.target.closest("[data-chip]"); if (c) { const k = c.dataset.chip, v = c.dataset.v; if (k === "all") { closePanels(); return setState({ category: [], size: [], color: [], fit: [], avail: "", min: 0, max: 0, q: "" }); } if (k === "price") return setState({ min: 0, max: 0 }); if (k === "avail" || k === "q") return setState({ [k]: "" }); return setState({ [k]: st[k].filter(x => x !== v) }); }
        const pgl = e.target.closest("[data-pg]"); if (pgl) { e.preventDefault(); setState({ page: +pgl.dataset.pg }); scrollTo({ top: 0 }); }
      };
    }
    document.addEventListener("click", e => { if (!e.target.closest("[data-facet]")) { openFacet = -1; $$("[data-facet].open").forEach(x => x.classList.remove("open")); } });
    addEventListener("popstate", render);
    render();
  };

  Pages.product = async () => {
    const main = $("#main"), p = bySlug(params().get("slug"));
    if (!p) { notFound(main, "We couldn't find that product."); return; }
    document.title = `${p.name} | Yashvi Fashion`;
    $('meta[name="description"]')?.setAttribute("content", `${p.name}. ${p.description}`.slice(0, 155));
    const sale = p.mrp && p.mrp > p.price, out = totalStock(p) === 0, n0 = Math.max(p.images.length, 1);
    const own = await Promise.all(Array.from({ length: n0 }, (_, k) => probe(ownP(p, k + 1))));
    let total = n0; while (total < 12 && await probe(ownP(p, total + 1))) { own[total] = true; total++; }
    const imgs = Array.from({ length: total }, (_, k) => own[k] ? ownP(p, k + 1) : p.images[k] ? img(p, k) : placeholder(p));
    const thumbs = Array.from({ length: total }, (_, k) => own[k] ? ownP(p, k + 1) : p.images[k] ? img(p, k, true) : imgs[k]);
    const sampleOnly = !own.some(Boolean) && p.demo;
    const sg = YF.sizeGuide, alphaSizes = p.sizes.every(s => sg.sizes.includes(s));
    const table = (obj) => `<table class="size-table"><thead><tr><th scope="col">Size</th>${Object.keys(obj).map(k => `<th scope="col">${k}</th>`).join("")}</tr></thead><tbody>${sg.sizes.map((s, i) => `<tr><th scope="row">${s}</th>${Object.values(obj).map(v => `<td>${v[i]}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    const related = P.filter(x => x.id !== p.id && (x.category === p.category || x.collections.some(c => p.collections.includes(c)))).slice(0, 8);
    main.innerHTML = `<div class="page-width">
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html?category=${p.category}">${esc(catName(p.category))}</a> / <span aria-current="page">${esc(p.name)}</span></nav>
      <div class="product">
        <div class="gallery ${imgs.length < 2 ? "single" : ""}">
          <div class="gallery__thumbs">${thumbs.map((s, i) => `<button type="button" data-thumb="${i}" aria-current="${i === 0}" aria-label="Show image ${i + 1}"><img src="${s}" alt="" loading="lazy"></button>`).join("")}</div>
          <div class="gallery__main">
            <div class="gallery__track" id="gtrack" tabindex="0" aria-label="Product photos, swipe or use arrows">${imgs.map((s, i) => `<figure class="gallery__slide"><img src="${s}" alt="${esc(altOf(p))}, photo ${i + 1}" width="900" height="1200" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join("")}</div>
            ${imgs.length > 1 ? `<button class="gallery__nav gallery__nav--prev" type="button" aria-label="Previous photo">${I.left}</button><button class="gallery__nav gallery__nav--next" type="button" aria-label="Next photo">${I.right}</button><span class="gallery__count" id="gcount">1 / ${imgs.length}</span>` : ""}
            <button class="gallery__expand" type="button" id="gexpand" aria-label="View full screen">${I.expand}</button>
            ${sampleOnly ? '<span class="badge badge--demo">Sample photos</span>' : ""}
          </div>
        </div>
        <div class="product__info">
          <div class="product__vendor">Yashvi Fashion</div>
          <h1 class="product__title">${esc(p.name)}</h1>
          <div class="product__price">${sale ? `<s class="muted" style="font-size:1.5rem"><span class="visually-hidden">Regular price</span>${money(p.mrp)}</s>` : ""}<span>${sale ? '<span class="visually-hidden">Sale price</span>' : ""}${money(p.price)}</span>${sale ? '<span class="badge">Sale</span>' : ""}${out ? '<span class="badge badge--dark">Sold out</span>' : ""}</div>
          <p class="tax-note">Taxes included. <a href="policy.html?p=shipping">Shipping</a> calculated at checkout.</p>
          <form data-variant-form="${p.slug}" id="pform">
            ${variantFields(p, "p")}
            <p><button class="link small" type="button" data-sizeguide>${I.ruler.replace("<svg", '<svg width="16" height="16" style="vertical-align:middle"')} Size guide</button></p>
            <div class="product__actions">
              <button class="btn btn--outline btn--block" type="submit">Add to cart</button>
              <button class="btn btn--block" type="submit" data-buy>Buy it now</button>
            </div>
          </form>
          <a class="btn btn--wa btn--block" href="${waProduct(p)}" target="_blank" rel="noopener">${I.wa} Inquire on WhatsApp</a>
          <p class="small muted" style="margin:.8rem 0 1.6rem">Ask for more photos, a video or size help. We reply quickly on ${esc(S.phone)}.</p>
          <button class="link small" type="button" data-wish="${p.id}" aria-pressed="${Wish.has(p.id)}">${I.heart.replace("<svg", '<svg width="16" height="16" style="vertical-align:middle"')} <span>Add to wishlist</span></button>
          <p style="margin-top:2.4rem">${esc(p.description)}</p>
          <div class="accordion">
            <details open><summary>Fabric and fit</summary><div class="acc-body"><p><b>Fabric:</b> ${esc(p.fabric)}<br><b>Fit:</b> ${esc(p.fit)}<br><b>SKU:</b> <span id="sku">Select a size</span></p>${p.model ? `<p>${esc(p.model)}</p>` : ""}</div></details>
            <details><summary>Care instructions</summary><div class="acc-body">${esc(p.care)}</div></details>
            <details><summary>Shipping</summary><div class="acc-body">Free shipping on prepaid orders above ${money(S.freeShippingAbove)}. Otherwise ${money(S.shippingFee)}. Delivery timelines are shown at checkout after you enter your PIN code.</div></details>
            <details><summary>Returns</summary><div class="acc-body">Eligible items can be returned within ${S.returnWindowDays} days of delivery. Items must be unused with tags. <a href="policy.html?p=returns">Read the full policy</a>.</div></details>
          </div>
          <div class="share"><span>Share:</span><button class="link" type="button" data-share>Copy link</button></div>
        </div>
      </div>
      ${imgs.length > 1 ? `<section class="section"><div class="section-head"><h2>All photos (${imgs.length})</h2><span class="small muted">Tap a photo to view full screen</span></div><div class="photo-grid">${imgs.map((s, i) => `<button type="button" data-full="${i}" aria-label="View photo ${i + 1} full screen"><img src="${thumbs[i]}" alt="" loading="lazy"></button>`).join("")}</div></section>` : ""}
      ${related.length ? `<section class="section"><div class="section-head"><h2>You may also like</h2></div>${sliderHTML(related)}</section>` : ""}
    </div>
    <div class="modal" id="sizeguide" role="dialog" aria-modal="true" aria-labelledby="sg-title" aria-hidden="true"><div class="overlay open" data-close></div><div class="modal__box">
      <button class="icon-btn modal__close" data-close aria-label="Close">${I.close}</button>
      <h2 id="sg-title">Size guide</h2>
      ${alphaSizes ? `<h3>Body measurements (inches)</h3><p class="small muted">Measure your body. Choose the size closest to your bust and hip.</p>${table(sg.body)}<h3>Garment measurements (inches)</h3><p class="small muted">Measurements of the garment laid flat. Tops allow 2 inches of ease.</p>${table(sg.garment)}`
        : `<p>This product uses waist sizes. Size number is your waist in inches, for example 28 fits a 28 inch waist.</p>`}
      <p class="small muted">Demo chart. Replace with the merchant's final size chart before launch.</p>
    </div></div>`;
    // Variant form
    const form = $("#pform");
    bindVariantForm(form, p, (color, size) => { $("#sku").textContent = size ? skuOf(p, color, size) : "Select a size"; });
    $("[data-buy]").addEventListener("click", () => { form.dataset.buyNow = "1"; });
    // Gallery
    const tr = $("#gtrack"); let gi = 0;
    const go = n => { gi = Math.max(0, Math.min(imgs.length - 1, n)); tr.scrollTo({ left: gi * tr.clientWidth, behavior: "smooth" }); };
    const mark = () => { gi = Math.round(tr.scrollLeft / tr.clientWidth); $$("[data-thumb]").forEach((x, k) => x.setAttribute("aria-current", k === gi)); $("#gcount") && ($("#gcount").textContent = `${gi + 1} / ${imgs.length}`); const t = $(`[data-thumb="${gi}"]`); t && t.scrollIntoView({ block: "nearest", inline: "nearest" }); };
    tr.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
    tr.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(gi + 1); if (e.key === "ArrowLeft") go(gi - 1); if (e.key === "Enter") lightbox(imgs, gi); });
    tr.addEventListener("click", () => lightbox(imgs, gi));
    $$("[data-thumb]").forEach(b => b.onclick = () => go(+b.dataset.thumb));
    $(".gallery__nav--prev") && ($(".gallery__nav--prev").onclick = () => go(gi - 1 < 0 ? imgs.length - 1 : gi - 1));
    $(".gallery__nav--next") && ($(".gallery__nav--next").onclick = () => go(gi + 1 >= imgs.length ? 0 : gi + 1));
    $("#gexpand").onclick = () => lightbox(imgs, gi);
    $$("[data-full]").forEach(b => b.onclick = () => lightbox(imgs, +b.dataset.full));
    $("[data-sizeguide]").onclick = () => openPanel($("#sizeguide"));
    $("[data-share]").onclick = () => { navigator.clipboard?.writeText(location.href).then(() => toast("Link copied"), () => toast(location.href)); };
    bindSliders(main);
    // Structured data (truthful: no ratings)
    const ld = document.createElement("script"); ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.id, description: p.description, brand: { "@type": "Brand", name: "Yashvi Fashion" }, image: imgs.filter(s => !s.startsWith("data:")).map(s => new URL(s, location.href).href), offers: { "@type": "Offer", priceCurrency: "INR", price: (p.price / 100).toFixed(2), availability: out ? "https://schema.org/OutOfStock" : "https://schema.org/InStock", url: location.href } });
    document.head.appendChild(ld);
  };

  function renderCartPage() {
    const main = $("#main"), t = Cart.totals();
    if (!t.lines.length) { main.innerHTML = `<div class="page-width empty"><h1>Your cart is empty</h1><p>Have an account? <a class="link" href="account.html">Log in</a> to check out faster.</p><a class="btn" href="shop.html">Continue shopping</a></div>`; return; }
    main.innerHTML = `<div class="page-width">
      <div class="section-head" style="margin:4rem 0 2rem"><h1 style="margin:0">Your cart</h1><a class="link" href="shop.html">Continue shopping</a></div>
      <div class="cart-page">
        <div>${t.lines.map(l => lineHTML(l, false)).join("")}</div>
        <aside class="summary" aria-label="Order summary">${summaryHTML(t, true)}<a class="btn btn--block" href="checkout.html" style="margin-top:1.6rem">Check out</a>
        <p class="small muted center" style="margin-top:1.2rem">Prices and stock are confirmed again at checkout.</p></aside>
      </div></div>`;
    bindCoupon();
  }
  function summaryHTML(t, withCoupon) {
    return `${freeShipHTML(t)}
      ${withCoupon ? `<form class="coupon" id="coupon-form" novalidate><label class="visually-hidden" for="coupon">Discount code</label><input class="input" id="coupon" placeholder="Discount code" value="${esc(t.coupon || "")}" autocomplete="off"><button class="btn btn--sm" type="submit">Apply</button></form>
      ${t.couponError ? `<p class="field__error" role="alert">${esc(t.couponError)}</p>` : ""}${t.coupon ? `<p class="small">Code <b>${t.coupon}</b> applied. <button class="link small" type="button" id="rm-coupon">Remove</button></p>` : `<p class="small muted">Try WELCOME10 or YASHVI100 (demo codes)</p>`}` : ""}
      <div class="summary-row"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
      ${t.discount ? `<div class="summary-row"><span>Discount (${t.coupon})</span><span>−${money(t.discount)}</span></div>` : ""}
      <div class="summary-row"><span>Shipping</span><span>${t.shipping ? money(t.shipping) : "Free"}</span></div>
      <div class="summary-row total"><span>Total</span><span><span class="small muted">INR</span> ${money(t.total)}</span></div>
      <p class="small muted">Inclusive of all taxes.</p>`;
  }
  function bindCoupon() {
    const f = $("#coupon-form"); if (!f) return;
    f.onsubmit = e => { e.preventDefault(); const code = f.coupon.value.trim().toUpperCase(); store.set("coupon", code || null); const t = Cart.totals(); if (t.coupon) toast("Discount applied"); refreshCartViews(); };
    const rm = $("#rm-coupon"); if (rm) rm.onclick = () => { store.set("coupon", null); refreshCartViews(); };
  }
  Pages.cart = renderCartPage;

  /* ---------- Checkout ---------- */
  function renderCheckoutSummary() {
    const side = $("#checkout-summary"); if (!side) return; const t = Cart.totals();
    side.innerHTML = t.lines.map(l => `<div class="mini-line"><span class="thumb"><img ${pimg(l.p, 0, true)} alt=""><b>${l.qty}</b></span><span class="grow">${esc(l.p.name)}<br><span class="small muted">${esc(l.color)} / ${esc(l.size)}</span></span><span class="price">${money(l.p.price * l.qty)}</span></div>`).join("") + `<div style="margin-top:1.6rem">${summaryHTML(t, true)}</div>`;
    bindCoupon();
  }
  Pages.checkout = () => {
    const main = $("#main"), t = Cart.totals(), u = Auth.user();
    if (!t.lines.length) { main.innerHTML = `<div class="page-width empty"><h1>Your cart is empty</h1><a class="btn" href="shop.html">Continue shopping</a></div>`; return; }
    const addr = u?.addresses?.[0] || {};
    const f = (id, label, opts = {}) => `<div class="field"><label for="${id}">${label}${opts.optional ? " (optional)" : ""}</label><input class="input" id="${id}" name="${id}" type="${opts.type || "text"}" ${opts.optional ? "" : "required"} autocomplete="${opts.ac || "on"}" value="${esc(opts.value || "")}" ${opts.extra || ""}><div class="field__error" hidden></div></div>`;
    main.innerHTML = `<div class="page-width"><div class="checkout">
      <form class="checkout__main" id="checkout-form" novalidate>
        <p class="notice">Demo checkout. No payment is taken and nothing will be shipped. Live payments need the server backend described in the PRD.</p>
        <h2>Contact</h2>
        ${u ? `<p class="small">Signed in as ${esc(u.email)}</p>` : `<p class="small">Have an account? <a class="link" href="account.html?next=checkout">Log in</a> or check out as a guest.</p>`}
        ${f("email", "Email", { type: "email", ac: "email", value: u?.email })}
        ${f("phone", "Mobile number", { type: "tel", ac: "tel", value: u?.phone || addr.phone, extra: 'inputmode="numeric" maxlength="10" pattern="[6-9][0-9]{9}"' })}
        <label class="checkbox"><input type="checkbox" name="news"> Email me with news and offers</label>
        <h2>Delivery</h2>
        <div class="field"><label for="country">Country</label><select class="select" id="country" name="country"><option>India</option></select></div>
        <div class="row">${f("first", "First name", { ac: "given-name", value: addr.first || u?.name?.split(" ")[0] })}${f("last", "Last name", { ac: "family-name", value: addr.last })}</div>
        ${f("address1", "Address", { ac: "address-line1", value: addr.address1 })}
        ${f("address2", "Apartment, landmark", { ac: "address-line2", optional: true, value: addr.address2 })}
        <div class="row">${f("city", "City", { ac: "address-level2", value: addr.city })}${f("state", "State", { ac: "address-level1", value: addr.state })}${f("pin", "PIN code", { ac: "postal-code", value: addr.pin, extra: 'inputmode="numeric" maxlength="6"' })}</div>
        <label class="checkbox"><input type="checkbox" name="billingSame" checked> Billing address same as delivery</label>
        <div id="billing" hidden>${f("bname", "Billing name", { optional: true })}${f("baddress", "Billing address", { optional: true })}</div>
        <h2>Shipping method</h2>
        <label class="radio-card"><input type="radio" name="ship" value="standard" checked><span style="flex:1">Standard delivery<br><span class="small muted">Estimated after PIN code check</span></span><span id="ship-price">${t.shipping ? money(t.shipping) : "Free"}</span></label>
        <h2>Payment</h2>
        <p class="small muted">All transactions are secure. You will complete payment on the provider's hosted page.</p>
        <label class="radio-card"><input type="radio" name="pay" value="online" checked><span>UPI, cards, net banking, wallets<br><span class="small muted">Razorpay (demo mode)</span></span></label>
        <label class="radio-card disabled"><input type="radio" name="pay" value="cod" disabled><span>Cash on delivery<br><span class="small muted">Not available yet</span></span></label>
        <div id="form-error" class="notice notice--error" role="alert" hidden></div>
        <button class="btn btn--block" type="submit" style="margin-top:2.4rem;min-height:5.6rem" id="pay-btn">Pay now</button>
        <p class="small muted center" style="margin-top:1rem"><a href="policy.html?p=returns">Returns</a> · <a href="policy.html?p=shipping">Shipping</a> · <a href="policy.html?p=privacy">Privacy</a> · <a href="policy.html?p=terms">Terms</a></p>
      </form>
      <aside class="checkout__side" aria-label="Order summary"><div id="checkout-summary"></div></aside>
    </div></div>
    <div class="modal" id="gateway" role="dialog" aria-modal="true" aria-labelledby="gw-title" aria-hidden="true"><div class="overlay open"></div><div class="modal__box" style="max-width:44rem;text-align:center">
      <h2 id="gw-title">Mock payment gateway</h2><p class="small muted">Local demo only. Choose an outcome to preview each order state.</p>
      <p class="h2" id="gw-amount"></p>
      <div style="display:grid;gap:1rem;margin-top:2rem"><button class="btn" data-pay="success">Simulate success</button><button class="btn btn--outline" data-pay="pending">Simulate delayed confirmation</button><button class="btn btn--outline" data-pay="failed">Simulate failure</button><button class="link" data-pay="cancel">Cancel</button></div>
    </div></div>`;
    renderCheckoutSummary();
    const form = $("#checkout-form");
    form.billingSame.onchange = () => { $("#billing").hidden = form.billingSame.checked; };
    const rules = {
      email: v => /^\S+@\S+\.\S+$/.test(v) || "Enter a valid email",
      phone: v => /^[6-9]\d{9}$/.test(v) || "Enter a 10 digit mobile number",
      first: v => v.trim().length > 0 || "Enter your first name", last: v => v.trim().length > 0 || "Enter your last name",
      address1: v => v.trim().length > 4 || "Enter your address", city: v => v.trim().length > 1 || "Enter a city", state: v => v.trim().length > 1 || "Enter a state",
      pin: v => YF.serviceablePins.test(v) || "Enter a valid 6 digit PIN code"
    };
    const check = el => { const r = rules[el.name]; if (!r) return true; const res = r(el.value); const err = el.parentElement.querySelector(".field__error"); if (res === true) { el.removeAttribute("aria-invalid"); err.hidden = true; return true; } el.setAttribute("aria-invalid", "true"); err.textContent = res; err.hidden = false; el.setAttribute("aria-describedby", el.id + "-err"); err.id = el.id + "-err"; return false; };
    form.addEventListener("blur", e => { if (e.target.name in rules) check(e.target); }, true);
    let draft;
    form.onsubmit = e => {
      e.preventDefault();
      const bad = Object.keys(rules).map(k => form[k]).filter(el => !check(el));
      if (bad.length) { $("#form-error").hidden = false; $("#form-error").textContent = "Please fix the highlighted fields."; bad[0].focus(); return; }
      $("#form-error").hidden = true;
      // Re-check stock before payment
      const t = Cart.totals(); const problem = t.lines.find(l => l.qty > stockOf(l.p, l.color, l.size));
      if (problem) { $("#form-error").hidden = false; $("#form-error").textContent = `${problem.p.name} (${problem.size}) has limited stock. Please update your cart.`; return; }
      const btn = $("#pay-btn"); btn.disabled = true; btn.textContent = "Processing...";
      draft = { id: "YF" + Date.now().toString().slice(-8), created: new Date().toISOString(), email: form.email.value.trim().toLowerCase(), phone: form.phone.value,
        address: { first: form.first.value, last: form.last.value, address1: form.address1.value, address2: form.address2.value, city: form.city.value, state: form.state.value, pin: form.pin.value, phone: form.phone.value },
        lines: t.lines.map(l => ({ sku: l.sku, id: l.id, name: l.p.name, color: l.color, size: l.size, qty: l.qty, price: l.p.price, image: img(l.p, 0, true) })),
        subtotal: t.subtotal, discount: t.discount, coupon: t.coupon, shipping: t.shipping, total: t.total,
        payment: "pending", fulfillment: "unfulfilled", cancellation: "none", returns: [], attempts: [] };
      $("#gw-amount").textContent = money(draft.total);
      setTimeout(() => { openPanel($("#gateway")); btn.disabled = false; btn.textContent = "Pay now"; }, 400);
    };
    $("#gateway").addEventListener("click", e => {
      const b = e.target.closest("[data-pay]"); if (!b || !draft) return; const r = b.dataset.pay;
      closePanels(); if (r === "cancel") { toast("Payment cancelled. Your cart is saved."); return; }
      draft.attempts.push({ at: new Date().toISOString(), result: r });
      draft.payment = r === "success" ? "paid" : r === "pending" ? "pending" : "failed";
      const orders = store.get("orders", []); orders.unshift(draft); store.set("orders", orders);
      if (u && !u.addresses?.length) { u.addresses = [draft.address]; Auth.login(u); }
      if (r === "success") Cart.clear();
      location.href = `order-status.html?id=${draft.id}&status=${r}`;
    });
  };

  const findOrder = id => store.get("orders", []).find(o => o.id === id);
  const saveOrder = o => { const all = store.get("orders", []); const i = all.findIndex(x => x.id === o.id); if (i > -1) all[i] = o; store.set("orders", all); };

  Pages.status = () => {
    const main = $("#main"), u = params(), o = findOrder(u.get("id")); const st = u.get("status");
    if (!o) { notFound(main, "We couldn't find that order in this browser."); return; }
    const views = {
      success: [I.check, "Thank you for your order", `Order <b>${o.id}</b> is confirmed. A confirmation would be emailed to ${esc(o.email)} in the live store.`],
      pending: [I.clock, "Payment confirmation pending", `We are waiting for the payment provider to confirm order <b>${o.id}</b>. Do not pay again. Your cart has been kept.`],
      failed: [I.close, "Payment failed", `No money was taken for order <b>${o.id}</b>. Your cart is saved, so you can try again.`]
    };
    const v = views[st] || views.pending;
    main.innerHTML = `<div class="page-width narrow center" style="margin:0 auto;padding:6rem 1.5rem">
      <div class="result-icon">${v[0]}</div><h1>${v[1]}</h1><p>${v[2]}</p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;margin-top:3rem">
        ${st === "failed" ? `<button class="btn" id="retry">Retry payment</button>` : ""}
        ${st === "pending" ? `<button class="btn" id="recheck">Check status again</button>` : ""}
        <a class="btn ${st === "failed" || st === "pending" ? "btn--outline" : ""}" href="order.html?id=${o.id}&email=${encodeURIComponent(o.email)}">View order</a>
        <a class="btn btn--outline" href="shop.html">Continue shopping</a>
      </div>
      <p class="small muted" style="margin-top:3rem">Demo: in the live store, only a verified payment provider webhook marks an order paid. A browser redirect never does.</p>
    </div>`;
    $("#retry") && ($("#retry").onclick = () => { o.attempts.push({ at: new Date().toISOString(), result: "success" }); o.payment = "paid"; saveOrder(o); Cart.clear(); location.href = `order-status.html?id=${o.id}&status=success`; });
    $("#recheck") && ($("#recheck").onclick = () => { o.payment = "paid"; saveOrder(o); Cart.clear(); location.href = `order-status.html?id=${o.id}&status=success`; });
  };

  Pages.order = () => {
    const main = $("#main"), u = params(), user = Auth.user();
    const o = findOrder(u.get("id"));
    const allowed = o && ((user && user.email === o.email) || (u.get("email") || "").toLowerCase() === o.email);
    if (!o || !allowed) {
      main.innerHTML = `<div class="auth page-width"><h1>Track your order</h1><p class="muted">Enter your order number and the email used at checkout.</p>
        ${u.get("id") ? `<div class="notice notice--error" role="alert">No matching order found. Check the order number and email.</div>` : ""}
        <form id="lookup" novalidate><div class="field"><label for="oid">Order number</label><input class="input" id="oid" required value="${esc(u.get("id") || "")}"></div>
        <div class="field"><label for="oem">Email</label><input class="input" id="oem" type="email" required autocomplete="email"></div><button class="btn btn--block">Find order</button></form>
        <p class="small muted" style="margin-top:2rem">In the live store, guest access uses a secure verification link sent by email.</p></div>`;
      $("#lookup").onsubmit = e => { e.preventDefault(); location.href = `order.html?id=${encodeURIComponent($("#oid").value.trim())}&email=${encodeURIComponent($("#oem").value.trim().toLowerCase())}`; };
      return;
    }
    const stepsF = ["unfulfilled", "processing", "shipped", "delivered"];
    const fi = stepsF.indexOf(o.fulfillment);
    const cls = s => s === "paid" || s === "delivered" ? "status--ok" : s === "failed" || s === "refunded" ? "status--bad" : "";
    const ret = o.returns[0];
    main.innerHTML = `<div class="page-width" style="padding:4rem var(--gutter) 6rem">
      <p><a class="link small" href="account.html">← Account</a></p>
      <h1>Order ${o.id}</h1><p class="muted">Placed ${new Date(o.created).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })} IST</p>
      <p>Payment: <span class="status ${cls(o.payment)}">${o.payment}</span> &nbsp; Fulfillment: <span class="status ${cls(o.fulfillment)}">${o.fulfillment}</span> ${o.cancellation !== "none" ? `&nbsp; Cancellation: <span class="status">${o.cancellation}</span>` : ""}</p>
      <div class="cart-page">
        <div>
          <h2 class="h3" style="font-size:2rem">Tracking</h2>
          <ol class="timeline">
            <li class="done">Order placed</li>
            <li class="${o.payment === "paid" ? "done" : ""}">Payment ${o.payment === "paid" ? "confirmed" : o.payment}</li>
            <li class="${fi >= 1 ? "done" : ""}">Packed</li>
            <li class="${fi >= 2 ? "done" : ""}">Shipped ${o.tracking ? `<br><span class="small">Courier: ${esc(o.tracking.courier)}, AWB ${esc(o.tracking.awb)}</span>` : ""}</li>
            <li class="${fi >= 3 ? "done" : ""}">Delivered</li>
          </ol>
          <h2 style="font-size:2rem">Items</h2>
          ${o.lines.map(l => `<div class="mini-line"><span class="thumb"><img src="${l.image}" alt=""><b>${l.qty}</b></span><span class="grow">${esc(l.name)}<br><span class="small muted">${esc(l.color)} / ${esc(l.size)} · SKU ${esc(l.sku)}</span></span><span class="price">${money(l.price * l.qty)}</span></div>`).join("")}
          <div style="margin-top:3rem;display:flex;gap:1rem;flex-wrap:wrap">
            ${o.fulfillment === "unfulfilled" && o.cancellation === "none" ? `<button class="btn btn--outline" id="cancel">Request cancellation</button>` : ""}
            ${o.payment === "paid" && o.fulfillment !== "delivered" ? `<button class="btn btn--outline" id="sim">Demo: advance shipping status</button>` : ""}
          </div>
          ${o.fulfillment === "delivered" ? (ret ? `<div class="notice" style="margin-top:3rem">Return requested for ${ret.items.length} item(s). Status: <b>${ret.status}</b>. Reason: ${esc(ret.reason)}</div>` : `
            <h2 style="font-size:2rem;margin-top:4rem">Request a return</h2>
            <form id="return-form" novalidate>
              ${o.lines.map((l, i) => `<label class="checkbox"><input type="checkbox" name="ri" value="${i}"> ${esc(l.name)} (${esc(l.size)}) × <input class="input" style="width:7rem;min-height:3.6rem;display:inline-block" type="number" min="1" max="${l.qty}" value="${l.qty}" name="rq${i}" aria-label="Return quantity for ${esc(l.name)}"></label>`).join("")}
              <div class="field"><label for="reason">Reason</label><select class="select" id="reason" name="reason" required><option value="">Select a reason</option><option>Size too small</option><option>Size too large</option><option>Different from photos</option><option>Damaged or defective</option><option>Changed my mind</option></select></div>
              <div class="field"><label for="rnote">Details (optional)</label><textarea class="input" id="rnote" name="note" rows="3"></textarea></div>
              <div class="field__error" id="return-err" hidden></div>
              <button class="btn">Submit return request</button>
            </form>`) : ""}
        </div>
        <aside class="summary">
          <h2 style="font-size:2rem">Summary</h2>
          <div class="summary-row"><span>Subtotal</span><span>${money(o.subtotal)}</span></div>
          ${o.discount ? `<div class="summary-row"><span>Discount (${esc(o.coupon)})</span><span>−${money(o.discount)}</span></div>` : ""}
          <div class="summary-row"><span>Shipping</span><span>${o.shipping ? money(o.shipping) : "Free"}</span></div>
          <div class="summary-row total"><span>Total</span><span>${money(o.total)}</span></div>
          <h3 style="margin-top:2.4rem">Delivery address</h3>
          <p class="small">${esc(o.address.first)} ${esc(o.address.last)}<br>${esc(o.address.address1)} ${esc(o.address.address2)}<br>${esc(o.address.city)}, ${esc(o.address.state)} ${esc(o.address.pin)}<br>${esc(o.address.phone)}</p>
          ${o.payment !== "paid" && o.payment !== "refunded" ? `<a class="btn btn--block" href="order-status.html?id=${o.id}&status=failed">Retry payment</a>` : ""}
        </aside>
      </div></div>`;
    $("#cancel") && ($("#cancel").onclick = () => { o.cancellation = "requested"; saveOrder(o); toast("Cancellation requested"); Pages.order(); });
    $("#sim") && ($("#sim").onclick = () => { const n = stepsF[Math.min(fi + 1, 3)]; o.fulfillment = n; if (n === "shipped") o.tracking = { courier: "Demo Courier", awb: "DEMO" + o.id.slice(-6) }; saveOrder(o); Pages.order(); });
    const rf = $("#return-form");
    rf && (rf.onsubmit = e => {
      e.preventDefault(); const sel = $$("input[name=ri]:checked", rf); const err = $("#return-err");
      if (!sel.length || !rf.reason.value) { err.textContent = !sel.length ? "Select at least one item" : "Select a reason"; err.hidden = false; return; }
      o.returns.push({ at: new Date().toISOString(), status: "requested", reason: rf.reason.value, note: rf.note.value, items: sel.map(i => ({ line: +i.value, qty: Math.min(o.lines[+i.value].qty, +rf["rq" + i.value].value || 1) })) });
      saveOrder(o); toast("Return request submitted"); Pages.order();
    });
  };

  Pages.wishlist = renderWishlist;
  function renderWishlist() {
    const main = $("#main"), list = Wish.ids().map(byId).filter(Boolean);
    main.innerHTML = `<div class="page-width"><div class="collection-hero"><h1>Wishlist</h1><p class="muted">Saved in this browser.</p></div>
      ${list.length ? `<ul class="grid">${list.map(cardHTML).join("")}</ul>` : `<div class="empty"><p>Your wishlist is empty. Tap the heart on any product to save it.</p><a class="btn" href="shop.html">Browse products</a></div>`}</div>`;
    reveal();
  }

  Pages.account = () => {
    const main = $("#main"), u = Auth.user();
    if (!u) {
      const mode = params().get("mode") || "login";
      main.innerHTML = `<div class="auth page-width">
        <h1 class="center">${mode === "register" ? "Create account" : mode === "recover" ? "Reset your password" : "Login"}</h1>
        <p class="notice">Demo accounts are stored only in this browser. No password is saved. Real sign in needs the backend.</p>
        <form id="auth" novalidate>
          ${mode === "register" ? `<div class="field"><label for="name">Full name</label><input class="input" id="name" required autocomplete="name"></div>` : ""}
          <div class="field"><label for="aemail">Email</label><input class="input" id="aemail" type="email" required autocomplete="email"><div class="field__error" hidden></div></div>
          ${mode !== "recover" ? `<div class="field"><label for="apass">Password</label><input class="input" id="apass" type="password" required minlength="8" autocomplete="${mode === "register" ? "new-password" : "current-password"}"><div class="field__error" hidden></div></div>` : ""}
          <button class="btn btn--block">${mode === "register" ? "Create" : mode === "recover" ? "Send reset link" : "Sign in"}</button>
        </form>
        <p class="center small" style="margin-top:2rem">${mode === "login" ? `<a class="link" href="account.html?mode=recover">Forgot your password?</a><br><br><a class="link" href="account.html?mode=register">Create account</a>` : `<a class="link" href="account.html">Back to login</a>`}</p></div>`;
      $("#auth").onsubmit = e => {
        e.preventDefault(); const em = $("#aemail"), pw = $("#apass"); let ok = true;
        const setErr = (el, msg) => { const er = el.parentElement.querySelector(".field__error"); if (msg) { el.setAttribute("aria-invalid", "true"); er.textContent = msg; er.hidden = false; ok = false; } else { el.removeAttribute("aria-invalid"); er.hidden = true; } };
        setErr(em, /^\S+@\S+\.\S+$/.test(em.value) ? "" : "Enter a valid email");
        if (pw) setErr(pw, pw.value.length >= 8 ? "" : "Password must be at least 8 characters");
        if (!ok) return;
        if (mode === "recover") { toast("Demo: a reset link would be emailed"); return; }
        const prev = store.get("profile_" + em.value.toLowerCase(), null);
        Auth.login(prev || { email: em.value.trim().toLowerCase(), name: $("#name")?.value || "", phone: "", addresses: [] });
        location.href = params().get("next") === "checkout" ? "checkout.html" : "account.html";
      };
      return;
    }
    const orders = store.get("orders", []).filter(o => o.email === u.email);
    const tab = params().get("tab") || "orders";
    main.innerHTML = `<div class="page-width" style="padding:4rem var(--gutter) 6rem">
      <div class="section-head"><div><h1 style="margin:0">Account</h1><p class="muted" style="margin:0">${esc(u.name || u.email)}</p></div><button class="link" id="logout">Log out</button></div>
      <div class="tabs" role="tablist">${[["orders", "Orders"], ["profile", "Profile"], ["addresses", "Addresses"]].map(t => `<button role="tab" aria-selected="${tab === t[0]}" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>
      <div id="tab-body"></div></div>`;
    const body = $("#tab-body");
    const views = {
      orders: () => orders.length ? `<table class="table"><thead><tr><th>Order</th><th>Date</th><th>Payment</th><th>Fulfillment</th><th>Total</th></tr></thead><tbody>${orders.map(o => `<tr><td><a class="link" href="order.html?id=${o.id}">${o.id}</a></td><td>${new Date(o.created).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" })}</td><td><span class="status ${o.payment === "paid" ? "status--ok" : o.payment === "failed" ? "status--bad" : ""}">${o.payment}</span></td><td>${o.fulfillment}</td><td>${money(o.total)}</td></tr>`).join("")}</tbody></table>` : `<div class="empty"><p>You haven't placed any orders yet.</p><a class="btn" href="shop.html">Start shopping</a></div>`,
      profile: () => `<form id="profile" style="max-width:48rem"><div class="field"><label for="pn">Full name</label><input class="input" id="pn" value="${esc(u.name)}" autocomplete="name"></div><div class="field"><label for="pp">Mobile</label><input class="input" id="pp" value="${esc(u.phone)}" inputmode="numeric" maxlength="10" autocomplete="tel"></div><div class="field"><label>Email</label><input class="input" value="${esc(u.email)}" disabled></div><button class="btn">Save</button></form>`,
      addresses: () => `<div class="cards-2">${(u.addresses || []).map((a, i) => `<div class="address-card">${i === 0 ? '<span class="status">Default</span><br>' : ""}${esc(a.first)} ${esc(a.last)}<br>${esc(a.address1)} ${esc(a.address2 || "")}<br>${esc(a.city)}, ${esc(a.state)} ${esc(a.pin)}<br>${esc(a.phone || "")}<br><button class="link small" data-del-addr="${i}">Delete</button></div>`).join("")}</div>
        <h2 style="font-size:2rem;margin-top:3rem">Add address</h2>
        <form id="addr" style="max-width:60rem" novalidate><div class="row"><div class="field"><label for="af">First name</label><input class="input" id="af" name="first" required></div><div class="field"><label for="al">Last name</label><input class="input" id="al" name="last" required></div></div>
        <div class="field"><label for="a1">Address</label><input class="input" id="a1" name="address1" required></div><div class="field"><label for="a2">Apartment, landmark (optional)</label><input class="input" id="a2" name="address2"></div>
        <div class="row"><div class="field"><label for="ac">City</label><input class="input" id="ac" name="city" required></div><div class="field"><label for="as">State</label><input class="input" id="as" name="state" required></div><div class="field"><label for="apin">PIN code</label><input class="input" id="apin" name="pin" required inputmode="numeric" maxlength="6"></div></div>
        <div class="field"><label for="aph">Phone</label><input class="input" id="aph" name="phone" inputmode="numeric" maxlength="10"></div><p class="field__error" id="addr-err" hidden></p><button class="btn">Save address</button></form>`
    };
    const save = nu => { Auth.login(nu); store.set("profile_" + nu.email, nu); };
    const show = t => {
      body.innerHTML = views[t](); $$("[data-tab]").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === t));
      $("#profile") && ($("#profile").onsubmit = e => { e.preventDefault(); u.name = $("#pn").value; u.phone = $("#pp").value; save(u); toast("Profile saved"); });
      $("#addr") && ($("#addr").onsubmit = e => { e.preventDefault(); const f = e.target; const d = Object.fromEntries(new FormData(f)); if (!d.first || !d.address1 || !d.city || !d.state || !YF.serviceablePins.test(d.pin)) { $("#addr-err").textContent = "Fill all required fields with a valid 6 digit PIN code"; $("#addr-err").hidden = false; return; } u.addresses = [...(u.addresses || []), d]; save(u); toast("Address saved"); show("addresses"); });
      $$("[data-del-addr]").forEach(b => b.onclick = () => { u.addresses.splice(+b.dataset.delAddr, 1); save(u); show("addresses"); });
    };
    $$("[data-tab]").forEach(b => b.onclick = () => { history.replaceState(null, "", "account.html?tab=" + b.dataset.tab); show(b.dataset.tab); });
    $("#logout").onclick = () => { save(u); Auth.logout(); location.href = "account.html"; };
    show(views[tab] ? tab : "orders");
  };

  Pages.contact = () => {
    const f = $("#contact-form"); if (!f) return;
    $$("[data-phone]").forEach(e => e.textContent = S.phone);
    $$("[data-tel]").forEach(e => e.href = "tel:" + S.phone.replace(/\s/g, ""));
    $$("[data-address]").forEach(e => e.textContent = S.address);
    $$("[data-hours]").forEach(e => e.textContent = S.hours);
    $$("[data-wa]").forEach(e => { e.href = waLink(e.dataset.wa); e.target = "_blank"; e.rel = "noopener"; });
    f.onsubmit = e => {
      e.preventDefault(); let ok = true;
      $$("[required]", f).forEach(el => { const bad = !el.value.trim(); el.setAttribute("aria-invalid", bad); if (bad) ok = false; });
      if (!ok) { toast("Please fill the required fields"); f.querySelector("[aria-invalid=true]").focus(); return; }
      const d = Object.fromEntries(new FormData(f));
      const msg = `Hi Yashvi Fashion,\nName: ${d.name}${d.phone ? "\nPhone: " + d.phone : ""}\nTopic: ${d.topic}\n\n${d.message}`;
      window.open(waLink(msg), "_blank", "noopener");
      $("#contact-ok").hidden = false;
    };
  };

  /* ---------- Photo guide (for the store owner, not linked in the menu) ---------- */
  Pages["photo-guide"] = async () => {
    const main = $("#main"), H = YF.home;
    const slots = [];
    const add = (group, file, sample, label) => slots.push({ group, file, sample, label });
    H.slides.forEach((x, i) => add("Homepage slider (wide photo, 1920 x 1000)", `${OWN}home/slide-${i + 1}.jpg`, wide(x.image, 600), `Slide ${i + 1}: ${x.title}`));
    H.promo.forEach((x, i) => add("Homepage promo tiles (portrait, 1200 x 1500)", `${OWN}home/promo-${i + 1}.jpg`, src(x.image, true), x.title));
    add("Homepage store section (wide, 1400 x 800)", `${OWN}home/store.jpg`, wide(H.storeImage, 600), "Store photo");
    H.lookbook.forEach((x, i) => add("Homepage lookbook (portrait)", `${OWN}home/lookbook-${i + 1}.jpg`, src(x, true), `Look ${i + 1}`));
    YF.categories.forEach(c => { const p = P.find(x => x.category === c.slug); add("Category circles (portrait)", `${OWN}home/category-${c.slug}.jpg`, p ? img(p, 0, true) : "", c.name); });
    P.forEach(p => { const n = Math.max(p.images.length, 1); for (let k = 0; k < n; k++) add(`${p.id} · ${p.name}`, ownP(p, k + 1), p.images[k] ? img(p, k, true) : placeholder(p), `Photo ${k + 1}`); });
    main.innerHTML = `<div class="page-width section"><h1>Owner guide</h1><p class="muted">Loading...</p></div>`;
    const have = await Promise.all(slots.map(x => probe(x.file)));
    const groups = [...new Set(slots.map(x => x.group))];
    const prompts = [
      `Read EDITING-GUIDE.md. In data.js change the price of "${P[0].name}" to ₹1,399. Return the full updated data.js.`,
      `Read EDITING-GUIDE.md. In data.js put "${(P[15] || P[0]).name}" on sale: old price ₹899, new price ₹699, and add it to the Sale collection. Return the full updated data.js.`,
      `Read EDITING-GUIDE.md. Add a new product to data.js: name "Mustard Ruffle Top", category tops, price ₹849, colours mustard and white, sizes S to XL, fit Regular, fabric Georgette, care "Hand wash cold", description "Ruffle neckline top with puff sleeves.", added today, demo false. Use the next free id and tell me the id so I can upload photos. Return the full updated data.js.`,
      `Read EDITING-GUIDE.md. Add a new category "Kurtis" with slug kurtis to data.js. Return the full updated data.js.`,
      `Read EDITING-GUIDE.md. Rename the product "${(P[6] || P[0]).name}" to "Everyday Square Neck Top". Keep the id. Return the full updated data.js.`,
      `Read EDITING-GUIDE.md. Remove the product "${P[P.length - 1].name}" from data.js. Return the full updated data.js.`,
      `Read EDITING-GUIDE.md. Mark size XL of "${(P[1] || P[0]).name}" as sold out. Return the full updated data.js.`,
      `Read EDITING-GUIDE.md. Change the store hours to "Monday to Sunday, 11 AM to 9 PM" and the first homepage slide heading to "Festive Collection". Return the full updated data.js.`
    ];
    const rupees = v => "₹" + (v / 100).toLocaleString("en-IN");
    main.innerHTML = `<div class="page-width section photo-guide">
      <h1>Owner guide</h1>
      <p>How to change photos, products, prices and categories on this website, by hand or with an AI assistant. The full written guide for people and AI is in <a class="link" href="EDITING-GUIDE.md" target="_blank">EDITING-GUIDE.md</a>.</p>
      <nav class="og-toc"><a href="#og-where">Where things are</a><a href="#og-manual">Edit by hand</a><a href="#og-ai">Edit with AI</a><a href="#og-products">Product list</a><a href="#og-photos">Photos</a></nav>

      <h2 class="pg-group" id="og-where">Where things are</h2>
      <div class="og-table-wrap"><table class="og-table"><thead><tr><th>To change</th><th>Open this file</th><th>Look for</th></tr></thead><tbody>
        <tr><td>Product name, price, sale price, category, sizes, colours, stock</td><td><code>assets/js/data.js</code></td><td><code>YF.products</code></td></tr>
        <tr><td>Categories</td><td><code>assets/js/data.js</code></td><td><code>YF.categories</code></td></tr>
        <tr><td>Phone, WhatsApp, address, hours, top bar messages</td><td><code>assets/js/data.js</code></td><td><code>YF.settings</code></td></tr>
        <tr><td>Homepage slider text, promo tiles, reviews</td><td><code>assets/js/data.js</code></td><td><code>YF.home</code></td></tr>
        <tr><td>Photos</td><td><code>photos/</code> folder</td><td>Fixed file names, see Photos below</td></tr>
        <tr><td>About and Contact text</td><td><code>about.html</code>, <code>contact.html</code></td><td>Text inside the page</td></tr>
      </tbody></table></div>
      <p class="notice"><b>Prices are written in paise.</b> ₹1 = 100. So ₹1,299 is written <code>129900</code> and ₹999 is <code>99900</code>. To show a sale, put the old price in <code>mrp</code> and the new price in <code>price</code>.</p>

      <h2 class="pg-group" id="og-manual">Edit by hand on GitHub</h2>
      <ol>
        <li>Open your repository on github.com, then <code>assets</code> > <code>js</code> > <code>data.js</code>, and click the pencil icon.</li>
        <li>Press Ctrl+F (Cmd+F on Mac) and search for the product name.</li>
        <li>Change the value you need, for example <code>price: 129900</code> to <code>price: 139900</code>. Keep every comma, quote and bracket as it is.</li>
        <li>Click <b>Commit changes</b>. The site updates in 1 to 2 minutes.</li>
        <li>If the site goes blank, a comma or quote is missing. Open the file's History on GitHub and go back to the previous version.</li>
      </ol>
      <p>To add a product, copy an existing product block (from <code>P({</code> to <code>}),</code>), paste it at the end of the list and give it a new id (for example YF${String(P.length + 1).padStart(3, "0")}) and a new slug. To add a category, add a line like <code>{ slug: "kurtis", name: "Kurtis" },</code> to <code>YF.categories</code>.</p>

      <h2 class="pg-group" id="og-ai">Edit with an AI assistant</h2>
      <ol>
        <li>Open ChatGPT, Claude or Gemini.</li>
        <li>Attach two files from your repository: <code>EDITING-GUIDE.md</code> and <code>assets/js/data.js</code>.</li>
        <li>Copy one of the prompts below, change the details, and send it.</li>
        <li>The AI returns the full updated <code>data.js</code>. Upload it to GitHub in place of the old file (open the <code>assets/js</code> folder, Add file > Upload files, Commit).</li>
      </ol>
      <div class="og-prompts">${prompts.map((t, i) => `<div class="og-prompt"><p>${esc(t)}</p><button class="btn btn--outline btn--sm" type="button" data-copy="${i}">Copy prompt</button></div>`).join("")}</div>
      <p class="small muted">If your AI tool can edit the GitHub repository directly, say: Follow EDITING-GUIDE.md, then your change, and ask it to commit.</p>

      <h2 class="pg-group" id="og-products">Product list</h2>
      <div class="og-table-wrap"><table class="og-table"><thead><tr><th>ID</th><th>Name</th><th>Category</th><th>Price</th><th>In data.js</th><th>Photo folder</th></tr></thead><tbody>
        ${P.map(p => `<tr><td><b>${p.id}</b></td><td><a class="link" href="product.html?slug=${p.slug}">${esc(p.name)}</a></td><td>${esc(catName(p.category))} <span class="muted">(${p.category})</span></td><td>${rupees(p.price)}${p.mrp ? ` <s class="muted">${rupees(p.mrp)}</s>` : ""}<br><code>price: ${p.price}</code></td><td><code>id: "${p.id}"</code></td><td><code>photos/products/${p.id}/</code></td></tr>`).join("")}
      </tbody></table></div>
      <p class="small muted">Categories: ${YF.categories.map(c => `${esc(c.name)} <code>${c.slug}</code>`).join(", ")}</p>

      <h2 class="pg-group" id="og-photos">Photos</h2>
      <p>Every photo on this website has a fixed file name. Save your own photo with that exact name inside the <b>photos</b> folder and it replaces the sample photo automatically. No coding needed.</p>
      <ol>
        <li>Take the photo in good daylight. Portrait (standing) photos work best for products.</li>
        <li>Make it smaller before uploading, under 300 KB, for example at <a class="link" href="https://squoosh.app" target="_blank" rel="noopener">squoosh.app</a> (choose MozJPEG, width 1200).</li>
        <li>Rename it exactly as shown below, all small letters, ending in <b>.jpg</b>. Example: <code>photos/products/YF004/1.jpg</code> means folder photos, then products, then YF004, file name 1.jpg.</li>
        <li>Upload it to the same folder in your GitHub repository (Add file, Upload files). A file with the same name is replaced.</li>
        <li>Wait 1 to 2 minutes, then refresh the website.</li>
      </ol>
      <p>Products can have up to 12 photos: just add the next number (5.jpg, 6.jpg and so on). They appear in the product gallery automatically.</p>
      <p class="small muted">${have.filter(Boolean).length} of ${slots.length} photos are yours. Green = your photo, grey = sample photo.</p>
      ${groups.map(g => `<h3 class="pg-sub">${esc(g)}</h3><div class="pg-grid">${slots.map((x, i) => [x, i]).filter(([x]) => x.group === g).map(([x, i]) => `<figure class="pg-item ${have[i] ? "is-own" : ""}"><img src="${have[i] ? x.file : x.sample}" alt="" loading="lazy"><figcaption><b>${esc(x.label)}</b><code>${esc(x.file)}</code><span>${have[i] ? "Your photo" : "Sample photo"}</span></figcaption></figure>`).join("")}</div>`).join("")}
      <h3 class="pg-sub">About and Contact pages</h3>
      <p><code>photos/about/banner.jpg</code>, <code>photos/about/photo-1.jpg</code> to <code>photo-6.jpg</code>, <code>photos/contact/banner.jpg</code></p>
    </div>`;
    $$("[data-copy]").forEach(bt => bt.onclick = () => { const t = prompts[+bt.dataset.copy]; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Prompt copied"), () => toast("Select the text and copy it")); });
  };

  Pages.policy = () => {
    const key = params().get("p") || "shipping", el = $("#main"), d = S.returnWindowDays;
    const docs = {
      shipping: ["Shipping Policy", `<p>We ship across serviceable PIN codes in India. Delivery charges and timelines are shown at checkout before you pay.</p><h2>Charges</h2><p>Free shipping on prepaid orders above ${money(S.freeShippingAbove)}. Orders below this have a flat ${money(S.shippingFee)} delivery charge.</p><h2>Dispatch</h2><p>Orders are usually packed within 1 to 3 business days. Once shipped, you will receive the courier name and tracking number.</p><h2>Cash on delivery</h2><p>Cash on delivery is not available at the moment.</p>`],
      returns: ["Return and Cancellation Policy", `<p>We want you to love what you ordered. If something isn't right, eligible items can be returned within ${d} days of delivery.</p><h2>Eligibility</h2><p>Items must be unused, unwashed and have original tags. Some items may be marked as non returnable on the product page.</p><h2>How to request</h2><p>Go to your order page and choose Request a return. Our team reviews every request and updates you on the decision.</p><h2>Refunds</h2><p>Approved refunds are made to the original payment method after the returned item passes inspection.</p><h2>Cancellation</h2><p>You can request cancellation before your order is shipped.</p>`],
      privacy: ["Privacy Policy", `<p>We collect only the details needed to process your order: name, email, phone and address. We never store your card details. Payments are handled by our payment provider.</p><h2>How we use your data</h2><p>To fulfil orders, provide support and, only if you opt in, send offers.</p><h2>Your choices</h2><p>You can request a copy or deletion of your data by contacting us.</p>`],
      terms: ["Terms of Service", `<p>By using this website you agree to these terms. Prices are in Indian Rupees and include applicable taxes unless stated.</p><h2>Orders</h2><p>An order is confirmed only after successful payment verification. We may cancel orders affected by stock or pricing errors and refund any amount paid.</p><h2>Products</h2><p>Colours may vary slightly due to screen settings and lighting.</p>`]
    };
    const doc = docs[key] || docs.shipping; document.title = doc[0] + " | Yashvi Fashion";
    el.innerHTML = `<article class="prose page-width"><h1>${doc[0]}</h1><p class="notice">Draft template. Replace with the merchant's approved policy before launch.</p>${doc[1]}</article>`;
  };

  function notFound(main, msg) {
    main.innerHTML = `<div class="page-width empty" style="padding:8rem 1.5rem"><h1>Page not found</h1><p>${esc(msg || "The page you were looking for does not exist.")}</p><a class="btn" href="shop.html">Continue shopping</a></div>`;
  }
  Pages["404"] = () => notFound($("#main"));

  /* ---------- Boot ---------- */
  function boot() {
    document.body.insertAdjacentHTML("afterbegin", header());
    document.body.insertAdjacentHTML("beforeend", footer());
    if (S.whatsapp) {
      const fp = page === "product" && bySlug(params().get("slug"));
      const href = fp ? waProduct(fp) : waLink("Hi Yashvi Fashion, I would like to inquire about a product. Please share details, price and photos.");
      document.body.insertAdjacentHTML("beforeend", `<a class="wa-float" href="${href}" target="_blank" rel="noopener" aria-label="Inquire on WhatsApp">${I.wa}<span class="wa-float__long">Inquire on WhatsApp</span><span class="wa-float__short">Inquire</span></a>`);
    }
    bindGlobal(); renderCount();
    try { const r = (Pages[page] || (() => {}))(); if (r && r.then) r.then(reveal, err => { console.error(err); $("#main").innerHTML = `<div class="page-width empty"><h1>Something went wrong</h1><p>Please refresh the page.</p></div>`; }); }
    catch (err) { console.error(err); $("#main").innerHTML = `<div class="page-width empty"><h1>Something went wrong</h1><p>Please refresh the page or try again later.</p><a class="btn" href="index.html">Go to homepage</a></div>`; }
    reveal();
  }
  window.addEventListener("storage", e => { if (e.key === "yf_cart" || e.key === "yf_wishlist") refreshCartViews(); });
  boot();
  YF.Cart = Cart; YF.Wish = Wish;
})();
