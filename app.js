// =============================================
//  INIABADI.COFFEE - App Logic
// =============================================

// ===== STATE =====
let cart = [];
let isCartOpen = false;

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // Close menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });
}


// ===== CUSTOM DROPDOWNS (SELECT FILTERS) =====
function setupDropdown(btnId, optionsId, filterCallback) {
  const btn = document.getElementById(btnId);
  const options = document.getElementById(optionsId);
  
  if (!btn || !options) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    // Close other dropdowns
    document.querySelectorAll('.select-options').forEach(opt => {
      if (opt !== options) opt.classList.remove('show');
    });
    options.classList.toggle('show');
  });

  options.querySelectorAll('.option').forEach(opt => {
    opt.addEventListener('click', () => {
      const val = opt.dataset.value;
      btn.innerHTML = `${opt.textContent} ▾`;
      options.classList.remove('show');
      filterCallback(val);
    });
  });
}

// Filter variables
let activeRegion = 'all';
let activeService = 'all';

function filterStores() {
  const cards = document.querySelectorAll('.store-card');
  cards.forEach(card => {
    const region = card.dataset.region;
    const service = card.dataset.service;
    
    const matchesRegion = activeRegion === 'all' || region === activeRegion;
    const matchesService = activeService === 'all' || service === activeService;
    
    if (matchesRegion && matchesService) {
      card.style.display = 'flex';
      card.style.animation = 'fadeIn 0.4s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

setupDropdown('locationFilterBtn', 'locationOptions', (val) => {
  activeRegion = val;
  filterStores();
});

setupDropdown('serviceFilterBtn', 'serviceOptions', (val) => {
  activeService = val;
  filterStores();
});

// Close dropdowns on window click
window.addEventListener('click', () => {
  document.querySelectorAll('.select-options').forEach(opt => {
    opt.classList.remove('show');
  });
});

// ===== INTERACTIVE CATALOG DATABASE =====
const catalogData = {
  mini_kst: {
    id: 'mini_kst',
    name: 'iniabadi Mini KST',
    tag: 'KOPI SUSU TETANGGA',
    price: 3000,
    img: 'golda_coffee.png',
    formula: 'Espresso + Creamy Milk + Sweet Aren Nectar',
    richness: 80,
    sweetness: 85,
    aroma: 90,
    ingredients: ['espresso', 'milk', 'creamer', 'sugar']
  },
  latte: {
    id: 'latte',
    name: 'iniabadi Latte',
    tag: 'CAFE LATTE',
    price: 3000,
    img: 'golda_latte.png',
    formula: 'Single Espresso + Creamy Fresh Milk + Light Sugar',
    richness: 65,
    sweetness: 75,
    aroma: 75,
    ingredients: ['espresso', 'milk', 'creamer']
  },
  cappuccino: {
    id: 'cappuccino',
    name: 'iniabadi Cappuccino',
    tag: 'CAPPUCCINO',
    price: 3000,
    img: 'golda_coffee.png',
    formula: 'Double Espresso + Premium Milk + Italian Recipe',
    richness: 90,
    sweetness: 70,
    aroma: 85,
    ingredients: ['espresso', 'milk', 'creamer', 'golda-recipe']
  },
  caramel: {
    id: 'caramel',
    name: 'iniabadi Caramel Macchiato',
    tag: 'CARAMEL MACCHIATO',
    price: 3000,
    img: 'golda_latte.png',
    formula: 'Espresso + Caramel Drizzle + Steamed Milk + Creamer',
    richness: 70,
    sweetness: 90,
    aroma: 80,
    ingredients: ['espresso', 'milk', 'creamer', 'sugar']
  },
  kst_nabati: {
    id: 'kst_nabati',
    name: 'iniabadi KST Nabati',
    tag: 'NABATI COFFEE',
    price: 3500,
    img: 'golda_coffee.png',
    formula: 'Espresso + Oat/Soy Nabati Milk + Low GI Sweetener',
    richness: 75,
    sweetness: 65,
    aroma: 80,
    ingredients: ['espresso', 'creamer', 'sugar']
  },
  mocha: {
    id: 'mocha',
    name: 'iniabadi Mocha',
    tag: 'COFFEE MOCHA',
    price: 3000,
    img: 'golda_mocha.png',
    formula: 'Espresso Shot + Premium Cocoa + Velvety Milk',
    richness: 80,
    sweetness: 80,
    aroma: 90,
    ingredients: ['espresso', 'milk', 'cocoa', 'creamer']
  },
  black_coffee: {
    id: 'black_coffee',
    name: 'iniabadi Black Coffee',
    tag: 'BLACK COFFEE',
    price: 2500,
    img: 'golda_mocha.png',
    formula: 'Double Espresso Shot + Hot Water (Clean & Bold)',
    richness: 95,
    sweetness: 10,
    aroma: 95,
    ingredients: ['espresso']
  },
  espresso: {
    id: 'espresso',
    name: 'iniabadi Espresso Shot',
    tag: 'ESPRESSO',
    price: 2000,
    img: 'golda_coffee.png',
    formula: 'Pure Concentrated Extra Strong Coffee Shot',
    richness: 100,
    sweetness: 0,
    aroma: 100,
    ingredients: ['espresso']
  },
  chocolate: {
    id: 'chocolate',
    name: 'iniabadi Chocolate',
    tag: 'CHOCOLATE',
    price: 3000,
    img: 'golda_mocha.png',
    formula: 'Rich Premium Cocoa + Fresh Milk + Aren Sweetener',
    richness: 75,
    sweetness: 80,
    aroma: 85,
    ingredients: ['milk', 'cocoa', 'creamer', 'sugar']
  },
  matcha: {
    id: 'matcha',
    name: 'iniabadi Matcha Latte',
    tag: 'MATCHA LATTE',
    price: 3500,
    img: 'golda_latte.png',
    formula: 'Japanese Uji Matcha Powder + Fresh Steamed Milk',
    richness: 70,
    sweetness: 75,
    aroma: 85,
    ingredients: ['milk', 'creamer', 'sugar']
  },
  donut: {
    id: 'donut',
    name: 'Donat Kampoeng',
    tag: 'TUKUDAPAN',
    price: 2000,
    img: 'polaroid_coffee1.png',
    formula: 'Classic Fluffy Doughnut with Powdered Sugar',
    richness: 40,
    sweetness: 80,
    aroma: 60,
    ingredients: ['sugar']
  },
  banana_bread: {
    id: 'banana_bread',
    name: 'Bolu Pisang Tetangga',
    tag: 'TUKUDAPAN',
    price: 2500,
    img: 'polaroid_coffee1.png',
    formula: 'Warm Sweet Banana Cake, Perfect for Coffee Pairing',
    richness: 50,
    sweetness: 75,
    aroma: 70,
    ingredients: ['sugar']
  }
};

let activeSelectedId = 'mini_kst';

function selectProduct(id) {
  const data = catalogData[id];
  if (!data) return;

  activeSelectedId = id;

  // 1. Highlight the active row
  document.querySelectorAll('.menu-item-row').forEach(row => {
    row.classList.toggle('active', row.dataset.id === id);
  });

  // 2. Animate and update image
  const imgEl = document.getElementById('activeProductImg');
  if (imgEl) {
    imgEl.classList.add('changing');
    setTimeout(() => {
      imgEl.src = data.img;
      imgEl.alt = data.name;
      imgEl.classList.remove('changing');
    }, 200);
  }

  // 3. Update labels & formula
  const tagEl = document.getElementById('activeProductTag');
  const formulaEl = document.getElementById('activeProductFormula');
  if (tagEl) tagEl.textContent = data.tag;
  if (formulaEl) formulaEl.textContent = data.formula;

  // 4. Update flavor profile bars
  const richEl = document.getElementById('barRichness');
  const sweetEl = document.getElementById('barSweetness');
  const aromaEl = document.getElementById('barAroma');
  if (richEl) richEl.style.width = `${data.richness}%`;
  if (sweetEl) sweetEl.style.width = `${data.sweetness}%`;
  if (aromaEl) aromaEl.style.width = `${data.aroma}%`;

  // 5. Highlight ingredient nodes
  document.querySelectorAll('.ingredient-node').forEach(node => {
    const ing = node.dataset.ing;
    node.classList.toggle('active', data.ingredients.includes(ing));
  });
}

function addSelectedToCart() {
  const data = catalogData[activeSelectedId];
  if (data) {
    addToCart(data.id, data.name, data.price, data.img);
  }
}

// ===== CATALOG CATEGORY TABS =====
const catalogTabs = document.querySelectorAll('.catalog-tab');
const menuItemRows = document.querySelectorAll('.menu-item-row');

catalogTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    catalogTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    
    const filterCat = tab.dataset.cat;
    let firstVisibleRow = null;
    
    menuItemRows.forEach(row => {
      const cat = row.dataset.cat;
      if (filterCat === 'all' || cat === filterCat) {
        row.style.display = 'flex';
        if (!firstVisibleRow) firstVisibleRow = row.dataset.id;
      } else {
        row.style.display = 'none';
      }
    });

    // Auto-select first item in the visible category
    if (firstVisibleRow) {
      selectProduct(firstVisibleRow);
    }
  });
});

