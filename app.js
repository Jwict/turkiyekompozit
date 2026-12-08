// Authentic Türkiye Kompozit Product Catalog (TS 1478 EN 124)
const PRODUCTS = [
  {
    id: 'tkrk-400',
    code: 'TKRK-400',
    title: 'Kompozit Rögar Kapağı D400',
    category: 'Rögar Kapakları',
    loadClass: 'D400',
    loadText: 'D400 • 400 kN (40 Ton)',
    dimensions: 'Ø 860 mm Dış Çap',
    features: ['Manuel Kilit', 'EPDM Conta', 'Ağır Vasıta'],
    description: 'Şehir içi ana arterler ve ağır vasıta trafiği için TS 1478 EN 124 D400 sınıfında üretilmiş, manuel kilitlemeli ve kauçuk contalı yüksek mukavemetli kompozit rögar kapağı.',
    image: 'https://turkiyekompozit.com.tr/images/product/9706740797060-294-095141.png'
  },
  {
    id: 'tkrk-900',
    code: 'TKRK-900',
    title: 'Kompozit Rögar Kapağı 900×900 mm',
    category: 'Rögar Kapakları',
    loadClass: 'D400',
    loadText: 'D400 • 400 kN (40 Ton)',
    dimensions: '900 × 900 mm',
    features: ['Kare Çerçeveli', 'EPDM Conta', '40 Ton Test'],
    description: 'Geniş baca açıklıkları ve yüksek tonajlı endüstriyel yollar için tasarlanan 900×900 mm kare çerçeveli dairesel kapak.',
    image: 'https://turkiyekompozit.com.tr/images/product/7897151246898-750-110906.jpg'
  },
  {
    id: 'tkrk-860',
    code: 'TKRK-860',
    title: 'Kompozit Rögar Kapağı 860 mm',
    category: 'Rögar Kapakları',
    loadClass: 'B125',
    loadText: 'B125 • 125 kN (12.5 Ton)',
    dimensions: 'Ø 860 mm',
    features: ['Çalınma Riski Yok', 'Korozyonsuz', 'Kaymaz Yüzey'],
    description: 'Belediye altyapısı ve site içi yollar için kaymaz desenli, sessiz araç geçişi sağlayan dairesel kompozit menhol kapağı.',
    image: 'https://turkiyekompozit.com.tr/images/product/5405475944680-583-1484e3d924f9.jpg'
  },
  {
    id: 'tkrk-600',
    code: 'TKRK-600',
    title: 'Kompozit Rögar Kapağı 600×600 mm',
    category: 'Rögar Kapakları',
    loadClass: 'D400',
    loadText: 'D400 • 400 kN (40 Ton)',
    dimensions: '600 × 600 mm',
    features: ['Menteşeli Opsiyon', 'EPDM Conta', '40 Ton Test'],
    description: 'Standart 600 mm baca açıklıklarıyla tam uyumlu, pik döküme göre hafif ve darbe dayanımı yüksek D400 sınıfı kompozit kapak.',
    image: 'https://turkiyekompozit.com.tr/images/product/2645624892646-24-111013.jpg'
  },
  {
    id: 'tkkk-100',
    code: 'TKKK-100',
    title: 'Kompozit Kare Kapak 100×100 cm',
    category: 'Kare Kapaklar',
    loadClass: 'B125',
    loadText: 'B125 • 125 kN (12.5 Ton)',
    dimensions: '1000 × 1000 mm',
    features: ['Kare Çerçeveli', 'Metal Kulplu', 'Sızdırmaz'],
    description: 'TS 1478 EN 124 standardına uygun, kaldırım, otopark ve tesis altyapı odaları için geniş açıklıklı 100×100 cm kompozit kare kapak.',
    image: 'https://turkiyekompozit.com.tr/images/product/4878265639873-391-110737.jpg'
  },
  {
    id: 'tkkk-106',
    code: 'TKKK-106',
    title: 'Kompozit Kare Kapak 106×106 cm',
    category: 'Kare Kapaklar',
    loadClass: 'B125',
    loadText: 'B125 • 125 kN (12.5 Ton)',
    dimensions: '1060 × 1060 mm',
    features: ['Çift Kulp', 'Kilit Sistemli', 'Özel Logo'],
    description: 'Büyük vana odaları, trafo ve altyapı galerileri için korozyona tam dirençli 106×106 cm kompozit kare rögar kapağı.',
    image: 'https://turkiyekompozit.com.tr/images/slider/3666549479044-962-IMG-20240104-WA0009.jpg'
  },
  {
    id: 'tkbr-930',
    code: 'TKBR-930',
    title: 'Kompozit Benzinlik Rögar Kapağı 930×930',
    category: 'Sınır & Akaryakıt',
    loadClass: 'D400',
    loadText: 'D400 • 400 kN (40 Ton)',
    dimensions: '930 × 930 mm',
    features: ['Kıvılcım Çıkarmaz', 'Yakıt Sızdırmaz', 'Antistatik'],
    description: 'Akaryakıt istasyonu tanker dolum sahaları için özel üretilmiş; kıvılcım çıkarmayan, kimyasal ve yakıt buharına dirençli D400 ağır yük kapağı.',
    image: 'https://turkiyekompozit.com.tr/images/product/3220529670527-83-120910.jpg'
  },
  {
    id: 'tkyi-4560',
    code: 'TKYI-4560',
    title: 'Kompozit Yağmur Suyu Izgarası 45×60',
    category: 'Yağmur Suyu Izgaraları',
    loadClass: 'C250',
    loadText: 'C250 / D400 Seçenekli',
    dimensions: '450 × 600 mm',
    features: ['Yüksek Debi', 'Çalınmaya Son', 'Çerçeveli Takım'],
    description: 'Cadde bordür kenarları ve yağmur suyu deşarj hatları için çalınma riskini ortadan kaldıran yüksek su yutma kapasiteli kompozit ızgara.',
    image: 'https://turkiyekompozit.com.tr/images/slider/5586092828230-154-4560.jpg'
  },
  {
    id: 'tkyi-yuvarlak',
    code: 'TKYI-YVR',
    title: 'Yuvarlak Yağmur Suyu Izgarası',
    category: 'Yağmur Suyu Izgaraları',
    loadClass: 'C250',
    loadText: 'C250 • 250 kN (25 Ton)',
    dimensions: 'Dairesel Standart Baca',
    features: ['Takviyeli Kompozit', 'Tıkanma Önleyici', 'Hafif Montaj'],
    description: 'Dairesel yağmur suyu bacaları ve peyzaj drenaj hatları için darbe ve UV dayanımlı yuvarlak yağmur suyu ızgarası.',
    image: 'https://turkiyekompozit.com.tr/images/product/1680060387401-594-111126.jpg'
  },
  {
    id: 'tkai-800',
    code: 'TKAI-800',
    title: 'Ağaç Dibi Izgara 800×800 mm (4 Parçalı)',
    category: 'Ağaç Dibi Izgaraları',
    loadClass: 'A15',
    loadText: 'A15 • Yaya & Peyzaj Sınıfı',
    dimensions: '800 × 800 mm (4 Modül)',
    features: ['4 Parçalı Modüler', 'Kök Dostu', 'Peyzaj Renkli'],
    description: 'Belediye kaldırım ve park peyzajlarında ağaç köklerini koruyan, yaya takılmalarını önleyen ve kent estetiğine uyum sağlayan 4 parçalı kompozit ızgara.',
    image: 'https://turkiyekompozit.com.tr/images/product/7339688891633-656-153538.png'
  },
  {
    id: 'tkai-1000',
    code: 'TKAI-1000',
    title: 'Ağaç Dibi Izgara 1000×1000 mm (4 Parçalı)',
    category: 'Ağaç Dibi Izgaraları',
    loadClass: 'A15',
    loadText: 'A15 • Yaya & Peyzaj Sınıfı',
    dimensions: '1000 × 1000 mm (4 Modül)',
    features: ['UV Dayanımlı Renk', '4 Parçalı', 'Çürümez Yapı'],
    description: 'Geniş gövdeli kent ağaçları ve meydan düzenlemeleri için UV ışınlarına dayanıklı özel renk seçenekleriyle üretilen modüler ağaç altı ızgarası.',
    image: 'https://turkiyekompozit.com.tr/images/product/2835551253153-839-153428.png'
  },
  {
    id: 'tkai-600',
    code: 'TKAI-600',
    title: 'Ağaç Dibi Izgara 600×600 mm (2 / 4 Parçalı)',
    category: 'Ağaç Dibi Izgaraları',
    loadClass: 'A15',
    loadText: 'A15 / B125 Seçenekli',
    dimensions: '600 × 600 mm',
    features: ['Modüler Montaj', 'Su Geçirgen', 'Bakım İstemez'],
    description: 'Dar yaya kaldırımları ve yürüyüş yollarındaki ağaç dikim alanları için yağmur suyunu doğrudan köke ulaştıran kompozit ağaç dibi ızgarası.',
    image: 'https://turkiyekompozit.com.tr/images/product/2041804346574-624-153315.png'
  },
  {
    id: 'tkeo-65',
    code: 'TKEO-65',
    title: 'Kompozit Telekom Ek Odası (Tip 65)',
    category: 'Kompozit Ek Odalar',
    loadClass: 'B125',
    loadText: 'A15 / B125 Telekom Standart',
    dimensions: 'Tip 65 Modüler Gövde',
    features: ['Fiber Uyumlu', 'Yalıtkan Gövde', 'Hızlı Montaj'],
    description: 'Telekomünikasyon, fiber optik ve elektrik altyapı şebekelerinde beton menhol ihtiyacını ortadan kaldıran hafif ve yüksek mukavemetli Tip 65 kompozit ek odası.',
    image: 'https://turkiyekompozit.com.tr/images/product/9962309011961-321-152928.png'
  },
  {
    id: 'tkeo-25',
    code: 'TKEO-2525',
    title: 'Kompozit Ek Oda 25×25 (A15 Sınıfı)',
    category: 'Kompozit Ek Odalar',
    loadClass: 'A15',
    loadText: 'A15 • 15 kN (1.5 Ton)',
    dimensions: '250 × 250 mm (Tip 12 / 15)',
    features: ['Site Girişi', 'Sinyal Geçirgen', 'Kilitli Kapak'],
    description: 'Site içi fiber optik dağıtım noktaları, bahçe aydınlatma buatları ve bina bağlantı hatları için kompakt kompozit ek odası.',
    image: 'https://turkiyekompozit.com.tr/images/slider/1940953576064-428-PSX_20240104_162330.jpg'
  },
  {
    id: 'tkse-530',
    code: 'TKSE-530',
    title: 'Kompozit Sınır Elemanı (530 / 650 mm)',
    category: 'Sınır & Akaryakıt',
    loadClass: 'A15',
    loadText: 'Üstyapı & Yaya Güvenliği',
    dimensions: '530 mm / 650 mm / 770 mm',
    features: ['Darbe Emici', 'Paslanmaz', 'Boya Gerektirmez'],
    description: 'Kaldırım, bisiklet yolu ve otopark sınırlandırmalarında metal dubalar gibi paslanmayan, araç ve yaya güvenliğine uygun estetik kompozit sınır elemanı.',
    image: 'https://turkiyekompozit.com.tr/images/product/9063376923195-696-S%C4%B1n%C4%B1r%20Eleman%C4%B1%20(530%20mm).png'
  }
];

