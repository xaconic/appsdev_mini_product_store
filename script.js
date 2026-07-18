const products = [
  {
    id: 1,
    name: 'Ryzen 7 7800X3D',
    brand: 'AMD',
    category: 'Processors',
    price: 27995,
    image: 'https://tpucdn.com/cpu-specs/images/chips/3022-front.jpg',
    description: 'High-end gaming processor with 3D V-Cache for elite performance.',
    inStock: true,
    badge: 'Best Seller'
  },
  {
    id: 2,
    name: 'Core i7-14700K',
    brand: 'Intel',
    category: 'Processors',
    price: 18995,
    image: 'https://www.makotekcomputers.com/cdn/shop/files/INTEL-BX8071514700-CORE-I7-14700-20-CORES-8-P-CORES-12-E-CORES-28-THREADS-5_4-GHZ-4_2-GHZ-65W-33-MB-CACHE-LGA-1700-BOX-TYPE-DESKTOP-12-MONTHS-WARRANTY-PROCESSOR.webp?v=1715821762&width=535',
    description: 'Fast hybrid architecture built for multitasking and modern gaming.',
    inStock: true,
    badge: 'New'
  },
  {
    id: 3,
    name: 'GeForce RTX 4070 Super',
    brand: 'NVIDIA',
    category: 'Graphics Cards',
    price: 34995,
    image: 'https://www.nvidia.com/content/dam/en-zz/Solutions/geforce/graphic-cards/40-series/rtx-4070-4070ti/geforce-rtx-4070-super-og-1200x630.jpg',
    description: 'Excellent 1440p and 4K graphics performance with AI-enhanced features.',
    inStock: true,
    badge: 'Hot Deal'
  },
  {
    id: 4,
    name: 'Radeon RX 7700 XT',
    brand: 'AMD',
    category: 'Graphics Cards',
    price: 23995,
    image: 'https://netcodex.ph/wp-content/uploads/2024/09/Sapphire-NITRO-AMD-Radeon-RX-7700-XT-12GB-Graphics-Card-5.jpg',
    description: 'Great value graphics card for smooth 1440p gaming and content work.',
    inStock: false,
    badge: 'Sale'
  },
  {
    id: 5,
    name: 'B650 WiFi Motherboard',
    brand: 'MSI',
    category: 'Motherboards',
    price: 13995,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD0ZRMqc5ZRSjWsZi-WoMufdJVOqUbSaTIIXuwSsHaG234x5Ari0MGu7m2&s=10',
    description: 'Modern AM5 board with Wi-Fi 6 and robust power delivery.',
    inStock: true,
    badge: 'New'
  },
  {
    id: 6,
    name: 'DDR5 32GB RAM Kit',
    brand: 'Corsair',
    category: 'RAM',
    price: 8995,
    image: 'https://owp.klarna.com/product/3005915744/Corsair-Vengeance-RGB-Black-DDR5-5600MHz-2x16GB-%28CMH32GX5M2B5600C40K%29.jpg',
    description: 'Fast DDR5 memory for high-end gaming and productivity.',
    inStock: true,
    badge: 'Best Seller'
  },
  {
    id: 7,
    name: '1TB NVMe SSD',
    brand: 'Samsung',
    category: 'SSDs',
    price: 4995,
    image: 'https://bermorzone.com.ph/wp-content/uploads/2019/06/81ZWWtwWf6L._SL1500_-600x400.jpg',
    description: 'Fast PCIe NVMe storage with excellent durability and responsiveness.',
    inStock: true,
    badge: 'Sale'
  },
  {
    id: 8,
    name: '850W Gold PSU',
    brand: 'be quiet!',
    category: 'Power Supplies',
    price: 7995,
    image: 'https://ccimg1.canadacomputers.com/Products/800x800/93/1497/266815/65662.jpg',
    description: 'Reliable power supply with silent operation and efficient cooling.',
    inStock: true,
    badge: 'New'
  },
  {
    id: 9,
    name: '240mm Liquid Cooler',
    brand: 'NZXT',
    category: 'CPU Coolers',
    price: 5995,
    image: 'https://static3.webx.pk/files/72653/Images/1-72653-2012347-110324053900738.jpg',
    description: 'Quiet and efficient cooling for high-TDP processors.',
    inStock: true,
    badge: 'Best Seller'
  },
  {
    id: 10,
    name: 'RGB Mid Tower Case',
    brand: 'Lian Li',
    category: 'PC Cases',
    price: 6995,
    image: 'https://cdn.raiq.dev/j7wKEkmGIW.webp',
    description: 'Premium airflow and tempered glass for a clean modern build.',
    inStock: true,
    badge: 'New'
  },
  {
    id: 11,
    name: '120mm PWM Case Fan',
    brand: 'ARCTIC',
    category: 'Case Fans',
    price: 1495,
    image: 'https://gameone.ph/media/catalog/product/mpiowebpcache/d378a0f20f83637cdb1392af8dc032a2/t/h/thermalright-tl-m12-case-fan-1.webp',
    description: 'Low-noise fan with excellent airflow for balanced cooling.',
    inStock: true,
    badge: 'Sale'
  },
  {
    id: 12,
    name: '27" 4K Monitor',
    brand: 'Dell',
    category: 'Monitors',
    price: 19995,
    image: 'https://i0.wp.com/www.xbsasia.ph/wp-content/uploads/2022/07/dell-u-27-.png?fit=1049%2C572&ssl=1',
    description: 'Immersive display with excellent color accuracy for creators and gamers.',
    inStock: true,
    badge: 'Best Seller'
  }
];

