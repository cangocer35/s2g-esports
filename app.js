(() => {
  const formatTRY = (value) =>
    new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 2,
    }).format(value);

  const slugify = (text) => text.toLowerCase().trim().replace(/\s+/g, '-');

  const jerseyNames = ['Royal', 'Obsidian', 'Noble', 'Imperial', 'Eclipse', 'Dynasty', 'Velvet', 'Aurora', 'Prestige', 'Sovereign'];
  const sweatNames = ['Core', 'Cyber', 'Stealth', 'White Pro', 'Tech', 'Vapor', 'Gold', 'Pixel', 'Classic'];
  const accessoryNames = ['Royal Gold', 'Obsidian', 'Noble', 'Imperial', 'Eclipse', 'Dynasty', 'Velvet', 'Aurora', 'Prestige', 'Sovereign'];
  const gearNames = ['Royal Gold', 'Obsidian', 'Noble', 'Imperial', 'Eclipse'];

  const categoryMeta = [
    {
      name: 'Formalar',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>',
      desc: 'Nefes alan maç kumaşı ve özel S2G baskı kalitesiyle sahnede ve günlük kullanımda maksimum konfor.',
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      name: 'Sweatshirtler',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l3 5-3 2v11H6V10L3 8l3-5Z"/><path d="M9 3a3 3 0 0 0 6 0"/></svg>',
      desc: 'Ağırlıklı pamuklu dokusu ve modern kesimiyle S2G Esports sokak stili sweatshirt koleksiyonu.',
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      name: 'Kolyeler',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="14" r="5"/><path d="M6 4a10 10 0 0 0 12 0"/><path d="M12 9V7"/></svg>',
      desc: 'Paslanmaz çelik işçiliği ve S2G detaylarıyla kombinini tamamlayan özel tasarım kolyeler.',
      sizes: null,
    },
    {
      name: 'Bileklikler',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/></svg>',
      desc: 'Günlük kullanıma uygun, dayanıklı ve şık S2G koleksiyon bileklikleri.',
      sizes: null,
    },
    {
      name: 'Ayakkabılar',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16v-3a2 2 0 0 1 1.4-1.9L7 10l2-5h4l2 5 5.2 2.4A3 3 0 0 1 22 15.1V17a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z"/><path d="M3 15h19"/></svg>',
      desc: 'Hafif taban yapısı ve S2G renk paletiyle uzun süreli rahatlık sunan özel seri ayakkabılar.',
      sizes: ['40', '41', '42', '43', '44'],
    },
    {
      name: 'Mouse Pad’ler',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15h18"/></svg>',
      desc: 'Pürüzsüz mikro dokuma yüzeyi ve kaymaz kauçuk tabanıyla hassas oyuncu mouse pad’leri.',
      sizes: null,
    },
    {
      name: 'Oyuncu Koltukları',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v8H7V4Z"/><path d="M5 12h14v4H5z"/><path d="M12 16v4"/><path d="M8 20h8"/></svg>',
      desc: 'Bel ve boyun destekli ergonomik yapısıyla uzun oyun ve yayın seansları için tasarlandı.',
      sizes: null,
    },
    {
      name: 'Tüm Ürünler',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
      desc: '',
      sizes: null,
    },
  ];

  const productsByCategory = {
    Formalar: jerseyNames.map((name, i) => ({
      id: `forma-${slugify(name)}`,
      name: `S2G ${String(i + 1).padStart(2, '0')} ${name}`,
      category: 'Formalar',
      price: 1199.9,
      image: `./forma-${slugify(name)}.jpg`,
      tag: i < 2 ? 'Yeni' : i === 4 ? 'Popüler' : null,
    })),
    Sweatshirtler: sweatNames.map((name, i) => ({
      id: `sweat-${slugify(name)}`,
      name: `S2G-${String(i + 1).padStart(2, '0')} ${name}`,
      category: 'Sweatshirtler',
      price: 1899.9,
      image: `./sweat-${slugify(name)}.jpg`,
      tag: i === 1 ? 'Çok Satan' : i === 4 ? 'Yeni' : null,
    })),
    Kolyeler: accessoryNames.map((name, i) => ({
      id: `kolye-${slugify(name)}`,
      name: `S2G ${String(i + 1).padStart(2, '0')} ${name} Kolye`,
      category: 'Kolyeler',
      price: 449.9,
      image: `./kolye-${slugify(name)}.jpg`,
      tag: i === 0 ? 'Özel' : null,
    })),
    Bileklikler: accessoryNames.map((name, i) => ({
      id: `bileklik-${slugify(name)}`,
      name: `S2G ${String(i + 1).padStart(2, '0')} ${name} Bileklik`,
      category: 'Bileklikler',
      price: 299.9,
      image: `./bileklik-${slugify(name)}.jpg`,
      tag: i === 0 ? 'Özel' : null,
    })),
    Ayakkabılar: accessoryNames.map((name, i) => ({
      id: `ayakkabi-${slugify(name)}`,
      name: `S2G ${String(i + 1).padStart(2, '0')} ${name} Ayakkabı`,
      category: 'Ayakkabılar',
      price: 3499.9,
      image: `./ayakkabi-${slugify(name)}.jpg`,
      tag: i === 0 ? 'Sınırlı' : null,
    })),
    'Mouse Pad’ler': gearNames.map((name, i) => ({
      id: `mousepad-${slugify(name)}`,
      name: `S2G Mouse Pad ${name}`,
      category: 'Mouse Pad’ler',
      price: 699.9,
      image: `./mousepad-${slugify(name)}.jpg`,
      tag: i === 0 ? 'Pro' : null,
    })),
    'Oyuncu Koltukları': gearNames.map((name, i) => ({
      id: `koltuk-${slugify(name)}`,
      name: `S2G Oyuncu Koltuğu ${name}`,
      category: 'Oyuncu Koltukları',
      price: 9999.9,
      image: `./koltuk-${slugify(name)}.jpg`,
      tag: i === 0 ? 'Pro' : null,
    })),
  };

  const allProducts = Object.values(productsByCategory).flat();
  const productMap = new Map(allProducts.map((p) => [p.id, p]));

  const featuredProducts = [
    productsByCategory.Formalar[0],
    productsByCategory.Sweatshirtler[1],
    productsByCategory.Ayakkabılar[0],
    productsByCategory['Oyuncu Koltukları'][0],
  ];

  // State
  const CART_KEY = 's2g_cart_v1';
  const FAV_KEY = 's2g_favs_v1';
  const COUPON_KEY = 's2g_coupon_v1';
  let cart = [];
  let favs = new Set();
  let appliedCoupon = null;
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (Array.isArray(saved)) {
      cart = saved.filter((item) => productMap.has(item.id) && item.qty > 0);
    }
    const savedFavs = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    if (Array.isArray(savedFavs)) {
      savedFavs.forEach((id) => { if (productMap.has(id)) favs.add(id); });
    }
    if (localStorage.getItem(COUPON_KEY) === 'S2G50') appliedCoupon = 'S2G50';
  } catch {
    cart = [];
  }

  let activeCategory = null;
  let searchQuery = '';
  let sortMode = 'featured';
  let modalProduct = null;
  let selectedSize = null;
  let toastTimer = null;

  // DOM
  const categoryBar = document.getElementById('category-bar');
  const featuredGrid = document.getElementById('featured-grid');
  const homeSections = document.getElementById('home-sections');
  const heroSection = document.querySelector('.hero');
  const categorySection = document.querySelector('.category-section');
  const categoryView = document.getElementById('category-view');
  const aboutView = document.getElementById('about-view');
  const categoryTitle = document.getElementById('category-title');
  const categoryCount = document.getElementById('category-count');
  const categoryProducts = document.getElementById('category-products');
  const sortSelect = document.getElementById('sort-select');
  const searchInput = document.getElementById('search');
  const cartCount = document.getElementById('cart-count');
  const cartItemsEl = document.getElementById('cart-items');
  const cartTotalEl = document.getElementById('cart-total');
  const cartDiscountEl = document.getElementById('cart-discount');
  const discountRow = document.getElementById('discount-row');
  const couponForm = document.getElementById('coupon-form');
  const couponInput = document.getElementById('coupon-input');
  const couponAppliedEl = document.getElementById('coupon-applied');
  const couponRemoveBtn = document.getElementById('coupon-remove');
  const cartDrawer = document.getElementById('cart-drawer');
  const favCountEl = document.getElementById('fav-count');
  const favItemsEl = document.getElementById('fav-items');
  const favDrawer = document.getElementById('fav-drawer');
  const overlay = document.getElementById('overlay');
  const productModal = document.getElementById('product-modal');
  const toastEl = document.getElementById('toast');

  const showToast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  };

  const saveCart = () => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  };

  const productCardHTML = (p) => {
    const isFav = favs.has(p.id);
    return `
      <article class="card">
        <div class="card-media" data-quick-view="${p.id}">
          ${p.tag ? `<span class="card-tag">${p.tag}</span>` : ''}
          <button class="fav-btn ${isFav ? 'active' : ''}" type="button" data-fav="${p.id}" aria-label="Favorilere ekle">
            <svg viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </button>
          <img src="${p.image}" alt="${p.name}" loading="lazy">
        </div>
        <div class="card-body">
          <span class="card-cat">${p.category}</span>
          <h3 class="card-title" data-quick-view="${p.id}">${p.name}</h3>
          <div class="card-foot">
            <span class="price">${formatTRY(p.price)}</span>
            <button class="add-btn" type="button" data-add="${p.id}">Sepete Ekle</button>
          </div>
        </div>
      </article>
    `;
  };

  // Render Category Bar
  const renderCategoryBar = () => {
    categoryBar.innerHTML = categoryMeta
      .map((cat) => {
        const count = cat.name === 'Tüm Ürünler' ? allProducts.length : productsByCategory[cat.name].length;
        const isActive = activeCategory === cat.name ? 'active' : '';
        return `
          <button class="category ${isActive}" type="button" data-open-category="${cat.name}">
            <span class="cat-icon">${cat.icon}</span>
            <strong>${cat.name}</strong>
            <small>${count} ürün</small>
          </button>
        `;
      })
      .join('');
  };

  // Render Home Grids (Only Featured Showcase)
  const renderHome = () => {
    featuredGrid.innerHTML =
      featuredProducts.map(productCardHTML).join('') +
      `
      <aside class="campaign">
        <span class="campaign-kicker">Sınırlı Süre · Kod: S2G50</span>
        <strong>%50</strong>
        <h3>S2G50 İndirim Fırsatı</h3>
        <p>Sepette <b>S2G50</b> kodunu kullan, tüm koleksiyonda anında yarı fiyatına alışveriş yap.</p>
        <button class="cta cta-gold-ring" type="button" data-copy-code="S2G50">S2G50 Kodunu Kopyala</button>
      </aside>
      `;
  };

  // Update active nav link
  const updateNavState = (mode) => {
    document.querySelectorAll('.nav-links a').forEach((a) => {
      const target = a.getAttribute('data-nav');
      const match =
        (mode === 'home' && target === 'home') ||
        (mode === 'Tüm Ürünler' && target === 'all') ||
        target === mode;
      a.classList.toggle('active', match);
    });
  };

  // Sort helper
  const sortList = (list) => {
    const copy = [...list];
    if (sortMode === 'price-asc') copy.sort((a, b) => a.price - b.price);
    else if (sortMode === 'price-desc') copy.sort((a, b) => b.price - a.price);
    else if (sortMode === 'name-asc') copy.sort((a, b) => a.name.localeCompare(b.name, 'tr'));
    return copy;
  };

  // Render Catalog View
  const renderCatalog = ({ scroll = false } = {}) => {
    const q = searchQuery.trim().toLocaleLowerCase('tr');
    const baseList =
      !activeCategory || activeCategory === 'Tüm Ürünler'
        ? allProducts
        : productsByCategory[activeCategory] || [];

    const filtered = q
      ? baseList.filter(
          (p) =>
            p.name.toLocaleLowerCase('tr').includes(q) ||
            p.category.toLocaleLowerCase('tr').includes(q)
        )
      : baseList;

    const sorted = sortList(filtered);

    homeSections.classList.add('hidden');
    aboutView.classList.remove('active');
    heroSection.style.display = 'none';
    categorySection.style.display = '';
    categoryView.classList.add('active');

    categoryTitle.textContent = q
      ? `Arama: “${searchQuery.trim()}”`
      : activeCategory || 'Tüm Ürünler';
    categoryCount.textContent = `${sorted.length} ürün listeleniyor`;

    categoryProducts.innerHTML = sorted.length
      ? sorted.map(productCardHTML).join('')
      : `<div class="empty-state"><strong>Sonuç bulunamadı</strong>Farklı bir anahtar kelime deneyebilir veya tüm ürünleri görüntüleyebilirsiniz.</div>`;

    renderCategoryBar();
    updateNavState(activeCategory || 'Tüm Ürünler');

    if (scroll) {
      const offset = categoryView.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: Math.max(0, offset), behavior: 'smooth' });
    }
  };

  const openCategory = (name) => {
    const pages = {
      'Tüm Ürünler': 'urunler.html',
      Formalar: 'formalar.html',
      Sweatshirtler: 'sweatshirtler.html',
      Kolyeler: 'kolyeler.html',
      Bileklikler: 'bileklikler.html',
      Ayakkabılar: 'ayakkabilar.html',
      'Mouse Pad’ler': 'mousepadler.html',
      'Oyuncu Koltukları': 'oyuncu-koltuklari.html',
    };
    window.location.href = pages[name] || 'urunler.html';
  };

  const openAbout = () => {
    if (document.body.dataset.page !== 'about') {
      window.location.href = 'hakkinda.html';
      return;
    }
    activeCategory = null;
    searchQuery = '';
    searchInput.value = '';
    homeSections.classList.add('hidden');
    categoryView.classList.remove('active');
    heroSection.style.display = 'none';
    categorySection.style.display = 'none';
    aboutView.classList.add('active');
    renderCategoryBar();
    updateNavState('about');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = ({ scroll = true } = {}) => {
    if (document.body.dataset.page !== 'home') {
      window.location.href = 'index.html';
      return;
    }
    activeCategory = null;
    searchQuery = '';
    searchInput.value = '';
    categoryView.classList.remove('active');
    aboutView.classList.remove('active');
    heroSection.style.display = '';
    categorySection.style.display = '';
    homeSections.classList.remove('hidden');
    renderCategoryBar();
    updateNavState('home');
    if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart logic
  const renderCart = () => {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => {
      const p = productMap.get(item.id);
      return sum + (p ? p.price * item.qty : 0);
    }, 0);
    const discount = appliedCoupon === 'S2G50' && subtotal > 0 ? subtotal * 0.5 : 0;
    const totalPrice = subtotal - discount;

    cartCount.textContent = totalQty;
    discountRow.hidden = discount <= 0;
    cartDiscountEl.textContent = `-${formatTRY(discount)}`;
    cartTotalEl.textContent = formatTRY(totalPrice);
    couponAppliedEl.hidden = appliedCoupon !== 'S2G50';
    couponForm.hidden = appliedCoupon === 'S2G50';

    if (!cart.length) {
      cartItemsEl.innerHTML = `
        <div class="empty-state">
          <strong>Sepetiniz şu an boş</strong>
          Koleksiyondan beğendiğiniz ürünleri sepete ekleyebilirsiniz.
        </div>
      `;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map((item, idx) => {
        const p = productMap.get(item.id);
        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}">
            <div class="cart-item-info">
              <strong>${p.name}</strong>
              <small>${p.category}${item.size ? ` · Beden: ${item.size}` : ''}</small>
              <span class="cart-item-price">${formatTRY(p.price * item.qty)}</span>
              <button class="remove-btn" type="button" data-remove="${idx}">Kaldır</button>
            </div>
            <div class="qty-controls">
              <button class="qty-btn" type="button" data-qty="${idx}" data-delta="-1" aria-label="Azalt">−</button>
              <span>${item.qty}</span>
              <button class="qty-btn" type="button" data-qty="${idx}" data-delta="1" aria-label="Artır">+</button>
            </div>
          </div>
        `;
      })
      .join('');
  };

  const addToCart = (productId, size = null) => {
    const p = productMap.get(productId);
    if (!p) return;
    const existing = cart.find((item) => item.id === productId && (item.size || null) === (size || null));
    if (existing) existing.qty += 1;
    else cart.push({ id: productId, size: size || null, qty: 1 });
    saveCart();
    renderCart();
    showToast(`${p.name} sepete eklendi`);
  };

  // Overlay / Drawer / Modal helpers
  const closeAllOverlays = () => {
    cartDrawer.classList.remove('open');
    favDrawer.classList.remove('open');
    productModal.classList.remove('open');
    overlay.classList.remove('open');
  };

  const openCart = () => {
    productModal.classList.remove('open');
    favDrawer.classList.remove('open');
    cartDrawer.classList.add('open');
    overlay.classList.add('open');
  };

  const renderFavs = () => {
    favCountEl.textContent = favs.size;
    if (!favs.size) {
      favItemsEl.innerHTML = `
        <div class="empty-state">
          <strong>Favori listen şu an boş</strong>
          Ürün kartlarındaki kalp ikonuna tıklayarak favorilerini kaydedebilirsin.
        </div>
      `;
      return;
    }
    favItemsEl.innerHTML = [...favs]
      .map((id) => productMap.get(id))
      .filter(Boolean)
      .map(
        (p) => `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}">
          <div class="cart-item-info">
            <strong>${p.name}</strong>
            <small>${p.category}</small>
            <span class="cart-item-price">${formatTRY(p.price)}</span>
            <button class="remove-btn" type="button" data-fav="${p.id}">Favoriden Kaldır</button>
          </div>
          <button class="add-btn" type="button" data-add="${p.id}">Sepete Ekle</button>
        </div>
      `
      )
      .join('');
  };

  const toggleFav = (productId) => {
    const p = productMap.get(productId);
    if (!p) return;
    if (favs.has(productId)) {
      favs.delete(productId);
      showToast(`${p.name} favorilerden çıkarıldı`);
    } else {
      favs.add(productId);
      showToast(`${p.name} favorilere eklendi`);
    }
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); } catch {}
    document.querySelectorAll(`[data-fav="${productId}"]`).forEach((btn) => {
      if (btn.classList.contains('fav-btn')) {
        const active = favs.has(productId);
        btn.classList.toggle('active', active);
        const svg = btn.querySelector('svg');
        if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
      }
    });
    renderFavs();
  };

  const openFavs = () => {
    productModal.classList.remove('open');
    cartDrawer.classList.remove('open');
    favDrawer.classList.add('open');
    overlay.classList.add('open');
  };

  const openQuickView = (productId) => {
    const p = productMap.get(productId);
    if (!p) return;
    modalProduct = p;
    const meta = categoryMeta.find((c) => c.name === p.category);
    selectedSize = meta?.sizes ? meta.sizes[1] || meta.sizes[0] : null;

    document.getElementById('modal-img').src = p.image;
    document.getElementById('modal-img').alt = p.name;
    document.getElementById('modal-cat').textContent = p.category;
    document.getElementById('modal-title').textContent = p.name;
    document.getElementById('modal-price').textContent = formatTRY(p.price);
    document.getElementById('modal-desc').textContent = meta?.desc || '';

    const optionsEl = document.getElementById('modal-options');
    if (meta?.sizes) {
      optionsEl.innerHTML = `
        <div class="option-label">${p.category === 'Ayakkabılar' ? 'Numara Seçimi' : 'Beden Seçimi'}</div>
        <div class="size-list">
          ${meta.sizes
            .map(
              (s) =>
                `<button class="size-btn ${s === selectedSize ? 'active' : ''}" type="button" data-size="${s}">${s}</button>`
            )
            .join('')}
        </div>
      `;
    } else {
      optionsEl.innerHTML = '';
    }

    cartDrawer.classList.remove('open');
    productModal.classList.add('open');
    overlay.classList.add('open');
  };

  // Hero Slider
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  const heroFrame = document.getElementById('hero-slider');
  let slideIndex = 0;
  let sliderTimer = null;

  const showSlide = (idx) => {
    slideIndex = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === slideIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIndex));
  };

  const startSlider = () => {
    stopSlider();
    sliderTimer = setInterval(() => showSlide(slideIndex + 1), 5500);
  };

  const stopSlider = () => {
    if (sliderTimer) clearInterval(sliderTimer);
  };

  document.getElementById('hero-prev').addEventListener('click', () => {
    showSlide(slideIndex - 1);
    startSlider();
  });
  document.getElementById('hero-next').addEventListener('click', () => {
    showSlide(slideIndex + 1);
    startSlider();
  });
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showSlide(Number(dot.dataset.slide));
      startSlider();
    });
  });
  heroFrame.addEventListener('mouseenter', stopSlider);
  heroFrame.addEventListener('mouseleave', startSlider);

  // Global click delegation
  document.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      e.stopPropagation();
      toggleFav(favBtn.dataset.fav);
      return;
    }

    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      addToCart(addBtn.dataset.add);
      return;
    }

    const qv = e.target.closest('[data-quick-view]');
    if (qv) {
      openQuickView(qv.dataset.quickView);
      return;
    }

    const catBtn = e.target.closest('[data-open-category]');
    if (catBtn) {
      openCategory(catBtn.dataset.openCategory);
      return;
    }

    const copyBtn = e.target.closest('[data-copy-code]');
    if (copyBtn) {
      const code = copyBtn.dataset.copyCode;
      navigator.clipboard?.writeText(code).catch(() => {});
      showToast(`${code} kodu kopyalandı!`);
      return;
    }

    const sizeBtn = e.target.closest('[data-size]');
    if (sizeBtn) {
      selectedSize = sizeBtn.dataset.size;
      document.querySelectorAll('.size-btn').forEach((b) => b.classList.toggle('active', b === sizeBtn));
      return;
    }

    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) {
      const idx = Number(qtyBtn.dataset.qty);
      const delta = Number(qtyBtn.dataset.delta);
      if (cart[idx]) {
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        saveCart();
        renderCart();
      }
      return;
    }

    const removeBtn = e.target.closest('[data-remove]');
    if (removeBtn) {
      cart.splice(Number(removeBtn.dataset.remove), 1);
      saveCart();
      renderCart();
    }
  });

  // Nav links
  document.getElementById('brand-home').addEventListener('click', (e) => {
    if (document.body.dataset.page === 'home') {
      e.preventDefault();
      goHome();
    }
  });

  document.getElementById('back-home').addEventListener('click', () => goHome());
  document.getElementById('back-home-about').addEventListener('click', () => goHome());

  sortSelect.addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderCatalog();
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (!searchQuery.trim() && !activeCategory) {
      goHome({ scroll: false });
      return;
    }
    if (!activeCategory) activeCategory = 'Tüm Ürünler';
    renderCatalog();
  });

  // Cart & Modal Controls
  document.getElementById('open-cart').addEventListener('click', openCart);
  document.getElementById('open-favs').addEventListener('click', openFavs);
  document.getElementById('close-cart').addEventListener('click', closeAllOverlays);
  document.getElementById('close-favs').addEventListener('click', closeAllOverlays);
  document.getElementById('close-modal').addEventListener('click', closeAllOverlays);
  overlay.addEventListener('click', closeAllOverlays);

  document.getElementById('modal-add').addEventListener('click', () => {
    if (!modalProduct) return;
    addToCart(modalProduct.id, selectedSize);
    closeAllOverlays();
  });

  document.getElementById('clear-cart').addEventListener('click', () => {
    if (!cart.length) return;
    cart = [];
    saveCart();
    renderCart();
    showToast('Sepet temizlendi');
  });

  couponForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = couponInput.value.trim().toUpperCase();
    if (code === 'S2G50') {
      appliedCoupon = 'S2G50';
      try { localStorage.setItem(COUPON_KEY, 'S2G50'); } catch {}
      couponInput.value = '';
      renderCart();
      showToast('S2G50 uygulandı: %50 indirim!');
    } else {
      showToast('Geçersiz kupon kodu (ör. S2G50)');
    }
  });

  couponRemoveBtn.addEventListener('click', () => {
    appliedCoupon = null;
    try { localStorage.removeItem(COUPON_KEY); } catch {}
    renderCart();
    showToast('Kupon kaldırıldı');
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    if (!cart.length) {
      showToast('Sepetiniz boş');
      return;
    }
    cart = [];
    saveCart();
    renderCart();
    closeAllOverlays();
    showToast('Siparişiniz alındı (demo)');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Init
  renderCategoryBar();
  renderHome();
  const pageCategory = document.body.dataset.category;
  if (pageCategory) {
    activeCategory = pageCategory;
    homeSections.classList.add('hidden');
    heroSection.style.display = 'none';
    categoryView.classList.add('active');
    renderCatalog();
  } else if (document.body.dataset.page === 'about') {
    homeSections.classList.add('hidden');
    heroSection.style.display = 'none';
    categorySection.style.display = 'none';
    aboutView.classList.add('active');
    updateNavState('about');
  }
  renderCart();
  renderFavs();
  startSlider();

  // S2G Chatbot Widget
  const chatToggle = document.getElementById('chat-toggle');
  const chatPanel = document.getElementById('chat-panel');
  const chatClose = document.getElementById('chat-close');
  const chatMessages = document.getElementById('chat-messages');
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  let chatInitialized = false;

  const appendChatMsg = (role, text, actions = []) => {
    const el = document.createElement('div');
    el.className = `chat-msg ${role}`;
    el.textContent = text;

    if (actions.length) {
      const wrap = document.createElement('div');
      wrap.className = 'chat-actions';
      actions.forEach((act) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-action-btn';
        btn.textContent = act.label;
        btn.addEventListener('click', act.onClick);
        wrap.appendChild(btn);
      });
      el.appendChild(wrap);
    }

    chatMessages.appendChild(el);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return el;
  };

  const getBotReply = (raw) => {
    const q = raw.toLocaleLowerCase('tr');

    if (/^(merhaba|selam|slm|sa|günaydın|iyi günler|hey)/.test(q)) {
      return {
        text: 'Selam! Ben S2G Asistan. Sana ürün önerileri, beden seçimi, kargo/iade veya sepetin hakkında yardımcı olabilirim.',
        actions: [
          { label: 'Tüm Ürünler', onClick: () => { openCategory('Tüm Ürünler'); closeChat(); } },
          { label: 'Formalar', onClick: () => { openCategory('Formalar'); closeChat(); } },
        ],
      };
    }

    if (q.includes('sepet') || q.includes('toplam')) {
      const qty = cart.reduce((s, it) => s + it.qty, 0);
      const sum = cart.reduce((s, it) => s + (productMap.get(it.id)?.price || 0) * it.qty, 0);
      return {
        text: qty
          ? `Sepetinde ${qty} ürün var. Toplam tutar: ${formatTRY(sum)}.`
          : 'Sepetin şu an boş. Beğendiğin ürünleri ekleyebilirsin!',
        actions: qty
          ? [{ label: 'Sepeti Aç', onClick: () => { closeChat(); openCart(); } }]
          : [{ label: 'Alışverişe Başla', onClick: () => { openCategory('Tüm Ürünler'); closeChat(); } }],
      };
    }

    if (q.includes('kargo') || q.includes('teslimat') || q.includes('iade') || q.includes('değişim')) {
      return {
        text: 'Tüm Türkiye’ye ücretsiz kargo ile gönderim yapıyoruz. Siparişini 14 gün içinde koşulsuz iade edebilir veya değiştirebilirsin.',
      };
    }

    if (q.includes('beden') || q.includes('numara') || q.includes('kalıp')) {
      return {
        text: 'Forma ve sweatshirtlerde S, M, L, XL bedenleri mevcut (rahat/normal kalıp). Ayakkabılarda 40–44 numara seçeneklerini ürün detay penceresinden seçebilirsin.',
        actions: [
          { label: 'Forma Seç', onClick: () => { openCategory('Formalar'); closeChat(); } },
          { label: 'Ayakkabılar', onClick: () => { openCategory('Ayakkabılar'); closeChat(); } },
        ],
      };
    }

    if (q.includes('sahib') || q.includes('kurucu') || q.includes('can göçer') || q.includes('hakkında') || q.includes('pubg') || q.includes('kadro') || q.includes('oyuncu') || q.includes('şampiyon')) {
      return {
        text: 'S2G Esports Mart 2021’de kuruldu; takım ve site sahibi Can Göçer’dir. PUBG Mobile’da PMGC 2022 Dünya Şampiyonluğu ve PMWC 2026 Şampiyonluğu dahil büyük kupalara sahiptir.',
        actions: [
          {
            label: 'Hakkında Sayfasını Aç',
            onClick: () => {
              closeChat();
              openAbout();
            },
          },
        ],
      };
    }

    if (q.includes('kupon') || q.includes('indirim') || q.includes('s2g50')) {
      return {
        text: 'Sepetinde S2G50 indirim kodunu kullanarak tüm ürünlerde %50 indirim kazanabilirsin!',
        actions: [{ label: 'Sepeti Aç', onClick: () => { closeChat(); openCart(); } }],
      };
    }

    if (q.includes('ödeme') || q.includes('kart') || q.includes('güvenli')) {
      return {
        text: 'Tüm ödemeler 256-bit SSL korumalı altyapıyla güvenle alınır. Şu an mağaza demo modundadır.',
      };
    }

    if (q.includes('en ucuz') || q.includes('uygun')) {
      const sorted = [...allProducts].sort((a, b) => a.price - b.price).slice(0, 2);
      return {
        text: `En uygun fiyatlı ürünlerimiz ${formatTRY(sorted[0].price)} başlangıç fiyatıyla Bileklikler kategorisinde!`,
        actions: sorted.map((p) => ({
          label: p.name,
          onClick: () => { closeChat(); openQuickView(p.id); },
        })),
      };
    }

    if (q.includes('en pahalı') || q.includes('koltuk')) {
      return {
        text: 'Oyuncu Koltukları serimiz ergonomik bel ve boyun desteğiyle ₺9.999,90 fiyatla satışta.',
        actions: [{ label: 'Koltukları Gör', onClick: () => { openCategory('Oyuncu Koltukları'); closeChat(); } }],
      };
    }

    const catMatches = [
      { key: 'forma', name: 'Formalar', desc: '10 özel S2G tasarımı, ₺1.199,90 fiyatla.' },
      { key: 'sweat', name: 'Sweatshirtler', desc: '9 özgün model, ₺1.899,90 fiyatla.' },
      { key: 'kolye', name: 'Kolyeler', desc: '10 özel tasarım kolye, ₺449,90 fiyatla.' },
      { key: 'bileklik', name: 'Bileklikler', desc: '10 koleksiyon bilekliği, ₺299,90 fiyatla.' },
      { key: 'ayakkab', name: 'Ayakkabılar', desc: '10 özel seri ayakkabı, ₺3.499,90 fiyatla.' },
      { key: 'mouse', name: 'Mouse Pad’ler', desc: '5 pro oyuncu mouse pad modeli, ₺699,90 fiyatla.' },
    ];
    const hitCat = catMatches.find((c) => q.includes(c.key));
    if (hitCat) {
      return {
        text: `${hitCat.name}: ${hitCat.desc}`,
        actions: [{ label: `${hitCat.name} Kategorisini Aç`, onClick: () => { openCategory(hitCat.name); closeChat(); } }],
      };
    }

    const found = allProducts.filter((p) => p.name.toLocaleLowerCase('tr').includes(q)).slice(0, 3);
    if (found.length) {
      return {
        text: `Aramana uyan ${found.length} ürün buldum:`,
        actions: found.map((p) => ({
          label: `${p.name} (${formatTRY(p.price)})`,
          onClick: () => { closeChat(); openQuickView(p.id); },
        })),
      };
    }

    if (q.includes('teşekkür') || q.includes('sağol') || q.includes('eyvallah')) {
      return { text: 'Rica ederim! Başka bir sorun olursa buradayım. İyi oyunlar!' };
    }

    return {
      text: 'Bunu tam yakalayamadım ama şu kategorilerden birini inceleyebilir veya "en ucuz", "kargo", "beden" gibi sorular sorabilirsin:',
      actions: [
        { label: 'Tüm Ürünler', onClick: () => { openCategory('Tüm Ürünler'); closeChat(); } },
        { label: 'Formalar', onClick: () => { openCategory('Formalar'); closeChat(); } },
      ],
    };
  };

  const openChat = () => {
    chatPanel.classList.add('open');
    chatToggle.setAttribute('aria-expanded', 'true');
    if (!chatInitialized) {
      chatInitialized = true;
      appendChatMsg('bot', 'Selam! S2G Esports mağaza asistanına hoş geldin. Hangi ürünü arıyorsun?');
    }
    setTimeout(() => chatInput.focus(), 180);
  };

  const closeChat = () => {
    chatPanel.classList.remove('open');
    chatToggle.setAttribute('aria-expanded', 'false');
  };

  const sendChatQuery = (text) => {
    const clean = text.trim();
    if (!clean) return;
    appendChatMsg('user', clean);
    chatInput.value = '';
    const typing = appendChatMsg('bot', 'Yazıyor...');
    setTimeout(() => {
      typing.remove();
      const reply = getBotReply(clean);
      appendChatMsg('bot', reply.text, reply.actions || []);
    }, 340);
  };

  chatToggle.addEventListener('click', () => {
    if (chatPanel.classList.contains('open')) closeChat();
    else openChat();
  });
  chatClose.addEventListener('click', closeChat);
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendChatQuery(chatInput.value);
  });
  document.querySelectorAll('[data-chat-q]').forEach((btn) => {
    btn.addEventListener('click', () => sendChatQuery(btn.dataset.chatQ));
  });

  // Entry Disclaimer Modal
  const disclaimerModal = document.getElementById('disclaimer-modal');
  const disclaimerAccept = document.getElementById('disclaimer-accept');
  if (disclaimerModal && disclaimerAccept) {
    let seen = false;
    try { seen = sessionStorage.getItem('s2g_disclaimer_ok') === '1'; } catch {}
    if (!seen) disclaimerModal.hidden = false;
    disclaimerAccept.addEventListener('click', () => {
      disclaimerModal.hidden = true;
      try { sessionStorage.setItem('s2g_disclaimer_ok', '1'); } catch {}
    });
  }
})();