function buildFallbackSvg(product) {
  const code = product.code || 'TK';
  const dim = product.dimensions || '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="220" viewBox="0 0 320 220">
    <rect width="320" height="220" rx="10" fill="#F4F4F0"/>
    <circle cx="160" cy="100" r="56" fill="#FFFFFF" stroke="#0E0F11" stroke-width="2.5"/>
    <circle cx="160" cy="100" r="38" fill="none" stroke="#FF4D1C" stroke-width="2" stroke-dasharray="5 4"/>
    <text x="160" y="98" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="700" fill="#0E0F11">TÜRKİYE KOMPOZİT</text>
    <text x="160" y="114" text-anchor="middle" font-family="monospace" font-size="11" font-weight="600" fill="#FF4D1C">${code}</text>
    <text x="160" y="192" text-anchor="middle" font-family="sans-serif" font-size="11.5" fill="#575B62">${dim}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// Application State
let activeCategory = 'all';
let activeLoadClass = null;
let searchQuery = '';
let currentModalProduct = null;
let rfqList = [];
let currentSlideIndex = 0;
let slideIntervalId = null;
const SLIDE_DURATION_MS = 4800;

const productGridEl = document.getElementById('productGrid');
const emptyCatalogEl = document.getElementById('emptyCatalogState');
const searchInputEl = document.getElementById('productSearchInput');
const activeLoadBarEl = document.getElementById('activeLoadFilterBar');
const activeLoadTextEl = document.getElementById('activeLoadFilterText');
const rfqCountBadgeEl = document.getElementById('rfqCountBadge');
const toastBannerEl = document.getElementById('toastBanner');

function showToast(msg) {
  toastBannerEl.textContent = msg;
  toastBannerEl.hidden = false;
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastBannerEl.hidden = true;
  }, 2800);
}

