// Product data - In a real application, this would come from Firebase Realtime Database
const productData = {
  "products": [
    {
      "id": 1,
      "name": "Cotton Suit",
      "price": 459,
      "image": "images/1.jpg",
      "colors": ["black", "navy", "grey"],
      "sizes": ["UNSTITCHED"],
      "category": "formal"
    },
    {
      "id": 2,
      "name": "Modern  Suit",
      "price": 529,
      "image": "images/2.jpg",
      "colors": ["black", "charcoal", "burgundy"],
      "sizes": ["UNSTITCHED"],
      "category": "power"
    },
    {
      "id": 3,
      "name": "Classic Elegance Collection",
      "price": 399,
      "image": "images/3.jpg",
      "colors": ["navy", "beige", "white"],
      "sizes": ["UNSTITCHED"],
      "category": "classic"
    },
    {
      "id": 4,
      "name": "Sophisticated Pinstripe Set",
      "price": 4299,
      "image": "images/4.jpg",
      "colors": ["black", "grey", "navy"],
      "sizes": ["UNSTITCHED"],
      "category": "formal"
    },
    {
      "id": 5,
      "name": "Organza georgette",
      "price": 3799,
      "image": "images/5.jpg",
      "colors": ["grey", "black", "camel"],
      "sizes": ["UNSTITCHED"],
      "category": "office"
    },
    {
      "id": 6,
      "name": "Luxe Business Attire",
      "price": 5999,
      "image": "images/6.jpg",
      "colors": ["black", "white", "navy"],
      "sizes": ["UNSTITCHED"],
      "category": "luxury"
    },
    {
      "id": 7,
      "name": "Minimalist Professional",
      "price": 3499,
      "image": "images/7.jpg",
      "colors": ["beige", "grey", "white"],
      "sizes": ["UNSTITCHED"],
      "category": "minimal"
    },
    {
      "id": 8,
      "name": "Statement Power Blazer",
      "price": 4799,
      "image": "images/8.jpg",
      "colors": ["red", "black", "emerald"],
      "sizes": ["UNSTITCHED"],
      "category": "statement"
    },
    {
      "id": 9,
      "name": "Boardroom Elegance",
      "price": 5199,
      "image": "images/9.jpg",
      "colors": ["charcoal", "navy", "black"],
      "sizes": ["UNSTITCHED"],
      "category": "boardroom"
    },
    {
      "id": 10,
      "name": "Tailored Perfection Set",
      "price": 4399,
      "image": "images/10.jpg",
      "colors": ["navy", "grey", "burgundy"],
      "sizes": ["UNSTITCHED"],
      "category": "tailored"
    },
    {
      "id": 11,
      "name": "Executive Style Suite",
      "price": 5699,
     "image": "images/11.jpg",
      "colors": ["black", "white", "grey"],
      "sizes": ["UNSTITCHED"],
      "category": "executive"
    },
    {
      "id": 12,
      "name": "Professional Grace",
      "price": 3899,
     "image": "images/12.jpg",
      "sizes": ["UNSTITCHED"],
      "category": "professional"
    },
    {
      "id": 13,
      "name": "Designer Formal Wear",
      "price": 6299,
      "image": "images/13.jpg",
      "colors": ["black", "emerald", "navy"],
      "sizes": ["UNSTITCHED"],
      "category": "designer"
    },
    {
      "id": 14,
      "name": "Corporate Chic Set",
      "price": 4099,
      "image": "images/14.jpg",
      "colors": ["grey", "navy", "black"],
      "sizes": ["UNSTITCHED"],
      "category": "corporate"
    },
    {
      "id": 15,
      "name": "Elegant Business Line",
      "price": 4899,
      "image": "images/15.jpg",
      "colors": ["burgundy", "black", "grey"],
      "sizes": ["UNSTITCHED"],
      "category": "business"
    },
    // {
    //   "id": 16,
    //   "name": "Premium Office Collection",
    //   "price": 5499,
    //   "image": "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop&crop=center",
    //   "colors": ["navy", "charcoal", "white"],
    //   "sizes": ["S", "M", "L", "XL", "XXL"],
    //   "category": "premium"
    // }
  ],
  "colors": [
    {"name": "Black", "value": "black", "hex": "#000000"},
    {"name": "Navy", "value": "navy", "hex": "#1f2937"},
    {"name": "Grey", "value": "grey", "hex": "#6b7280"},
    {"name": "Charcoal", "value": "charcoal", "hex": "#374151"},
    {"name": "White", "value": "white", "hex": "#ffffff"},
    {"name": "Beige", "value": "beige", "hex": "#d4b894"},
    {"name": "Camel", "value": "camel", "hex": "#c19a6b"},
    {"name": "Burgundy", "value": "burgundy", "hex": "#800020"},
    {"name": "Red", "value": "red", "hex": "#dc2626"},
    {"name": "Emerald", "value": "emerald", "hex": "#059669"}
  ],
  "company": {
    "name": "Suitrii.com",
    "tagline": "Unleash Your Style with Suitrii",
    "phone": "+91 98765 43210",
    "email": "orders@suitrii.com",
    "whatsapp": "https://wa.me/919876543210"
  }
};

