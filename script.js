/**
 * script.js - Interactive features for Coffee House site
 * Dynamic Menu Filtering, Custom Shopping Cart drawer, Contact Form validation, & Scroll actions.
 */

// Menu Data
const menuItems = [
  {
    id: 1,
    name: 'Signature Espresso',
    category: 'hot',
    price: 4.50,
    desc: 'Rich, bold double espresso extraction with complex notes of caramel and sweet dark chocolate.',
    image: 'https://images.unsplash.com/photo-1510972527409-cef190317407?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 2,
    name: 'Vanilla Lavender Latte',
    category: 'hot',
    price: 5.25,
    desc: 'Smooth espresso steamed with sweet vanilla syrup and house-infused organic lavender petals.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 3,
    name: 'Cascara Cold Brew',
    category: 'cold',
    price: 4.75,
    desc: '24-hour cold-steeped single origin brew infused with organic coffee cherry tea syrup.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 4,
    name: 'Nitro Draft Mocha',
    category: 'cold',
    price: 5.50,
    desc: 'Nitrogen-infused velvety cold brew draft paired with rich Belgian dark cocoa syrup.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 5,
    name: 'Butter Croissant',
    category: 'pastries',
    price: 3.75,
    desc: 'Flaky, multi-layered French classic pastry baked fresh in-house daily with organic butter.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 6,
    name: 'Matcha Pistachio Tart',
    category: 'pastries',
    price: 4.95,
    desc: 'Delicate tart shell filled with creamy white chocolate matcha ganache & topped with raw pistachios.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 7,
    name: 'Spiced Maple Macchiato',
    category: 'specials',
    price: 5.75,
    desc: 'Espresso over velvety microfoam sweetened with authentic maple syrup and fresh-ground nutmeg.',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500&auto=format&fit=crop&q=60'
  },
  {
    id: 8,
    name: 'Cold Brew Tonic',
    category: 'specials',
    price: 5.50,
    desc: 'Premium botanical tonic water poured over ice, crowned beautifully with a double shot of cold brew.',
    image: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?w=500&auto=format&fit=crop&q=60'
  }
];

// Application State
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
  // Initializations
  renderMenu('all');
  setupMenuFilters();
  setupCartEvents();
  setupMobileNav();
  setupContactForm();
  setupScrollEffects();
  setupTestimonialCarousel();
});