// Kinetic Hero Background Slideshow (5 3D CGI Composites, Auto-Advance)
function setHeroSlide(idx) {
  const slides = document.querySelectorAll('.hero-bg-slide');
  if (!slides.length) return;

  currentSlideIndex = (idx + slides.length) % slides.length;
  slides.forEach((slide, sIdx) => {
    slide.classList.toggle('active', sIdx === currentSlideIndex);
  });
}

function startSlideshowTimer() {
  clearInterval(slideIntervalId);
  slideIntervalId = setInterval(() => {
    setHeroSlide(currentSlideIndex + 1);
  }, SLIDE_DURATION_MS);
}

// Product Catalog Rendering
function renderProducts() {
  const q = searchQuery.trim().toLocaleLowerCase('tr-TR');
  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchLoad = !activeLoadClass || p.loadClass === activeLoadClass || p.loadText.includes(activeLoadClass);
    const haystack = `${p.title} ${p.code} ${p.dimensions} ${p.category} ${p.loadClass} ${p.features.join(' ')}`.toLocaleLowerCase('tr-TR');
    const matchSearch = !q || haystack.includes(q);
    return matchCat && matchLoad && matchSearch;
  });

  if (activeLoadClass) {
    activeLoadBarEl.hidden = false;
    activeLoadTextEl.textContent = `SINIF: ${activeLoadClass}`;
  } else {
    activeLoadBarEl.hidden = true;
  }

  document.querySelectorAll('.load-strip-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.loadFilter === activeLoadClass);
  });

  productGridEl.innerHTML = '';

  if (filtered.length === 0) {
    emptyCatalogEl.hidden = false;
    return;
  }
  emptyCatalogEl.hidden = true;

  filtered.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'archive-card';

    card.innerHTML = `
      <div class="ac-top">
        <span class="mono-badge">${p.code}</span>
        <span class="load-tag load-${p.loadClass}">${p.loadClass}</span>
      </div>
      <div class="ac-img-box" data-open-detail="${p.id}" title="Teknik detayları görüntüle">
        <img src="${p.image}" alt="${p.title}" loading="lazy" referrerpolicy="no-referrer" />
      </div>
      <span class="ac-cat">${p.category}</span>
      <h3 class="ac-title">${p.title}</h3>
      <div class="ac-specs">
        <span class="ac-chip">${p.dimensions}</span>
        ${p.features.slice(0, 2).map((f) => `<span class="ac-chip">${f}</span>`).join('')}
      </div>
      <div class="ac-actions">
        <button type="button" class="btn-ac-detail" data-open-detail="${p.id}">Teknik Detay</button>
        <button type="button" class="btn-ac-rfq" data-add-rfq="${p.id}">+ Teklif Ekle</button>
      </div>
    `;

    const img = card.querySelector('img');
    img.onerror = () => {
      img.onerror = null;
      img.src = buildFallbackSvg(p);
    };

    productGridEl.appendChild(card);
  });
}