// Global variables
let allProducts = [];
let filteredProducts = [];
let selectedProduct = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing app...');
  initializeApp();
});

function initializeApp() {
  console.log('Initializing app...');
  // In a real app, this would fetch from Firebase
  allProducts = productData.products;
  filteredProducts = [...allProducts];
  
  setupEventListeners();
  populateColorFilter();
  renderProducts();
  setupScrollAnimations();
  setupSmoothScroll();
  console.log('App initialized successfully');
}

function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Get DOM elements
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const colorFilter = document.getElementById('color-filter');
  const sizeFilter = document.getElementById('size-filter');
  const priceFilter = document.getElementById('price-filter');
  const contactModal = document.getElementById('contact-modal');
  const modalClose = document.getElementById('modal-close');
  const modalOverlay = document.getElementById('modal-overlay');
  const contactForm = document.getElementById('contact-form');
  const heroCta = document.querySelector('.hero-cta');

  // Mobile navigation toggle
  if (navToggle) {
    navToggle.addEventListener('click', function() {
      console.log('Nav toggle clicked');
      toggleMobileNav();
    });
  }
  
  // Filter event listeners
  if (colorFilter) {
    colorFilter.addEventListener('change', function() {
      console.log('Color filter changed:', this.value);
      applyFilters();
    });
  }
  
  if (sizeFilter) {
    sizeFilter.addEventListener('change', function() {
      console.log('Size filter changed:', this.value);
      applyFilters();
    });
  }
  
  if (priceFilter) {
    priceFilter.addEventListener('change', function() {
      console.log('Price filter changed:', this.value);
      applyFilters();
    });
  }
  
  // Modal event listeners
  if (modalClose) {
    modalClose.addEventListener('click', function() {
      console.log('Modal close clicked');
      closeModal();
    });
  }
  
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function() {
      console.log('Modal overlay clicked');
      closeModal();
    });
  }
  
  // Contact form submission
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactForm);
  }
  
  // Hero CTA
  if (heroCta) {
    heroCta.addEventListener('click', function() {
      console.log('Hero CTA clicked');
      const shopSection = document.getElementById('shop');
      if (shopSection) {
        shopSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  
  // Navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', handleNavClick);
  });
  
  // Close mobile menu when clicking on links
  if (navMenu) {
    navMenu.addEventListener('click', (e) => {
      if (e.target.classList.contains('nav-link')) {
        closeMobileNav();
      }
    });
  }
  
  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal && !contactModal.classList.contains('hidden')) {
      closeModal();
    }
  });
  
  console.log('Event listeners set up successfully');
}

function toggleMobileNav() {
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  
  if (navMenu && navToggle) {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
    console.log('Mobile nav toggled');
  }
}

function closeMobileNav() {
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.getElementById('nav-toggle');
  
  if (navMenu && navToggle) {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
  }
}