// Trigger initial active tab click on page load
document.addEventListener('DOMContentLoaded', () => {
  const activeTab = document.querySelector('.catalog-tab.active');
  if (activeTab) {
    activeTab.click();
  }
});

// ===== FOOTER LOCATION SLIDER =====
const slides = document.querySelectorAll('.location-slide');
const prevBtn = document.getElementById('prevSlideBtn');
const nextBtn = document.getElementById('nextSlideBtn');
let currentSlide = 0;

function showSlide(index) {
  if (slides.length === 0) return;
  slides.forEach(slide => slide.classList.remove('active'));
  
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
}

// ===== SHOPPING CART =====
function toggleCart() {
  isCartOpen = !isCartOpen;
  const cartSidebar = document.getElementById('cartSidebar');
  const cartOverlay = document.getElementById('cartOverlay');

  cartSidebar.classList.toggle('active', isCartOpen);
  cartOverlay.classList.toggle('active', isCartOpen);
  document.body.style.overflow = isCartOpen ? 'hidden' : '';
}

document.getElementById('cartBtn').addEventListener('click', toggleCart);

function addToCart(id, name, price, img) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, name, price, img, qty: 1 });
  }

  updateCartUI();
  showToast(`🛒 ${name} ditambahkan ke keranjang!`);

  // Animate cart badge
  const cartBtn = document.getElementById('cartBtn');
  cartBtn.style.transform = 'scale(1.25)';
  setTimeout(() => cartBtn.style.transform = '', 300);
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // Update count badge
  const cartCount = document.getElementById('cartCount');
  if (cartCount) {
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
  }

  // Render items
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmpty = document.getElementById('cartEmpty');
  const cartFooter = document.getElementById('cartFooter');

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '';
    cartItemsEl.appendChild(cartEmpty);
    cartEmpty.style.display = 'flex';
    cartFooter.style.display = 'none';
  } else {
    cartEmpty.style.display = 'none';
    cartFooter.style.display = 'block';

    cartItemsEl.innerHTML = '';
    cart.forEach(item => {
      const itemEl = document.createElement('div');
      itemEl.className = 'cart-item';
      itemEl.innerHTML = `
        <img src="${item.img}" alt="${item.name}" class="cart-item-img" />
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.price * item.qty)}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)" aria-label="Kurang">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)" aria-label="Tambah">+</button>
          <button class="remove-btn" onclick="removeItem('${item.id}')" aria-label="Hapus">✕</button>
        </div>
      `;
      cartItemsEl.appendChild(itemEl);
    });
  }

  // Update summary
  document.getElementById('cartSubtotal').textContent = formatPrice(totalPrice);
  document.getElementById('cartTotal').textContent = formatPrice(totalPrice);
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeItem(id);
    return;
  }
  updateCartUI();
}