function openProductModal(product) {
  currentModalProduct = product;
  const modalImg = document.getElementById('modalProdImg');
  modalImg.onerror = () => {
    modalImg.onerror = null;
    modalImg.src = buildFallbackSvg(product);
  };
  modalImg.src = product.image;
  modalImg.alt = product.title;

  document.getElementById('modalProdCode').textContent = product.code;
  const loadBadge = document.getElementById('modalProdLoad');
  loadBadge.textContent = product.loadText;
  loadBadge.className = `load-tag load-${product.loadClass}`;

  document.getElementById('modalProdTitle').textContent = product.title;
  document.getElementById('modalProdDesc').textContent = product.description;
  document.getElementById('modalSpecCat').textContent = product.category;
  document.getElementById('modalSpecDim').textContent = product.dimensions;
  document.getElementById('modalSpecLoad').textContent = product.loadText;
  document.getElementById('modalSpecFeat').textContent = product.features.join(' • ');
  document.getElementById('modalQtyInput').value = 10;

  const waText = encodeURIComponent(
    `Merhaba Türkiye Kompozit, ${product.title} (${product.code}) ürününüz için fiyat teklifi rica ediyorum.`
  );
  document.getElementById('modalWhatsappLink').href = `https://wa.me/905334016037?text=${waText}`;

  document.getElementById('productModalBackdrop').hidden = false;
}