// Dynamically Render Menu with Transition
function renderMenu(category) {
  const menuGrid = document.getElementById('menu-grid');
  if (!menuGrid) return;

  // Clear previous grid contents
  menuGrid.innerHTML = '';

  // Filter items
  const filteredItems = category === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === category);

  // Render each item
  filteredItems.forEach(item => {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col transform hover:-translate-y-1 opacity-0 translate-y-4 animate-fade-in-up';
    card.style.animationFillMode = 'forwards';

    card.innerHTML = `
      <div class="relative overflow-hidden h-52">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
        <span class="absolute top-4 right-4 bg-amber-900 text-amber-50 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase shadow-md">
          ${item.category}
        </span>
      </div>
      <div class="p-6 flex flex-col flex-grow">
        <div class="flex justify-between items-start mb-2">
          <h3 class="font-serif text-xl font-bold text-stone-800 tracking-tight">${item.name}</h3>
          <span class="font-serif text-lg font-bold text-amber-700">$${item.price.toFixed(2)}</span>
        </div>
        <p class="text-stone-500 text-sm mb-6 flex-grow">${item.desc}</p>
        <button 
          onclick="addToCart(${item.id})" 
          class="w-full bg-stone-900 hover:bg-amber-800 text-white font-medium py-3 px-4 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
          Add to Order
        </button>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// Setup Category Filter Buttons
function setupMenuFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      // Active state button logic
      filterButtons.forEach(btn => {
        btn.classList.remove('bg-amber-800', 'text-white', 'shadow-md');
        btn.classList.add('bg-stone-100', 'text-stone-600', 'hover:bg-stone-200');
      });

      e.currentTarget.classList.remove('bg-stone-100', 'text-stone-600', 'hover:bg-stone-200');
      e.currentTarget.classList.add('bg-amber-800', 'text-white', 'shadow-md');

      const category = e.currentTarget.getAttribute('data-filter');
      renderMenu(category);
    });
  });
}

// Cart Logic
window.addToCart = function(id) {
  const item = menuItems.find(p => p.id === id);
  if (!item) return;

  const existingCartItem = cart.find(c => c.id === id);
  if (existingCartItem) {
    existingCartItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCartUI();
  triggerCartSlide(true); // Open the side drawer to show added item
  showToast(`Added ${item.name} to order!`);
};

function updateCartUI() {
  // Update header cart badge counts
  const cartCountBadges = document.querySelectorAll('.cart-count');
  const totalItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  
  cartCountBadges.forEach(badge => {
    badge.textContent = totalItemsCount;
    if (totalItemsCount > 0) {
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }
  });

  // Render Cart Drawer Content
  const cartItemsList = document.getElementById('cart-items-list');
  const cartTotalValue = document.getElementById('cart-total-value');
  
  if (!cartItemsList) return;

  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="flex flex-col items-center justify-center h-64 text-stone-400 gap-3">
        <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
        </svg>
        <p class="font-medium">Your shopping bag is empty.</p>
        <p class="text-xs text-center px-6 text-stone-400">Add handcrafted brews & sweet delicacies to get started!</p>
      </div>
    `;
    cartTotalValue.textContent = '$0.00';
    return;
  }

  cartItemsList.innerHTML = '';
  let runningSubtotal = 0;

  cart.forEach(item => {
    const rowTotal = item.price * item.quantity;
    runningSubtotal += rowTotal;

    const itemRow = document.createElement('div');
    itemRow.className = 'flex items-center gap-4 py-4 border-b border-stone-100';
    itemRow.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover shadow-sm">
      <div class="flex-grow">
        <h4 class="font-serif text-sm font-bold text-stone-800">${item.name}</h4>
        <p class="text-amber-800 text-xs font-semibold mt-0.5">$${item.price.toFixed(2)}</p>
        
        <div class="flex items-center justify-between mt-2">
          <!-- Quantity controls -->
          <div class="flex items-center border border-stone-200 rounded-lg bg-stone-50 overflow-hidden">
            <button onclick="adjustQuantity(${item.id}, -1)" class="px-2 py-1 text-stone-500 hover:bg-stone-200 hover:text-stone-800 transition-colors text-xs font-bold">-</button>
            <span class="px-3 py-1 text-xs text-stone-800 font-semibold bg-white">${item.quantity}</span>
            <button onclick="adjustQuantity(${item.id}, 1)" class="px-2 py-1 text-stone-500 hover:bg-stone-200 hover:text-stone-800 transition-colors text-xs font-bold">+</button>
          </div>
          <button onclick="removeFromCart(${item.id})" class="text-stone-400 hover:text-red-500 transition-colors text-xs flex items-center gap-1">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
            Remove
          </button>
        </div>
      </div>
    `;
    cartItemsList.appendChild(itemRow);
  });

  cartTotalValue.textContent = `$${runningSubtotal.toFixed(2)}`;
}

window.adjustQuantity = function(id, direction) {
  const cartItem = cart.find(c => c.id === id);
  if (!cartItem) return;

  cartItem.quantity += direction;
  if (cartItem.quantity <= 0) {
    cart = cart.filter(c => c.id !== id);
  }
  updateCartUI();
};

window.removeFromCart = function(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
  showToast('Item removed from order.');
};

function setupCartEvents() {
  const cartTriggers = document.querySelectorAll('.cart-trigger');
  const cartCloseBtn = document.getElementById('close-cart-btn');
  const checkoutBtn = document.getElementById('checkout-btn');

  cartTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      triggerCartSlide(true);
    });
  });

  if (cartCloseBtn) {
    cartCloseBtn.addEventListener('click', () => triggerCartSlide(false));
  }

  // Click outside cart drawer to close
  const cartOverlay = document.getElementById('cart-overlay');
  if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) {
        triggerCartSlide(false);
      }
    });
  }

  // Checkout Action
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Your cart is empty! Add some delicious coffee.');
        return;
      }
      
      showToast('Processing your order...', 'info');
      
      setTimeout(() => {
        // Simulating complete checkout
        triggerCartSlide(false);
        cart = [];
        updateCartUI();
        
        // Celebrate with modal / alert dialog
        showOrderSuccessModal();
      }, 1500);
    });
  }
}

function triggerCartSlide(isOpen) {
  const cartOverlay = document.getElementById('cart-overlay');
  const cartDrawer = document.getElementById('cart-drawer');
  
  if (!cartOverlay || !cartDrawer) return;

  if (isOpen) {
    cartOverlay.classList.remove('invisible', 'opacity-0');
    cartOverlay.classList.add('visible', 'opacity-100');
    cartDrawer.classList.remove('translate-x-full');
    cartDrawer.classList.add('translate-x-0');
  } else {
    cartOverlay.classList.add('invisible', 'opacity-0');
    cartOverlay.classList.remove('visible', 'opacity-100');
    cartDrawer.classList.add('translate-x-full');
    cartDrawer.classList.remove('translate-x-0');
  }
}

// Checkout Celebration Modal
function showOrderSuccessModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-fade-in';
  modal.innerHTML = `
    <div class="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl transform scale-95 opacity-0 animate-scale-up-fade">
      <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      </div>
      <h3 class="font-serif text-2xl font-bold text-stone-900 mb-2">Order Placed Successfully!</h3>
      <p class="text-stone-500 text-sm mb-6">We have started preparing your handcrafted brew. Stop by the barista station in 10-15 minutes.</p>
      <button id="close-success-modal" class="w-full bg-amber-800 hover:bg-amber-900 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-300 shadow-md">
        Awesome, I'll be there!
      </button>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  const closeBtn = modal.querySelector('#close-success-modal');
  closeBtn.addEventListener('click', () => {
    modal.classList.add('animate-fade-out');
    setTimeout(() => {
      modal.remove();
    }, 300);
  });
}

// Mobile Navigation toggle
function setupMobileNav() {
  const hamburger = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
  });

  // Close mobile nav on menu link selection
  const navLinks = mobileMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
    });
  });
}