function removeItem(id) {
  cart = cart.filter(i => i.id !== id);
  updateCartUI();
  showToast('🗑️ Item dihapus dari keranjang');
}

function checkout() {
  if (cart.length === 0) return;

  const waPhone = '6285591506874';
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  // Build formatted order message
  let msg = '🛒 *PESANAN BARU — iniabadi.coffee*\n';
  msg += '─────────────────────\n';
  cart.forEach(item => {
    msg += `• ${item.name} x${item.qty}  →  ${formatPrice(item.price * item.qty)}\n`;
  });
  msg += '─────────────────────\n';
  msg += `💰 *TOTAL: ${formatPrice(totalPrice)}*\n\n`;
  msg += 'Terima kasih sudah memesan di iniabadi.coffee! ☕';

  const encodedMsg = encodeURIComponent(msg);
  const waUrl = `https://wa.me/${waPhone}?text=${encodedMsg}`;

  // Open WhatsApp in new tab
  window.open(waUrl, '_blank');

  // Clear cart & close
  showToast('✅ Pesanan dikirim ke WhatsApp iniabadi!');
  setTimeout(() => {
    cart = [];
    updateCartUI();
    toggleCart();
  }, 800);
}


// ===== TOAST =====
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

function formatPrice(price) {
  return 'Rp ' + price.toLocaleString('id-ID');
}