function closeProductModal() {
  document.getElementById('productModalBackdrop').hidden = true;
}

function updateRfqBadge() {
  rfqCountBadgeEl.textContent = `[${rfqList.length}]`;
}

function addToRfq(product, qty = 10) {
  const existing = rfqList.find((item) => item.product.id === product.id);
  if (existing) {
    existing.qty += qty;
  } else {
    rfqList.push({ product, qty });
  }
  updateRfqBadge();
  renderRfqDrawerItems();
  showToast(`"${product.title}" teklif listesine eklendi.`);
}

function renderRfqDrawerItems() {
  const container = document.getElementById('rfqItemsContainer');
  container.innerHTML = '';

  if (rfqList.length === 0) {
    container.innerHTML = `
      <div class="rfq-empty-box">
        Teklif listeniz şu an boş. Katalogdan ürün ekleyebilir veya doğrudan form üzerinden talebinizi gönderebilirsiniz.
      </div>
    `;
    return;
  }

  rfqList.forEach((entry, index) => {
    const row = document.createElement('div');
    row.className = 'rfq-item-row';
    row.innerHTML = `
      <div>
        <span class="rfq-item-title">${entry.product.title}</span>
        <span class="rfq-item-meta">${entry.product.code} · ${entry.product.loadClass}</span>
      </div>
      <div class="rfq-item-controls">
        <input type="number" min="1" value="${entry.qty}" class="rfq-qty-input" data-rfq-qty-idx="${index}" aria-label="Adet" />
        <button type="button" class="rfq-remove-btn" data-rfq-remove-idx="${index}" title="Kaldır">&times;</button>
      </div>
    `;
    container.appendChild(row);
  });
}

function openRfqDrawer() {
  renderRfqDrawerItems();
  document.getElementById('rfqDrawerBackdrop').hidden = false;
}

function closeRfqDrawer() {
  document.getElementById('rfqDrawerBackdrop').hidden = true;
}

function formatRfqWhatsappUrl(name, phone, city) {
  const itemsLines = rfqList.length
    ? rfqList.map((i) => `- ${i.product.title} (${i.product.code}): ${i.qty} Adet`).join('\n')
    : '- Genel Proje Fiyat Talebi';

  const msg = `Merhaba Türkiye Kompozit,\nAşağıdaki ürünler için fiyat teklifi talep ediyorum:\n\n${itemsLines}\n\nİletişim: ${name || '-'} (${phone || '-'})\nSevkiyat / Not: ${city || '-'}`;
  return `https://wa.me/905334016037?text=${encodeURIComponent(msg)}`;
}