let activeCategory = 'All';
let searchTerm = '';
let sortOrder = 'default';
let cart = [];
let selectedProduct = null;
let checkoutQuantity = 1;
let activeBuyNowTrigger = null;

const productGrid = document.getElementById('product-grid');
const categoryFilters = document.getElementById('category-filters');
const searchInput = document.getElementById('search-input');
const sortSelect = document.getElementById('sort-select');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.getElementById('cart-count');
const cartSidebar = document.getElementById('cart-sidebar');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const clearCartButton = document.getElementById('clear-cart');
const toast = document.getElementById('toast');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const buyNowModal = document.getElementById('buy-now-modal');
const buyNowModalBody = document.getElementById('buy-now-modal-body');
const closeBuyNowModal = document.getElementById('close-buy-now-modal');
const summaryModal = document.getElementById('summary-modal');
const summaryModalBody = document.getElementById('summary-modal-body');
const closeSummaryModal = document.getElementById('close-summary-modal');
const backToTop = document.getElementById('back-to-top');
const loadingScreen = document.getElementById('loading-screen');
const progressBar = document.getElementById('scroll-progress');
const heroCartBtn = document.getElementById('hero-cart-btn');

function renderCategories() {
  const categories = ['All', ...new Set(products.map(product => product.category))];
  categoryFilters.innerHTML = '';

  for (let i = 0; i < categories.length; i += 1) {
    const button = document.createElement('button');
    button.className = 'filter-btn';
    if (categories[i] === activeCategory) {
      button.classList.add('active');
    }
    button.textContent = categories[i];
    button.addEventListener('click', () => {
      activeCategory = categories[i];
      renderProducts();
      renderCategories();
    });
    categoryFilters.appendChild(button);
  }
}