// Contact Form Submission Validation
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Quick custom client-side validation
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all standard fields.', 'error');
      return;
    }

    // Simulate server post
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white inline-block" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending...
    `;

    setTimeout(() => {
      // Reset form on success
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHTML;
      
      showToast('Thank you! Your message has been hand-delivered to our team.', 'success');
    }, 1800);
  });
}

// Page Scroll Effects & Dynamic Header Adjustments
function setupScrollEffects() {
  const header = document.getElementById('main-nav');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    
    // Header Shrink / Darken on scroll
    if (currentScroll > 50) {
      header.classList.add('bg-stone-900/95', 'shadow-xl', 'py-3', 'backdrop-blur-md');
      header.classList.remove('bg-stone-900/70', 'py-5');
    } else {
      header.classList.remove('bg-stone-900/95', 'shadow-xl', 'py-3', 'backdrop-blur-md');
      header.classList.add('bg-stone-900/70', 'py-5');
    }

    // Back To Top Visibility Toggle
    if (backToTop) {
      if (currentScroll > 400) {
        backToTop.classList.remove('opacity-0', 'translate-y-8', 'pointer-events-none');
        backToTop.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
      } else {
        backToTop.classList.add('opacity-0', 'translate-y-8', 'pointer-events-none');
        backToTop.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
      }
    }
    
    // Dynamic scroll spy active navigation links
    highlightActiveSection(currentScroll);
  });
}

function highlightActiveSection(scrollPos) {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  sections.forEach(section => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('text-amber-500', 'border-b-2', 'border-amber-500');
          link.classList.remove('text-stone-300');
        } else {
          link.classList.remove('text-amber-500', 'border-b-2', 'border-amber-500');
          link.classList.add('text-stone-300');
        }
      });
    }
  });
}

// Review/Testimonial Automatic & Interactive Slider
function setupTestimonialCarousel() {
  const carouselContainer = document.getElementById('testimonial-container');
  const indicators = document.querySelectorAll('.testimonial-indicator');
  const slides = document.querySelectorAll('.testimonial-slide');
  
  if (!carouselContainer || slides.length === 0) return;

  let activeIdx = 0;
  let cycleInterval;

  function showSlide(idx) {
    slides.forEach((slide, sIdx) => {
      slide.classList.add('hidden', 'opacity-0');
      slide.classList.remove('block', 'opacity-100');
      if (indicators[sIdx]) {
        indicators[sIdx].classList.remove('bg-amber-800', 'w-6');
        indicators[sIdx].classList.add('bg-stone-300', 'w-2.5');
      }
    });

    slides[idx].classList.remove('hidden');
    // Small timeout for nice visual entry trigger
    setTimeout(() => {
      slides[idx].classList.add('opacity-100');
      slides[idx].classList.remove('opacity-0');
    }, 20);

    if (indicators[idx]) {
      indicators[idx].classList.add('bg-amber-800', 'w-6');
      indicators[idx].classList.remove('bg-stone-300', 'w-2.5');
    }
    activeIdx = idx;
  }

  function startAutoCycle() {
    cycleInterval = setInterval(() => {
      let nextIdx = (activeIdx + 1) % slides.length;
      showSlide(nextIdx);
    }, 6000);
  }

  function stopAutoCycle() {
    clearInterval(cycleInterval);
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      stopAutoCycle();
      showSlide(index);
      startAutoCycle();
    });
  });

  // Init slider
  showSlide(0);
  startAutoCycle();
}

// Utility Toast Notification helper
function showToast(message, type = 'success') {
  let toastContainer = document.getElementById('toast-container');
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className = 'fixed bottom-5 left-5 z-[200] flex flex-col gap-2 pointer-events-none max-w-sm w-full';
    document.body.appendChild(toastContainer);
  }

  const toast = document.createElement('div');
  toast.className = `flex items-center gap-3 p-4 rounded-2xl shadow-xl border text-sm font-medium transition-all duration-300 transform translate-y-8 opacity-0 pointer-events-auto bg-white`;
  
  let typeStyles = 'border-stone-100 text-stone-800';
  let iconHTML = '';

  if (type === 'success') {
    typeStyles = 'border-emerald-100 text-emerald-900 bg-emerald-50/90';
    iconHTML = `
      <span class="text-emerald-600 flex-shrink-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"></path>
        </svg>
      </span>
    `;
  } else if (type === 'error') {
    typeStyles = 'border-rose-100 text-rose-900 bg-rose-50/90';
    iconHTML = `
      <span class="text-rose-600 flex-shrink-0">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
        </svg>
      </span>
    `;
  } else {
    typeStyles = 'border-amber-100 text-amber-900 bg-amber-50/90';
    iconHTML = `
      <span class="text-amber-700 flex-shrink-0">
        <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </span>
    `;
  }

  toast.innerHTML = `
    ${iconHTML}
    <div class="flex-grow">${message}</div>
  `;
  toast.className += ` ${typeStyles}`;

  toastContainer.appendChild(toast);

  // Trigger Slide In Animation
  setTimeout(() => {
    toast.classList.remove('translate-y-8', 'opacity-0');
  }, 50);

  // Slide Out & Cleanup
  setTimeout(() => {
    toast.classList.add('translate-y-[-20px]', 'opacity-0');
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}