document.addEventListener('DOMContentLoaded', () => {
  setHeroSlide(0);
  startSlideshowTimer();
  renderProducts();
  updateRfqBadge();

  document.querySelectorAll('.load-strip-card').forEach((card) => {
    card.addEventListener('click', () => {
      const selected = card.dataset.loadFilter;
      activeLoadClass = activeLoadClass === selected ? null : selected;
      renderProducts();
      document.getElementById('urunler').scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.getElementById('clearLoadFilterBtn').addEventListener('click', () => {
    activeLoadClass = null;
    renderProducts();
  });

  document.querySelectorAll('.cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      document.querySelectorAll('.cat-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderProducts();
    });
  });

  document.querySelectorAll('[data-footer-cat], [data-jump-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetCat = link.dataset.footerCat || link.dataset.jumpCat;
      activeCategory = targetCat;
      activeLoadClass = null;
      document.querySelectorAll('.cat-pill').forEach((b) => {
        b.classList.toggle('active', b.dataset.category === targetCat);
      });
      renderProducts();
    });
  });

  searchInputEl.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderProducts();
  });

  document.getElementById('resetCatalogFiltersBtn').addEventListener('click', () => {
    activeCategory = 'all';
    activeLoadClass = null;
    searchQuery = '';
    searchInputEl.value = '';
    document.querySelectorAll('.cat-pill').forEach((b) => b.classList.toggle('active', b.dataset.category === 'all'));
    renderProducts();
  });

  productGridEl.addEventListener('click', (e) => {
    const detailTrigger = e.target.closest('[data-open-detail]');
    if (detailTrigger) {
      const prod = PRODUCTS.find((p) => p.id === detailTrigger.dataset.openDetail);
      if (prod) openProductModal(prod);
      return;
    }

    const rfqTrigger = e.target.closest('[data-add-rfq]');
    if (rfqTrigger) {
      const prod = PRODUCTS.find((p) => p.id === rfqTrigger.dataset.addRfq);
      if (prod) addToRfq(prod, 10);
    }
  });

  document.getElementById('closeProductModalBtn').addEventListener('click', closeProductModal);
  document.getElementById('productModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'productModalBackdrop') closeProductModal();
  });

  const qtyInput = document.getElementById('modalQtyInput');
  document.getElementById('modalQtyMinus').addEventListener('click', () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 5);
  });
  document.getElementById('modalQtyPlus').addEventListener('click', () => {
    qtyInput.value = Number(qtyInput.value) + 5;
  });

  document.getElementById('modalAddRfqBtn').addEventListener('click', () => {
    if (currentModalProduct) {
      addToRfq(currentModalProduct, Math.max(1, Number(qtyInput.value) || 1));
      closeProductModal();
    }
  });

  ['rfqToggleBtn', 'openRfqHeaderBtn', 'heroQuoteBtn', 'mobileRfqBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', () => {
        document.getElementById('mobileNavPanel').hidden = true;
        openRfqDrawer();
      });
    }
  });

  document.getElementById('closeRfqDrawerBtn').addEventListener('click', closeRfqDrawer);
  document.getElementById('rfqDrawerBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'rfqDrawerBackdrop') closeRfqDrawer();
  });

  document.getElementById('rfqItemsContainer').addEventListener('input', (e) => {
    const idx = e.target.dataset.rfqQtyIdx;
    if (idx !== undefined && rfqList[idx]) {
      rfqList[idx].qty = Math.max(1, Number(e.target.value) || 1);
    }
  });

  document.getElementById('rfqItemsContainer').addEventListener('click', (e) => {
    const removeIdx = e.target.dataset.rfqRemoveIdx;
    if (removeIdx !== undefined) {
      rfqList.splice(Number(removeIdx), 1);
      updateRfqBadge();
      renderRfqDrawerItems();
    }
  });

  document.getElementById('rfqSubmitForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('rfqFormFeedback');
    feedback.hidden = false;
    feedback.textContent = 'Teklif talebiniz kaydedildi. Satış mühendislerimiz en kısa sürede sizinle iletişime geçecektir.';
  });

  document.getElementById('rfqWhatsappBtn').addEventListener('click', () => {
    const name = document.getElementById('rfqCustomerName').value.trim();
    const phone = document.getElementById('rfqCustomerPhone').value.trim();
    const city = document.getElementById('rfqCustomerCity').value.trim();
    window.open(formatRfqWhatsappUrl(name, phone, city), '_blank', 'noopener');
  });

  document.getElementById('inlineContactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fb = document.getElementById('cfFeedback');
    fb.hidden = false;
    fb.textContent = 'Talebiniz alındı! Hızlı destek için 0212 671 20 31 veya WhatsApp hattımızdan da ulaşabilirsiniz.';
  });

  document.getElementById('cfWhatsappSendBtn').addEventListener('click', () => {
    const name = document.getElementById('cfName').value.trim();
    const comp = document.getElementById('cfCompany').value.trim();
    const phone = document.getElementById('cfPhone').value.trim();
    const cat = document.getElementById('cfCategory').value;
    const msgText = document.getElementById('cfMessage').value.trim();
    const text = `Merhaba Türkiye Kompozit,\nProje Teklif Talebi:\nAd/Kurum: ${name} ${comp ? '(' + comp + ')' : ''}\nTel: ${phone}\nÜrün Grubu: ${cat}\nDetay: ${msgText}`;
    window.open(`https://wa.me/905334016037?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  });

  const catalogModal = document.getElementById('catalogModalBackdrop');
  ['headerCatalogBtn', 'footerCatalogBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => { catalogModal.hidden = false; });
  });
  document.getElementById('closeCatalogModalBtn').addEventListener('click', () => { catalogModal.hidden = true; });
  catalogModal.addEventListener('click', (e) => {
    if (e.target.id === 'catalogModalBackdrop') catalogModal.hidden = true;
  });

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobilePanel = document.getElementById('mobileNavPanel');
  mobileBtn.addEventListener('click', () => {
    mobilePanel.hidden = !mobilePanel.hidden;
  });
  mobilePanel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobilePanel.hidden = true;
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeRfqDrawer();
      catalogModal.hidden = true;
    }
  });
});