function getFilteredProducts() {
  let filtered = products;

  if (activeCategory !== 'All') {
    filtered = filtered.filter(product => product.category === activeCategory);
  }

  if (searchTerm) {
    filtered = filtered.filter(product => product.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }

  if (sortOrder === 'low') {
    filtered = filtered.slice().sort((a, b) => a.price - b.price);
  } else if (sortOrder === 'high') {
    filtered = filtered.slice().sort((a, b) => b.price - a.price);
  }

  return filtered;
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();
  productGrid.innerHTML = '';

  if (filteredProducts.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'cart-empty';
    emptyState.textContent = 'No products found.';
    productGrid.appendChild(emptyState);
    return;
  }

  for (let i = 0; i < filteredProducts.length; i += 1) {
    const product = filteredProducts[i];
    const card = document.createElement('article');
    card.className = 'product-card';

    card.innerHTML = `
      <div class="product-image-shell">
        <img class="product-image" src="${product.image}" alt="${product.name}" />
      </div>
      <span class="product-badge">${product.badge}</span>
      <div class="product-meta">
        <span>${product.brand}</span>
        <span>${product.category}</span>
      </div>
      <h3>${product.name}</h3>
      <p class="product-description">${product.description}</p>
      <div class="price-row">
        <span class="price">₱${product.price.toLocaleString()}</span>
        <span>${product.inStock ? 'In Stock' : 'Out of Stock'}</span>
      </div>
      <div class="card-actions">
        <button class="quick-view-btn" data-id="${product.id}">Quick View</button>
        <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
        <button class="btn buy-now-btn" data-id="${product.id}">🛍 Buy Now</button>
      </div>
    `;

    productGrid.appendChild(card);
  }

  const addButtons = document.querySelectorAll('.add-to-cart-btn');
  addButtons.forEach(button => {
    button.addEventListener('click', () => addToCart(Number(button.dataset.id)));
  });

  const quickViewButtons = document.querySelectorAll('.quick-view-btn');
  quickViewButtons.forEach(button => {
    button.addEventListener('click', () => openModal(Number(button.dataset.id)));
  });

  const buyNowButtons = document.querySelectorAll('.buy-now-btn');
  buyNowButtons.forEach(button => {
    button.addEventListener('click', () => openBuyNowModal(Number(button.dataset.id), button));
  });
}

function addToCart(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showToast(`${product.name} added to cart`);
}

function renderCart() {
  cartItems.innerHTML = '';

  if (cart.length === 0) {
    const emptyState = document.createElement('p');
    emptyState.className = 'cart-empty';
    emptyState.textContent = 'Your cart is empty.';
    cartItems.appendChild(emptyState);
    updateCartSummary();
    return;
  }

  cart.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';

    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <strong>${item.name}</strong>
        <p>Qty: ${item.quantity}</p>
        <p>₱${(item.price * item.quantity).toLocaleString()}</p>
      </div>
      <button data-id="${item.id}">✕</button>
    `;

    cartItems.appendChild(cartItem);
  });

  const removeButtons = document.querySelectorAll('.cart-item button');
  removeButtons.forEach(button => {
    button.addEventListener('click', () => removeFromCart(Number(button.dataset.id)));
  });

  updateCartSummary();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
}

function updateCartSummary() {
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;
  });

  cartCount.textContent = count;
  cartTotal.textContent = `₱${total.toLocaleString()}`;
}

function clearCart() {
  cart = [];
  renderCart();
}

function showToast(message) {
  toast.innerHTML = `<span>${message}</span>`;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
}

function openModal(productId) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  modalBody.innerHTML = `
    <img class="product-image" src="${product.image}" alt="${product.name}" />
    <h3>${product.name}</h3>
    <p class="product-meta">${product.brand} • ${product.category}</p>
    <p>${product.description}</p>
    <div class="price-row">
      <strong>₱${product.price.toLocaleString()}</strong>
      <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
    </div>
  `;
  modal.classList.remove('hidden');

  const addButton = modalBody.querySelector('.add-to-cart-btn');
  addButton.addEventListener('click', () => addToCart(product.id));
}

function openBuyNowModal(productId, triggerButton = null) {
  const product = products.find(item => item.id === productId);
  if (!product) return;

  selectedProduct = product;
  checkoutQuantity = 1;
  activeBuyNowTrigger = triggerButton;
  renderCheckoutModal(product);
  buyNowModal.classList.remove('hidden');

  setTimeout(() => {
    const firstField = buyNowModalBody.querySelector('input[name="fullName"]');
    if (firstField) {
      firstField.focus();
    }
  }, 50);
}

function renderCheckoutModal(product) {
  buyNowModalBody.innerHTML = `
    <div class="checkout-layout">
      <div class="checkout-product-panel">
        <div class="checkout-image-shell">
          <img src="${product.image}" alt="${product.name}" />
        </div>
        <p class="eyebrow">Fast checkout</p>
        <h3>${product.name}</h3>
        <p>${product.brand} • ${product.category}</p>
        <div class="checkout-price-row">
          <strong>₱${product.price.toLocaleString()}</strong>
          <span>${product.inStock ? 'In Stock' : 'Out of Stock'}</span>
        </div>
        <div class="checkout-total-row">
          <span>Quantity</span>
          <div class="quantity-control">
            <button type="button" class="qty-btn" data-action="decrease">−</button>
            <span id="checkout-quantity">1</span>
            <button type="button" class="qty-btn" data-action="increase">+</button>
          </div>
        </div>
        <div class="checkout-total-row">
          <span>Order Total</span>
          <strong id="checkout-total">₱${product.price.toLocaleString()}</strong>
        </div>
      </div>
      <div class="checkout-form-panel">
        <p class="eyebrow">Customer details</p>
        <form id="checkout-form" class="checkout-form">
          <div class="checkout-field">
            <label for="full-name">Full Name</label>
            <input id="full-name" name="fullName" type="text" />
            <p class="field-error" data-error-for="fullName"></p>
          </div>
          <div class="checkout-field">
            <label for="email-address">Email Address</label>
            <input id="email-address" name="email" type="email" />
            <p class="field-error" data-error-for="email"></p>
          </div>
          <div class="checkout-field">
            <label for="phone-number">Phone Number</label>
            <input id="phone-number" name="phone" type="tel" />
            <p class="field-error" data-error-for="phone"></p>
          </div>
          <div class="checkout-field">
            <label for="shipping-address">Shipping Address</label>
            <textarea id="shipping-address" name="address" rows="3"></textarea>
            <p class="field-error" data-error-for="address"></p>
          </div>
          <div class="checkout-field">
            <label for="payment-method">Payment Method</label>
            <select id="payment-method" name="paymentMethod">
              <option value="">Select payment method</option>
              <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
              <option value="GCash">GCash</option>
              <option value="Maya">Maya</option>
              <option value="Credit/Debit Card">Credit/Debit Card</option>
            </select>
            <p class="field-error" data-error-for="paymentMethod"></p>
          </div>
          <button type="submit" class="btn btn-primary">Confirm Purchase</button>
        </form>
      </div>
    </div>
  `;

  const form = buyNowModalBody.querySelector('#checkout-form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    confirmPurchase();
  });

  const qtyButtons = buyNowModalBody.querySelectorAll('.qty-btn');
  qtyButtons.forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.action === 'increase') {
        checkoutQuantity += 1;
      } else if (checkoutQuantity > 1) {
        checkoutQuantity -= 1;
      }
      updateOrderTotal();
    });
  });

  updateOrderTotal();
}

function updateOrderTotal() {
  if (!selectedProduct) return;

  const quantityElement = buyNowModalBody.querySelector('#checkout-quantity');
  const totalElement = buyNowModalBody.querySelector('#checkout-total');

  if (quantityElement && totalElement) {
    quantityElement.textContent = checkoutQuantity;
    totalElement.textContent = `₱${(selectedProduct.price * checkoutQuantity).toLocaleString()}`;
  }
}

function validateCheckoutForm() {
  const form = buyNowModalBody.querySelector('#checkout-form');
  if (!form) return false;

  const fields = [
    { name: 'fullName', errorKey: 'fullName', message: 'Please enter your full name.' },
    { name: 'email', errorKey: 'email', message: 'Please enter a valid email address.' },
    { name: 'phone', errorKey: 'phone', message: 'Please enter your phone number.' },
    { name: 'address', errorKey: 'address', message: 'Please enter your shipping address.' },
    { name: 'paymentMethod', errorKey: 'paymentMethod', message: 'Please select a payment method.' }
  ];

  let isValid = true;

  fields.forEach(field => {
    const input = form.querySelector(`[name="${field.name}"]`);
    const errorElement = form.querySelector(`[data-error-for="${field.errorKey}"]`);
    const value = input ? input.value.trim() : '';

    if (!value) {
      input.classList.add('invalid');
      errorElement.textContent = field.message;
      isValid = false;
      return;
    }

    if (field.name === 'email') {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        input.classList.add('invalid');
        errorElement.textContent = field.message;
        isValid = false;
        return;
      }
    }

    input.classList.remove('invalid');
    errorElement.textContent = '';
  });

  return isValid;
}

function generateOrderNumber() {
  return `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
}

function confirmPurchase() {
  if (!validateCheckoutForm()) {
    return;
  }

  if (!selectedProduct) return;

  const form = buyNowModalBody.querySelector('#checkout-form');
  const formData = new FormData(form);
  const paymentMethod = formData.get('paymentMethod');
  const customerName = formData.get('fullName');
  const shippingAddress = formData.get('address');

  const orderData = {
    orderNumber: generateOrderNumber(),
    customerName,
    productName: selectedProduct.name,
    quantity: checkoutQuantity,
    totalAmount: selectedProduct.price * checkoutQuantity,
    paymentMethod,
    shippingAddress,
    date: new Date().toLocaleString()
  };

  buyNowModal.classList.add('hidden');
  resetCheckoutForm();
  showPurchaseSummary(orderData);
  showToast('✅ Thank you for your purchase!');
}

function showPurchaseSummary(orderData) {
  summaryModalBody.innerHTML = `
    <div class="summary-card">
      <p class="eyebrow">Purchase confirmed</p>
      <h3>Order #${orderData.orderNumber}</h3>
      <ul class="summary-list">
        <li><span>Customer</span><strong>${orderData.customerName}</strong></li>
        <li><span>Product</span><strong>${orderData.productName}</strong></li>
        <li><span>Quantity</span><strong>${orderData.quantity}</strong></li>
        <li><span>Total</span><strong>₱${orderData.totalAmount.toLocaleString()}</strong></li>
        <li><span>Payment</span><strong>${orderData.paymentMethod}</strong></li>
        <li><span>Address</span><strong>${orderData.shippingAddress}</strong></li>
        <li><span>Date</span><strong>${orderData.date}</strong></li>
      </ul>
    </div>
  `;
  summaryModal.classList.remove('hidden');
}

function resetCheckoutForm() {
  checkoutQuantity = 1;
  if (buyNowModalBody.querySelector('#checkout-form')) {
    buyNowModalBody.querySelector('#checkout-form').reset();
    buyNowModalBody.querySelectorAll('.field-error').forEach(error => {
      error.textContent = '';
    });
    buyNowModalBody.querySelectorAll('.invalid').forEach(input => {
      input.classList.remove('invalid');
    });
  }
  updateOrderTotal();
}

function closeModalView() {
  modal.classList.add('hidden');
}

function closeBuyNowModalView() {
  buyNowModal.classList.add('hidden');
  resetCheckoutForm();
  if (activeBuyNowTrigger) {
    activeBuyNowTrigger.focus();
  }
  activeBuyNowTrigger = null;
}

function closeSummaryModalView() {
  summaryModal.classList.add('hidden');
}

function toggleCart() {
  cartSidebar.classList.toggle('open');
}

function setupScrollEffects() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / maxScroll) * 100;
    progressBar.style.width = `${progress}%`;

    if (scrollTop > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }

    sections.forEach(section => {
      const offset = section.offsetTop - 120;
      if (scrollTop >= offset) {
        const id = section.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  });
}