function handleNavClick(e) {
  e.preventDefault();
  const targetId = e.target.getAttribute('href');
  
  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });
  e.target.classList.add('active');
  
  // Smooth scroll to section
  if (targetId && targetId.startsWith('#')) {
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

function populateColorFilter() {
  const colorFilter = document.getElementById('color-filter');
  if (!colorFilter) return;
  
  const uniqueColors = [...new Set(allProducts.flatMap(product => product.colors))];
  const colorOptions = productData.colors.filter(color => uniqueColors.includes(color.value));
  
  console.log('Populating color filter with:', colorOptions);
  
  colorOptions.forEach(color => {
    const option = document.createElement('option');
    option.value = color.value;
    option.textContent = color.name;
    colorFilter.appendChild(option);
  });
}

function applyFilters() {
  const colorFilter = document.getElementById('color-filter');
  const sizeFilter = document.getElementById('size-filter');
  const priceFilter = document.getElementById('price-filter');
  
  const selectedColor = colorFilter ? colorFilter.value : '';
  const selectedSize = sizeFilter ? sizeFilter.value : '';
  const selectedPriceSort = priceFilter ? priceFilter.value : '';
  
  console.log('Applying filters:', { selectedColor, selectedSize, selectedPriceSort });
  
  // Filter by color and size
  filteredProducts = allProducts.filter(product => {
    if (selectedColor && !product.colors.includes(selectedColor)) {
      return false;
    }
    if (selectedSize && !product.sizes.includes(selectedSize)) {
      return false;
    }
    return true;
  });
  
  // Sort by price
  if (selectedPriceSort === 'low-high') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (selectedPriceSort === 'high-low') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }
  
  console.log(`Filtered products: ${filteredProducts.length} out of ${allProducts.length}`);
  renderProducts();
}

function renderProducts() {
  const productsGrid = document.getElementById('products-grid');
  if (!productsGrid) return;
  
  console.log('Rendering products:', filteredProducts.length);
  productsGrid.innerHTML = '';
  
  filteredProducts.forEach((product, index) => {
    const productCard = createProductCard(product, index);
    productsGrid.appendChild(productCard);
  });
  
  // Trigger scroll animations for new products
  setTimeout(setupScrollAnimations, 100);
}

function createProductCard(product, index) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.style.animationDelay = `${index * 0.1}s`;
  
  const colorSwatches = product.colors.map(colorValue => {
    const colorData = productData.colors.find(c => c.value === colorValue);
    return `<div class="color-swatch" style="background-color: ${colorData.hex}" title="${colorData.name}"></div>`;
  }).join('');
  
  const sizeButtons = product.sizes.map(size => 
    `<button class="size-btn" data-size="${size}">${size}</button>`
  ).join('');
  
  card.innerHTML = `
    <div class="product-image">
      <img src="${product.image}" alt="${product.name}" class="product-img" loading="lazy" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjUwMCIgdmlld0JveD0iMCAwIDQwMCA1MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxjaXJjbGUgY3g9IjIwMCIgY3k9IjE1MCIgcj0iNDAiIGZpbGw9IiM5Qzk5OTciLz4KPHJlY3QgeD0iMTMwIiB5PSIyMDAiIHdpZHRoPSIxNDAiIGhlaWdodD0iMjAwIiByeD0iMTAiIGZpbGw9IiM5Qzk5OTciLz4KPHR0ZXh0IHg9IjIwMCIgeT0iNDQwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmaWxsPSIjNjY2IiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTYiPlN1aXQ8L3RleHQ+Cjwvc3ZnPg=='">
    </div>
    <div class="product-info">
      <h3 class="product-name">${product.name}</h3>
      <div class="product-price">₹${product.price.toLocaleString()}</div>
      
      <div class="product-colors">
        <div class="colors-label">Available Colors:</div>
        <div class="color-swatches">
          ${colorSwatches}
        </div>
      </div>
      
      <div class="product-sizes">
        <div class="sizes-label">Select Size:</div>
        <div class="size-options">
          ${sizeButtons}
        </div>
      </div>
      
      <button class="contact-order-btn" data-product-id="${product.id}">
        Contact to Order
      </button>
    </div>
  `;
  
  // Add size selection functionality
  const sizeButtons2 = card.querySelectorAll('.size-btn');
  sizeButtons2.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeButtons2.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
  
  // Add contact button functionality
  const contactBtn = card.querySelector('.contact-order-btn');
  if (contactBtn) {
    contactBtn.addEventListener('click', function() {
      const productId = parseInt(this.getAttribute('data-product-id'));
      console.log('Contact button clicked for product:', productId);
      openContactModal(productId);
    });
  }
  
  return card;
}