// ===== POLAROID ROTATION ENHANCEMENT =====
// Slightly shift polaroids dynamically on load for random organic look
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.polaroid-card');
  cards.forEach((card, index) => {
    const randomRotate = (Math.random() * 12 - 6).toFixed(1); // between -6 and +6 deg
    const currentTransform = window.getComputedStyle(card).getPropertyValue('transform');
    // only apply if on large screens (desktop)
    if (window.innerWidth > 1024) {
      card.style.transform = `rotate(${randomRotate}deg) translateY(${(index % 2 === 0 ? -10 : 5)}px)`;
    }
  });
});

// ===== FOOD SECTION =====
let activeFoodRow = null;
let activeFoodData = {
  img: 'roti_bakar_madu.png',
  desc: 'Roti panggang madu + mentega segar',
  tag: 'SARAPAN',
  name: 'Roti Bakar Madu',
  price: 12000,
  id: 'roti_bakar_madu'
};

function selectFood(rowEl) {
  // Deactivate previous
  document.querySelectorAll('.food-item-row').forEach(r => r.classList.remove('active-food-item'));
  rowEl.classList.add('active-food-item');

  // Read data from row attributes
  const img = rowEl.dataset.img;
  const desc = rowEl.dataset.desc;
  const tag = rowEl.dataset.tag;
  const name = rowEl.querySelector('.food-item-name').textContent;
  const priceText = rowEl.querySelector('.food-item-price').textContent;
  const price = parseInt(priceText.replace(/\D/g, ''));
  const id = rowEl.dataset.img.replace('.png', '');

  activeFoodData = { img, desc, tag, name, price, id };

  // Animate image switch
  const imgEl = document.getElementById('activeFoodImg');
  if (imgEl) {
    imgEl.classList.add('changing');
    setTimeout(() => {
      imgEl.src = img;
      imgEl.alt = name;
      imgEl.classList.remove('changing');
    }, 200);
  }

  // Update caption
  const tagEl = document.getElementById('activeFoodTag');
  const descEl = document.getElementById('activeFoodDesc');
  if (tagEl) tagEl.textContent = tag;
  if (descEl) descEl.textContent = desc;
}

function switchFoodTab(tabEl) {
  // Update active tab styling
  document.querySelectorAll('.food-tab').forEach(t => t.classList.remove('active'));
  tabEl.classList.add('active');

  const cat = tabEl.dataset.cat;

  // Show/hide rows
  let firstVisible = null;
  document.querySelectorAll('.food-item-row').forEach(row => {
    if (row.dataset.cat === cat) {
      row.classList.remove('hidden-food');
      if (!firstVisible) firstVisible = row;
    } else {
      row.classList.add('hidden-food');
    }
  });

  // Auto-select first visible item
  if (firstVisible) {
    selectFood(firstVisible);
  }
}

function addSelectedFoodToCart() {
  addToCart(activeFoodData.id, activeFoodData.name, activeFoodData.price, activeFoodData.img);
}

// Initialize food section on load
document.addEventListener('DOMContentLoaded', () => {
  // Trigger initial first tab
  const firstFoodTab = document.querySelector('.food-tab.active');
  if (firstFoodTab) {
    switchFoodTab(firstFoodTab);
  }
});