searchInput.addEventListener('input', event => {
  searchTerm = event.target.value.trim();
  renderProducts();
});

sortSelect.addEventListener('change', event => {
  sortOrder = event.target.value;
  renderProducts();
});

cartToggle.addEventListener('click', toggleCart);
closeCart.addEventListener('click', toggleCart);
clearCartButton.addEventListener('click', clearCart);
heroCartBtn.addEventListener('click', toggleCart);
closeModal.addEventListener('click', closeModalView);
modal.addEventListener('click', event => {
  if (event.target === modal) {
    closeModalView();
  }
});

closeBuyNowModal.addEventListener('click', closeBuyNowModalView);
buyNowModal.addEventListener('click', event => {
  if (event.target === buyNowModal) {
    closeBuyNowModalView();
  }
});

closeSummaryModal.addEventListener('click', closeSummaryModalView);
summaryModal.addEventListener('click', event => {
  if (event.target === summaryModal) {
    closeSummaryModalView();
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('load', () => {
  setTimeout(() => {
    loadingScreen.classList.add('hidden');
  }, 700);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    if (!buyNowModal.classList.contains('hidden')) {
      closeBuyNowModalView();
    } else if (!summaryModal.classList.contains('hidden')) {
      closeSummaryModalView();
    }
  }
});

renderCategories();
renderProducts();
renderCart();
setupScrollEffects();