function openContactModal(productId) {
  console.log('Opening contact modal for product ID:', productId);
  selectedProduct = allProducts.find(p => p.id === productId);
  const contactModal = document.getElementById('contact-modal');
  
  if (contactModal) {
    contactModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    console.log('Contact modal opened for:', selectedProduct ? selectedProduct.name : 'Unknown product');
  } else {
    console.error('Contact modal not found');
  }
}

function closeModal() {
  const contactModal = document.getElementById('contact-modal');
  if (contactModal) {
    contactModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
    selectedProduct = null;
    console.log('Contact modal closed');
  }
}

function handleContactForm(e) {
  e.preventDefault();
  console.log('Contact form submitted');
  
  // Get form data
  const inputs = e.target.querySelectorAll('input, textarea');
  const formData = {};
  inputs.forEach(input => {
    if (input.type === 'text') formData.name = input.value;
    if (input.type === 'email') formData.email = input.value;
    if (input.type === 'tel') formData.phone = input.value;
    if (input.tagName === 'TEXTAREA') formData.message = input.value;
  });
  
  // In a real app, this would send to your backend or Firebase
  const inquiryData = {
    ...formData,
    product: selectedProduct ? selectedProduct.name : 'General Inquiry',
    timestamp: new Date().toISOString()
  };
  
  console.log('Contact Form Submission:', inquiryData);
  
  // Show success message
  alert('Thank you for your inquiry! We will contact you soon.');
  
  // Reset form and close modal
  e.target.reset();
  closeModal();
}

function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observe product cards
  document.querySelectorAll('.product-card').forEach(card => {
    observer.observe(card);
  });
  
  // Observe other sections
  document.querySelectorAll('.about-section, .filters-section').forEach(section => {
    observer.observe(section);
  });
}

function setupSmoothScroll() {
  // Add smooth scrolling behavior
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Update navigation active state on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
  
  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.pageYOffset >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// Utility functions for enhanced user experience
function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-primary);
    color: white;
    padding: 12px 24px;
    border-radius: 8px;
    z-index: 3000;
    animation: slideInRight 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
  }
`;
document.head.appendChild(notificationStyles);

// SEO and accessibility enhancements
function enhanceAccessibility() {
  // Add proper ARIA labels
  const navToggle = document.querySelector('.nav-toggle');
  const modalClose = document.querySelector('.modal-close');
  
  if (navToggle) navToggle.setAttribute('aria-label', 'Toggle navigation menu');
  if (modalClose) modalClose.setAttribute('aria-label', 'Close modal');
  
  // Add skip link for keyboard navigation
  const skipLink = document.createElement('a');
  skipLink.href = '#shop';
  skipLink.textContent = 'Skip to main content';
  skipLink.className = 'sr-only';
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 6px;
    background: var(--color-primary);
    color: white;
    padding: 8px;
    text-decoration: none;
    z-index: 4000;
    transition: top 0.3s;
  `;
  
  skipLink.addEventListener('focus', () => {
    skipLink.style.top = '6px';
  });
  
  skipLink.addEventListener('blur', () => {
    skipLink.style.top = '-40px';
  });
  
  document.body.insertBefore(skipLink, document.body.firstChild);
}

// Initialize accessibility enhancements
document.addEventListener('DOMContentLoaded', enhanceAccessibility);

// Make functions available globally for debugging
window.suitriiApp = {
  productData,
  allProducts,
  filteredProducts,
  applyFilters,
  openContactModal,
  closeModal,
  renderProducts
};

console.log('Suitrii app script loaded');