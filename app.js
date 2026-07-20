// let cart = JSON.parse(localStorage.getItem('fk_cart') || '[]');
// let wishlist = new Set(JSON.parse(localStorage.getItem('fk_wish') || '[]'));
// let currentModal = null;
// let searchResultsFiltered = [];

// $(function () {
//   buildCategoryNav();
//   buildCarousel();
//   buildDeals();
//   buildOfferBanners();
//   buildGrid('electronicsGrid', PRODUCTS.filter(p => p.cat === 'Electronics'), 6);
//   buildGrid('fashionGrid', PRODUCTS.filter(p => p.cat === 'Fashion'), 6);
//   buildGrid('homeGrid', PRODUCTS.filter(p => p.cat === 'Home'), 6);
//   updateCartBadge();
//   startTimer();
//   setupSearch();
//   buildRatingFilters();
// });

// function formatPrice(value) {
//   return 'Rs. ' + value.toLocaleString('en-IN');
// }

// function discountFor(product) {
//   return Math.round((1 - product.price / product.orig) * 100);
// }

// function buildCategoryNav() {
//   const nav = $('#catNav');
//   nav.empty();
//   CATEGORIES.forEach(category => {
//     nav.append(`
//       <div class="cat-item" onclick="viewAll('${category.name}')">
//         <img src="${category.img}" alt="${category.name}" onerror="this.src='https://via.placeholder.com/64'"/>
//         <span>${category.name}</span>
//       </div>`);
//   });
// }

// function buildCarousel() {
//   const indicators = $('#carouselIndicators');
//   const slides = $('#carouselSlides');
//   indicators.empty();
//   slides.empty();

//   SLIDES.forEach((slide, index) => {
//     indicators.append(`<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${index}" ${index === 0 ? 'class="active"' : ''}></button>`);
//     slides.append(`
//       <div class="carousel-item ${index === 0 ? 'active' : ''}">
//         <div class="hero-slide">
//           <img src="${slide.bg}" alt="${slide.title}" onerror="this.style.display='none'" />
//           <div class="slide-overlay">
//             <span class="slide-tag">${slide.tag}</span>
//             <div class="slide-title">${slide.title}</div>
//             <div class="slide-sub">${slide.sub}</div>
//             <a class="slide-btn" onclick="viewAll('${slide.cat}')">${slide.btn}</a>
//           </div>
//         </div>
//       </div>`);
//   });
// }

// function startTimer() {
//   let end = new Date();
//   end.setHours(23, 59, 59, 0);

//   function tick() {
//     let diff = end - new Date();
//     if (diff < 0) {
//       end = new Date();
//       end.setDate(end.getDate() + 1);
//       end.setHours(23, 59, 59, 0);
//       diff = end - new Date();
//     }

//     $('#th').text(String(Math.floor(diff / 3600000)).padStart(2, '0'));
//     $('#tm').text(String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'));
//     $('#ts').text(String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'));
//   }

//   tick();
//   setInterval(tick, 1000);
// }

// function buildDeals() {
//   const deals = [...PRODUCTS].sort(() => Math.random() - 0.5).slice(0, 10);
//   $('#dealScroll').empty();
//   deals.forEach(product => $('#dealScroll').append(productCardHTML(product)));
// }

// function buildOfferBanners() {
//   const wrap = $('#offerBanners');
//   wrap.empty();
//   OFFER_BANNERS.forEach(banner => {
//     wrap.append(`
//       <div class="offer-banner" onclick="viewAll('${banner.cat}')" style="background:${banner.gradient}">
//         <i class="bi ${banner.icon} offer-banner-icon"></i>
//         <div class="offer-banner-title">${banner.title}</div>
//         <div class="offer-banner-sub">${banner.sub}</div>
//         <div class="offer-banner-cta">Shop Now</div>
//       </div>`);
//   });
// }

// function productCardHTML(product) {
//   const disc = discountFor(product);
//   const inWish = wishlist.has(product.id);

//   return `
//     <div class="prod-card" id="pc-${product.id}">
//       <div class="prod-img-wrap" onclick="openModal(${product.id})">
//         <img src="${product.img}" alt="${product.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/200x200?text=Product'"/>
//         <span class="prod-badge">${disc}% off</span>
//         <button class="wishlist-btn ${inWish ? 'active' : ''}" onclick="event.stopPropagation(); toggleWish(${product.id}, this)">
//           <i class="bi bi-heart${inWish ? '-fill' : ''}"></i>
//         </button>
//       </div>
//       <div class="prod-info" onclick="openModal(${product.id})">
//         <div class="prod-name">${product.name}</div>
//         <div class="prod-rating">
//           <span class="rating-badge"><i class="bi bi-star-fill" style="font-size:9px"></i> ${product.rating}</span>
//           <span class="rating-count">(${product.reviews.toLocaleString('en-IN')})</span>
//         </div>
//         <div class="prod-price">
//           <span class="price-curr">${formatPrice(product.price)}</span>
//           <span class="price-orig">${formatPrice(product.orig)}</span>
//           <span class="price-disc">${disc}% off</span>
//         </div>
//       </div>
//       <button class="prod-add-btn" onclick="addToCart(${product.id})"><i class="bi bi-cart-plus me-1"></i>Add to Cart</button>
//     </div>`;
// }

// function buildGrid(containerId, products, limit) {
//   const container = $(`#${containerId}`);
//   container.empty();
//   products.slice(0, limit).forEach(product => container.append(productCardHTML(product)));
// }

// function setupSearch() {
//   const input = $('#searchInput');
//   const box = $('#searchBox');
//   const suggestions = $('#searchSuggestions');

//   input.on('input', function () {
//     const query = this.value.trim().toLowerCase();
//     suggestions.empty();

//     if (!query) {
//       box.removeClass('active');
//       return;
//     }

//     const matches = PRODUCTS.filter(product =>
//       product.name.toLowerCase().includes(query) ||
//       product.cat.toLowerCase().includes(query) ||
//       product.subcat.toLowerCase().includes(query)
//     ).slice(0, 6);

//     if (!matches.length) {
//       box.removeClass('active');
//       return;
//     }

//     matches.forEach(product => {
//       const escaped = product.name.replace(/'/g, "\\'");
//       suggestions.append(`<li onclick="selectSuggestion('${escaped}')"><i class="bi bi-search text-muted"></i>${product.name}</li>`);
//     });
//     box.addClass('active');
//   });

//   input.on('keydown', event => {
//     if (event.key === 'Enter') runSearch();
//   });

//   $(document).on('click', event => {
//     if (!$(event.target).closest('#searchBox').length) box.removeClass('active');
//   });
// }

// function selectSuggestion(name) {
//   $('#searchInput').val(name);
//   $('#searchBox').removeClass('active');
//   runSearch();
// }

// function runSearch() {
//   const query = $('#searchInput').val().trim().toLowerCase();
//   if (!query) return;

//   const results = PRODUCTS.filter(product =>
//     product.name.toLowerCase().includes(query) ||
//     product.cat.toLowerCase().includes(query) ||
//     product.subcat.toLowerCase().includes(query)
//   );
//   showSearchPage(results, query);
// }

// function viewAll(category) {
//   $('.cat-item').removeClass('active');
//   $('.cat-item').filter(function () {
//     return $(this).text().trim() === category;
//   }).addClass('active');

//   const results = category === 'deals'
//     ? [...PRODUCTS].sort(() => Math.random() - 0.5)
//     : PRODUCTS.filter(product =>
//         product.cat === category ||
//         product.subcat === category ||
//         product.name.toLowerCase().includes(category.toLowerCase())
//       );

//   showSearchPage(results, category);
// }

// function showSearchPage(results, query) {
//   searchResultsFiltered = results;
//   $('#home-page').hide();
//   $('#search-page').show();
//   $('#searchResultTitle').text(`${results.length} results for "${query}"`);
//   $('#priceRange').val(200000);
//   $('#priceLabel').text(formatPrice(200000));
//   $('#sortSelect').val('rel');
//   populateBrandFilters(results);
//   renderSearchResults(results);
// }

// function showHome() {
//   $('#search-page').hide();
//   $('#home-page').show();
//   $('.cat-item').removeClass('active');
//   $('#searchInput').val('');
// }

// function renderSearchResults(products) {
//   const grid = $('#searchResults');
//   grid.empty();

//   if (!products.length) {
//     grid.html('<div class="col-12 text-center py-5 text-muted"><i class="bi bi-search fs-1"></i><p class="mt-3">No products found</p></div>');
//     return;
//   }

//   products.forEach(product => grid.append(productCardHTML(product)));
// }

// function applySortFilter() {
//   const sort = $('#sortSelect').val();
//   const sorted = [...searchResultsFiltered];

//   if (sort === 'lh') sorted.sort((a, b) => a.price - b.price);
//   else if (sort === 'hl') sorted.sort((a, b) => b.price - a.price);
//   else if (sort === 'rat') sorted.sort((a, b) => b.rating - a.rating);
//   else if (sort === 'disc') sorted.sort((a, b) => discountFor(b) - discountFor(a));

//   renderSearchResults(sorted);
// }

// function filterByPrice(value) {
//   const maxPrice = parseInt(value, 10);
//   $('#priceLabel').text(formatPrice(maxPrice));
//   renderSearchResults(searchResultsFiltered.filter(product => product.price <= maxPrice));
// }

// function buildRatingFilters() {
//   const wrap = $('#ratingFilters');
//   wrap.empty();
//   [4, 3, 2, 1].forEach(rating => {
//     wrap.append(`
//       <div class="form-check">
//         <input class="form-check-input" type="checkbox" id="rat${rating}" onchange="applyRatingFilter()"/>
//         <label class="form-check-label" for="rat${rating}">${rating} stars & above</label>
//       </div>`);
//   });
// }

// function applyRatingFilter() {
//   const checked = [4, 3, 2, 1].filter(rating => $(`#rat${rating}`).prop('checked'));
//   if (!checked.length) {
//     renderSearchResults(searchResultsFiltered);
//     return;
//   }

//   const minRating = Math.min(...checked);
//   renderSearchResults(searchResultsFiltered.filter(product => product.rating >= minRating));
// }

// function populateBrandFilters(products) {
//   const brands = [...new Set(products.map(product => product.subcat))];
//   const wrap = $('#brandFilters');
//   wrap.empty();
//   brands.forEach(brand => {
//     wrap.append(`<div class="form-check"><input class="form-check-input" type="checkbox" id="br-${brand}"/><label class="form-check-label" for="br-${brand}">${brand}</label></div>`);
//   });
// }

// function openModal(id) {
//   const product = PRODUCTS.find(item => item.id === id);
//   if (!product) return;

//   currentModal = product;
//   $('#modalImg').attr('src', product.img);
//   $('#modalTitle').text(product.name);
//   $('#modalRating').html(`<i class="bi bi-star-fill" style="font-size:10px"></i> ${product.rating}`);
//   $('#modalReviews').text(`(${product.reviews.toLocaleString('en-IN')} ratings)`);
//   $('#modalPrice').text(formatPrice(product.price));
//   $('#modalOrig').text(formatPrice(product.orig));
//   $('#modalDisc').text(discountFor(product) + '% off');

//   const specs = Object.entries(product.specs || {}).map(([key, value]) =>
//     `<div class="spec-row"><span class="spec-key">${key}</span><span>${value}</span></div>`
//   ).join('');
//   $('#modalSpecs').html(specs);

//   new bootstrap.Modal('#productModal').show();
// }

// function addToCartFromModal() {
//   if (currentModal) addToCart(currentModal.id);
// }

// function buyNow() {
//   if (!currentModal) return;
//   addToCart(currentModal.id);
//   bootstrap.Modal.getInstance('#productModal')?.hide();
//   setTimeout(() => {
//     toggleCart();
//     showToast('Proceeding to checkout...');
//   }, 300);
// }

// function addToCart(id) {
//   const product = PRODUCTS.find(item => item.id === id);
//   if (!product) return;

//   const existing = cart.find(item => item.id === id);
//   if (existing) existing.qty += 1;
//   else cart.push({ id, qty: 1 });

//   saveCart();
//   updateCartBadge();
//   showToast(`${product.name.split(' ').slice(0, 3).join(' ')} added to cart`);
// }

// function removeFromCart(id) {
//   cart = cart.filter(item => item.id !== id);
//   saveCart();
//   updateCartBadge();
//   renderCart();
// }

// function changeQty(id, delta) {
//   const item = cart.find(cartItem => cartItem.id === id);
//   if (!item) return;

//   item.qty += delta;
//   if (item.qty <= 0) {
//     removeFromCart(id);
//     return;
//   }

//   saveCart();
//   updateCartBadge();
//   renderCart();
// }

// function saveCart() {
//   localStorage.setItem('fk_cart', JSON.stringify(cart));
// }

// function updateCartBadge() {
//   const total = cart.reduce((sum, item) => sum + item.qty, 0);
//   $('#cartCount').text(total);
// }

// function toggleCart() {
//   $('#cart-sidebar').toggleClass('open');
//   $('#cart-overlay').toggleClass('show');
//   if ($('#cart-sidebar').hasClass('open')) renderCart();
// }

// function renderCart() {
//   const body = $('#cartBody');
//   body.empty();

//   if (!cart.length) {
//     body.html('<div class="cart-empty"><i class="bi bi-cart-x"></i><h5 class="mt-3">Your cart is empty</h5><p>Add items to get started</p></div>');
//     $('#cartFooter').hide();
//     return;
//   }

//   let subtotal = 0;
//   cart.forEach(item => {
//     const product = PRODUCTS.find(candidate => candidate.id === item.id);
//     if (!product) return;

//     const lineTotal = product.price * item.qty;
//     subtotal += lineTotal;
//     body.append(`
//       <div class="cart-item">
//         <img src="${product.img}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/72'"/>
//         <div class="cart-item-info">
//           <div class="cart-item-name">${product.name}</div>
//           <div class="cart-item-price">${formatPrice(lineTotal)}</div>
//           <div class="qty-ctrl">
//             <button onclick="changeQty(${product.id}, -1)">-</button>
//             <span>${item.qty}</span>
//             <button onclick="changeQty(${product.id}, 1)">+</button>
//           </div>
//         </div>
//         <i class="bi bi-x-lg cart-remove" onclick="removeFromCart(${product.id})"></i>
//       </div>`);
//   });

//   $('#cartSubtotal').text(formatPrice(subtotal));
//   $('#cartTotal').text(formatPrice(subtotal));
//   $('#cartFooter').show();
// }

// function checkout() {
//   showToast('Order placed successfully!');
//   cart = [];
//   saveCart();
//   updateCartBadge();
//   toggleCart();
// }

// function toggleWish(id, button) {
//   if (wishlist.has(id)) {
//     wishlist.delete(id);
//     $(button).removeClass('active').html('<i class="bi bi-heart"></i>');
//     showToast('Removed from wishlist');
//   } else {
//     wishlist.add(id);
//     $(button).addClass('active').html('<i class="bi bi-heart-fill"></i>');
//     showToast('Added to wishlist');
//   }
//   localStorage.setItem('fk_wish', JSON.stringify([...wishlist]));
// }

// function showToast(message) {
//   const toast = $(`<div class="fk-toast">${message}</div>`);
//   $('#toast-wrap').append(toast);
//   requestAnimationFrame(() => requestAnimationFrame(() => toast.addClass('show')));
//   setTimeout(() => {
//     toast.removeClass('show');
//     setTimeout(() => toast.remove(), 300);
//   }, 2800);
// }

// Object.assign(window, {
//   addToCart,
//   addToCartFromModal,
//   applyRatingFilter,
//   applySortFilter,
//   buyNow,
//   changeQty,
//   checkout,
//   filterByPrice,
//   openModal,
//   removeFromCart,
//   runSearch,
//   selectSuggestion,
//   showHome,
//   showToast,
//   toggleCart,
//   toggleWish,
//   viewAll,
// });


// ═══════════════════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════════════════
let cart          = JSON.parse(localStorage.getItem('fk_cart')   || '[]');
let wishlist      = new Set(JSON.parse(localStorage.getItem('fk_wish')  || '[]'));
let orders        = JSON.parse(localStorage.getItem('fk_orders') || '[]');
let users         = JSON.parse(localStorage.getItem('fk_users')  || '[]');
let currentUser   = JSON.parse(localStorage.getItem('fk_current_user') || 'null');
let currentModal  = null;
let searchResultsFiltered = [];
let loginModalInst = null;


$(function () {
  buildCategoryNav();
  buildCarousel();
  buildDeals();
  buildOfferBanners();
  buildGrid('electronicsGrid', PRODUCTS.filter(p => p.cat === 'Electronics'), 6);
  buildGrid('fashionGrid',     PRODUCTS.filter(p => p.cat === 'Fashion'),     6);
  buildGrid('homeGrid',        PRODUCTS.filter(p => p.cat === 'Home'),        6);
  updateCartBadge();
  startTimer();
  setupSearch();
  buildRatingFilters();
  restoreUserSession();

  // dropdown hiding
  $(document).on('click', function (e) {
    if (!$(e.target).closest('#userDropdown').length) {
      $('#userDropdownMenu').hide();
    }
  });
});

//  HELPERS

function formatPrice(value) {
  return 'Rs. ' + value.toLocaleString('en-IN');
}

function discountFor(product) {
  return Math.round((1 - product.price / product.orig) * 100);
}

//  AUTH — LOGIN / REGISTER / LOGOUT

function openLoginModal() {
  switchToLogin();
  loginModalInst = new bootstrap.Modal('#loginModal');
  loginModalInst.show();
}

function closeLoginModal() {
  loginModalInst?.hide();
}

function switchToLogin() {
  $('#loginForm').show();
  $('#registerForm').hide();
  clearAuthErrors();
}

function switchToRegister() {
  $('#loginForm').hide();
  $('#registerForm').show();
  clearAuthErrors();
}

function clearAuthErrors() {
  $('#loginError, #registerError').hide().text('');
}

function showAuthError(id, msg) {
  $(`#${id}`).text(msg).show();
}

function togglePwd(inputId, iconId) {
  const input = $(`#${inputId}`);
  const icon  = $(`#${iconId}`);
  if (input.attr('type') === 'password') {
    input.attr('type', 'text');
    icon.removeClass('bi-eye-slash').addClass('bi-eye');
  } else {
    input.attr('type', 'password');
    icon.removeClass('bi-eye').addClass('bi-eye-slash');
  }
}

function loginUser() {
  const email    = $('#loginEmail').val().trim();
  const password = $('#loginPassword').val().trim();

  if (!email || !password) {
    showAuthError('loginError', 'Please enter both email/mobile and password.');
    return;
  }

  // Demo admin account
  if (email === 'admin@flipkart.com' && password === 'admin123') {
    setLoggedIn({ name: 'Admin', email });
    return;
  }

  const found = users.find(u => (u.email === email || u.mobile === email) && u.password === password);
  if (!found) {
    showAuthError('loginError', 'Invalid credentials. Please check and try again.');
    return;
  }

  setLoggedIn(found);
}

function registerUser() {
  const name     = $('#regName').val().trim();
  const email    = $('#regEmail').val().trim();
  const mobile   = $('#regMobile').val().trim();
  const password = $('#regPassword').val().trim();

  if (!name || !email || !mobile || !password) {
    showAuthError('registerError', 'All fields are required.');
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    showAuthError('registerError', 'Enter a valid email address.');
    return;
  }
  if (!/^\d{10}$/.test(mobile)) {
    showAuthError('registerError', 'Mobile number must be 10 digits.');
    return;
  }
  if (password.length < 6) {
    showAuthError('registerError', 'Password must be at least 6 characters.');
    return;
  }
  if (users.find(u => u.email === email)) {
    showAuthError('registerError', 'An account with this email already exists.');
    return;
  }

  const newUser = { name, email, mobile, password };
  users.push(newUser);
  localStorage.setItem('fk_users', JSON.stringify(users));
  setLoggedIn(newUser);
}

function guestLogin() {
  setLoggedIn({ name: 'Guest', email: 'guest' });
}

function setLoggedIn(user) {
  currentUser = user;
  localStorage.setItem('fk_current_user', JSON.stringify(user));
  closeLoginModal();
  updateNavForUser();
  showToast('success', `Welcome, ${user.name}!`);
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem('fk_current_user');
  updateNavForUser();
  showHome();
  showToast('info', 'You have been logged out.');
}

function restoreUserSession() {
  if (currentUser) updateNavForUser();
}

function updateNavForUser() {
  if (currentUser) {
    $('#loginNavBtn').hide();
    $('#userDropdown').show();
    const firstName = currentUser.name.split(' ')[0];
    $('#userNameNav').text(firstName);
  } else {
    $('#loginNavBtn').show();
    $('#userDropdown').hide();
    $('#userDropdownMenu').hide();
  }
}

function toggleUserMenu() {
  $('#userDropdownMenu').toggle();
}


//  CATEGORY NAV

function buildCategoryNav() {
  const nav = $('#catNav');
  nav.empty();
  CATEGORIES.forEach(category => {
    nav.append(`
      <div class="cat-item" onclick="viewAll('${category.name}')">
        <img src="${category.img}" alt="${category.name}"/>
        <span>${category.name}</span>
      </div>`);
  });
}


//  CAROUSEL
function buildCarousel() {
  const indicators = $('#carouselIndicators');
  const slides     = $('#carouselSlides');
  indicators.empty(); slides.empty();

  SLIDES.forEach((slide, index) => {
    indicators.append(`<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${index}" ${index === 0 ? 'class="active"' : ''}></button>`);
    slides.append(`
      <div class="carousel-item ${index === 0 ? 'active' : ''}">
        <div class="hero-slide">
          <img src="${slide.bg}" alt="${slide.title}" onerror="this.style.display='none'"/>
          <div class="slide-overlay">
            <span class="slide-tag">${slide.tag}</span>
            <div class="slide-title">${slide.title}</div>
            <div class="slide-sub">${slide.sub}</div>
            <a class="slide-btn" onclick="viewAll('${slide.cat}')">${slide.btn}</a>
          </div>
        </div>
      </div>`);
  });
}

//  TIMER
function startTimer() {
  let end = new Date();
  end.setHours(23, 59, 59, 0);

  function tick() {
    let diff = end - new Date();
    if (diff < 0) { end = new Date(); end.setDate(end.getDate() + 1); end.setHours(23, 59, 59, 0); diff = end - new Date(); }
    $('#th').text(String(Math.floor(diff / 3600000)).padStart(2, '0'));
    $('#tm').text(String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'));
    $('#ts').text(String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'));
  }
  tick(); setInterval(tick, 1000);
}

//  DEALS & BANNERS
function buildDeals() {
  const deals = [...PRODUCTS].sort(() => Math.random() - 0.5).slice(0, 10);
  $('#dealScroll').empty();
  deals.forEach(p => $('#dealScroll').append(productCardHTML(p)));
}

function buildOfferBanners() {
  const wrap = $('#offerBanners');
  wrap.empty();
  OFFER_BANNERS.forEach(banner => {
    wrap.append(`
      <div class="offer-banner" onclick="viewAll('${banner.cat}')" style="background:${banner.gradient}">
        <i class="bi ${banner.icon} offer-banner-icon"></i>
        <div class="offer-banner-title">${banner.title}</div>
        <div class="offer-banner-sub">${banner.sub}</div>
        <div class="offer-banner-cta">Shop Now →</div>
      </div>`);
  });
}

//  PRODUCT CARD
function productCardHTML(product) {
  const disc   = discountFor(product);
  const inWish = wishlist.has(product.id);

  return `
    <div class="prod-card" id="pc-${product.id}">
      <div class="prod-img-wrap" onclick="openModal(${product.id})">
        <img src="${product.img}" alt="${product.name}" loading="lazy" />
        <span class="prod-badge">${disc}% off</span>
        <button class="wishlist-btn ${inWish ? 'active' : ''}" onclick="event.stopPropagation(); toggleWish(${product.id}, this)">
          <i class="bi bi-heart${inWish ? '-fill' : ''}"></i>
        </button>
      </div>
      <div class="prod-info" onclick="openModal(${product.id})">
        <div class="prod-name">${product.name}</div>
        <div class="prod-rating">
          <span class="rating-badge"><i class="bi bi-star-fill" style="font-size:9px"></i> ${product.rating}</span>
          <span class="rating-count">(${product.reviews.toLocaleString('en-IN')})</span>
        </div>
        <div class="prod-price">
          <span class="price-curr">${formatPrice(product.price)}</span>
          <span class="price-orig">${formatPrice(product.orig)}</span>
          <span class="price-disc">${disc}% off</span>
        </div>
      </div>
      <button class="prod-add-btn" onclick="addToCart(${product.id})">
        <i class="bi bi-cart-plus me-1"></i>Add to Cart
      </button>
    </div>`;
}

function buildGrid(containerId, products, limit) {
  const container = $(`#${containerId}`);
  container.empty();
  products.slice(0, limit).forEach(p => container.append(productCardHTML(p)));
}

//  SEARCH
function setupSearch() {
  const input       = $('#searchInput');
  const box         = $('#searchBox');
  const suggestions = $('#searchSuggestions');

  input.on('input', function () {
    const query = this.value.trim().toLowerCase();
    suggestions.empty();
    if (!query) { box.removeClass('active'); return; }

    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.cat.toLowerCase().includes(query) ||
      p.subcat.toLowerCase().includes(query)
    ).slice(0, 6);

    if (!matches.length) { box.removeClass('active'); return; }

    matches.forEach(p => {
      const escaped = p.name.replace(/'/g, "\\'");
      suggestions.append(`<li onclick="selectSuggestion('${escaped}')"><i class="bi bi-search text-muted"></i>${p.name}</li>`);
    });
    box.addClass('active');
  });

  input.on('keydown', e => { if (e.key === 'Enter') runSearch(); });

  $(document).on('click', e => {
    if (!$(e.target).closest('#searchBox').length) box.removeClass('active');
  });
}

function selectSuggestion(name) {
  $('#searchInput').val(name);
  $('#searchBox').removeClass('active');
  runSearch();
}

function runSearch() {
  const query = $('#searchInput').val().trim().toLowerCase();
  if (!query) return;
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.cat.toLowerCase().includes(query) ||
    p.subcat.toLowerCase().includes(query)
  );
  showSearchPage(results, query);
}

function viewAll(category) {
  $('.cat-item').removeClass('active');
  $('.cat-item').filter(function () {
    return $(this).text().trim() === category;
  }).addClass('active');

  const results = category === 'deals'
    ? [...PRODUCTS].sort(() => Math.random() - 0.5)
    : PRODUCTS.filter(p =>
        p.cat === category ||
        p.subcat === category ||
        p.name.toLowerCase().includes(category.toLowerCase())
      );

  showSearchPage(results, category);
}

function showSearchPage(results, query) {
  searchResultsFiltered = results;
  hideAllPages();
  $('#search-page').show();
  $('#searchResultTitle').text(`${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`);
  $('#priceRange').val(200000);
  $('#priceLabel').text(formatPrice(200000));
  $('#sortSelect').val('rel');
  $('[id^="rat"]').prop('checked', false);
  populateBrandFilters(results);
  renderSearchResults(results);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderSearchResults(products) {
  const grid = $('#searchResults');
  grid.empty();
  if (!products.length) {
    grid.html(`
      <div class="col-12 text-center py-5 text-muted">
        <i class="bi bi-search fs-1"></i>
        <p class="mt-3 fs-5">No products found</p>
        <button class="fk-primary-btn mt-2" onclick="showHome()">Go to Home</button>
      </div>`);
    return;
  }
  products.forEach(p => grid.append(productCardHTML(p)));
}

function applySortFilter() {
  const sort   = $('#sortSelect').val();
  const sorted = [...searchResultsFiltered];
  if (sort === 'lh')   sorted.sort((a, b) => a.price - b.price);
  else if (sort === 'hl')   sorted.sort((a, b) => b.price - a.price);
  else if (sort === 'rat')  sorted.sort((a, b) => b.rating - a.rating);
  else if (sort === 'disc') sorted.sort((a, b) => discountFor(b) - discountFor(a));
  renderSearchResults(sorted);
}

function filterByPrice(value) {
  $('#priceLabel').text(formatPrice(parseInt(value, 10)));
  renderSearchResults(searchResultsFiltered.filter(p => p.price <= parseInt(value, 10)));
}

function buildRatingFilters() {
  const wrap = $('#ratingFilters');
  wrap.empty();
  [4, 3, 2, 1].forEach(rating => {
    wrap.append(`
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="rat${rating}" onchange="applyRatingFilter()"/>
        <label class="form-check-label" for="rat${rating}">${rating} stars & above</label>
      </div>`);
  });
}

function applyRatingFilter() {
  const checked = [4, 3, 2, 1].filter(r => $(`#rat${r}`).prop('checked'));
  if (!checked.length) { renderSearchResults(searchResultsFiltered); return; }
  const min = Math.min(...checked);
  renderSearchResults(searchResultsFiltered.filter(p => p.rating >= min));
}

function populateBrandFilters(products) {
  const brands = [...new Set(products.map(p => p.subcat))];
  const wrap   = $('#brandFilters');
  wrap.empty();
  brands.forEach(b => {
    wrap.append(`<div class="form-check"><input class="form-check-input" type="checkbox" id="br-${b}"/><label class="form-check-label" for="br-${b}">${b}</label></div>`);
  });
}

//  PAGE NAVIGATION
function hideAllPages() {
  $('#home-page, #search-page, #wishlist-page, #orders-page, #offers-page').hide();
  $('.cat-item').removeClass('active');
}

function showHome() {
  hideAllPages();
  $('#home-page').show();
  $('#searchInput').val('');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showWishlistPage() {
  hideAllPages();
  $('#wishlist-page').show();
  renderWishlistPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderWishlistPage() {
  const wishItems = PRODUCTS.filter(p => wishlist.has(p.id));
  $('#wishCount').text(wishItems.length);

  if (!wishItems.length) {
    $('#wishlistGrid').empty();
    $('#wishlistEmpty').show();
  } else {
    $('#wishlistEmpty').hide();
    const grid = $('#wishlistGrid');
    grid.empty();
    wishItems.forEach(p => grid.append(productCardHTML(p)));
  }
}

function showOrdersPage() {
  hideAllPages();
  $('#orders-page').show();
  renderOrdersPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderOrdersPage() {
  const list = $('#ordersList');
  list.empty();

  if (!orders.length) {
    list.html(`
      <div class="empty-page">
        <i class="bi bi-box-seam" style="font-size:72px;color:#e0e0e0;"></i>
        <h4 class="mt-3">No orders yet</h4>
        <p class="text-muted">You haven't placed any orders.</p>
        <button class="fk-primary-btn mt-2" onclick="showHome()">Start Shopping</button>
      </div>`);
    return;
  }

  orders.slice().reverse().forEach((order, i) => {
    const itemsHTML = order.items.map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return '';
      return `
        <div class="order-item">
          <img src="${p.img}" alt="${p.name}" />
          <div>
            <div class="order-item-name">${p.name}</div>
            <div class="order-item-meta">Qty: ${item.qty} · ${formatPrice(p.price * item.qty)}</div>
          </div>
        </div>`;
    }).join('');

    const statusClass = order.status === 'Delivered' ? 'status-delivered'
                      : order.status === 'Shipped'   ? 'status-shipped'
                      : 'status-placed';

    list.append(`
      <div class="order-card">
        <div class="order-card-header">
          <div>
            <span class="order-id">Order #${order.id}</span>
            <span class="order-date">${order.date}</span>
          </div>
          <div class="d-flex align-items-center gap-3">
            <span class="order-total fw-bold">${formatPrice(order.total)}</span>
            <span class="order-status ${statusClass}">${order.status}</span>
          </div>
        </div>
        <div class="order-items">${itemsHTML}</div>
        <div class="order-card-footer">
          <span class="text-muted" style="font-size:12px"><i class="bi bi-truck me-1"></i>Free Delivery · ${order.eta}</span>
          <button class="order-track-btn" onclick="showToast('info','Tracking not available in demo')">Track Order</button>
        </div>
      </div>`);
  });
}

function showOffersPage() {
  hideAllPages();
  $('#offers-page').show();
  const discounted = [...PRODUCTS].sort((a, b) => discountFor(b) - discountFor(a));
  const grid = $('#offersGrid');
  grid.empty();
  discounted.forEach(p => grid.append(productCardHTML(p)));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

//  PRODUCT MODAL

function openModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  currentModal = product;

  const disc   = discountFor(product);
  const inWish = wishlist.has(product.id);

  $('#modalImg').attr('src', product.img);
  $('#modalTitle').text(product.name);
  $('#modalRating').html(`<i class="bi bi-star-fill" style="font-size:10px"></i> ${product.rating}`);
  $('#modalReviews').text(`(${product.reviews.toLocaleString('en-IN')} ratings)`);
  $('#modalPrice').text(formatPrice(product.price));
  $('#modalOrig').text(formatPrice(product.orig));
  $('#modalDisc').text(disc + '% off');

  // Wishlist button state
  const $wb = $('#modalWishBtn');
  if (inWish) {
    $wb.html('<i class="bi bi-heart-fill me-1" style="color:var(--fk-red)"></i> Wishlisted').addClass('wishlisted');
  } else {
    $wb.html('<i class="bi bi-heart me-1"></i> Add to Wishlist').removeClass('wishlisted');
  }

  const specs = Object.entries(product.specs || {}).map(([key, val]) =>
    `<div class="spec-row"><span class="spec-key">${key}</span><span>${val}</span></div>`
  ).join('');
  $('#modalSpecs').html(specs);

  new bootstrap.Modal('#productModal').show();
}

function addToCartFromModal() {
  if (currentModal) addToCart(currentModal.id);
}

function toggleWishFromModal() {
  if (!currentModal) return;
  const fakeBtn = document.createElement('button');
  fakeBtn.className = wishlist.has(currentModal.id) ? 'wishlist-btn active' : 'wishlist-btn';
  toggleWish(currentModal.id, fakeBtn);

  // Re-render the modal wishlist button
  const inWish = wishlist.has(currentModal.id);
  const $wb    = $('#modalWishBtn');
  if (inWish) {
    $wb.html('<i class="bi bi-heart-fill me-1" style="color:var(--fk-red)"></i> Wishlisted').addClass('wishlisted');
  } else {
    $wb.html('<i class="bi bi-heart me-1"></i> Add to Wishlist').removeClass('wishlisted');
  }

  // Refresh wishlist page card if it's showing
  $(`#pc-${currentModal.id} .wishlist-btn`).toggleClass('active', inWish)
    .html(`<i class="bi bi-heart${inWish ? '-fill' : ''}"></i>`);
}

function buyNow() {
  if (!currentModal) return;
  addToCart(currentModal.id);
  bootstrap.Modal.getInstance('#productModal')?.hide();
  setTimeout(() => { toggleCart(); showToast('info', 'Proceed to checkout from your cart →'); }, 300);
}

//  CART

function addToCart(id) {
  const product  = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  updateCartBadge();
  showToast('cart', `${product.name.split(' ').slice(0, 3).join(' ')} added to cart`);
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart(); updateCartBadge(); renderCart();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart(); updateCartBadge(); renderCart();
}

function saveCart() { localStorage.setItem('fk_cart', JSON.stringify(cart)); }

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  $('#cartCount').text(total);
}

function toggleCart() {
  $('#cart-sidebar').toggleClass('open');
  $('#cart-overlay').toggleClass('show');
  if ($('#cart-sidebar').hasClass('open')) renderCart();
}

function renderCart() {
  const body = $('#cartBody');
  body.empty();

  if (!cart.length) {
    body.html(`
      <div class="cart-empty">
        <i class="bi bi-cart-x"></i>
        <h5 class="mt-3">Your cart is empty</h5>
        <p>Add items to get started</p>
        <button class="fk-primary-btn mt-2" onclick="toggleCart();showHome()">Shop Now</button>
      </div>`);
    $('#cartFooter').hide();
    return;
  }

  let subtotal = 0;
  cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    const lineTotal = p.price * item.qty;
    subtotal += lineTotal;
    body.append(`
      <div class="cart-item">
        <img src="${p.img}" alt="${p.name}"  onclick="openModal(${p.id})"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${formatPrice(lineTotal)}</div>
          <div style="font-size:11px;color:var(--fk-gray);margin-bottom:6px">${formatPrice(p.price)} each · ${discountFor(p)}% off</div>
          <div class="qty-ctrl">
            <button onclick="changeQty(${p.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button onclick="changeQty(${p.id}, 1)">+</button>
          </div>
        </div>
        <i class="bi bi-x-lg cart-remove" onclick="removeFromCart(${p.id})" title="Remove"></i>
      </div>`);
  });

  $('#cartSubtotal').text(formatPrice(subtotal));
  $('#cartTotal').text(formatPrice(subtotal));
  $('#cartFooter').show();
}

function checkout() {
  if (!cart.length) return;

  const subtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const order = {
    id:    'FK' + Date.now(),
    date:  new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
    items: [...cart],
    total: subtotal,
    status:'Order Placed',
    eta:   'Estimated delivery: ' + new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { day:'2-digit', month:'short' }),
  };

  orders.push(order);
  localStorage.setItem('fk_orders', JSON.stringify(orders));

  cart = [];
  saveCart();
  updateCartBadge();
  toggleCart();

  $('#checkoutMsg').text(`Order #${order.id} placed! Delivery by ${order.eta.replace('Estimated delivery: ','')}`);
  new bootstrap.Modal('#checkoutModal').show();
}

//  WISHLIST

function toggleWish(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    $(btn).removeClass('active').html('<i class="bi bi-heart"></i>');
    showToast('info', 'Removed from wishlist');
  } else {
    wishlist.add(id);
    $(btn).addClass('active').html('<i class="bi bi-heart-fill"></i>');
    showToast('wish', 'Added to Wishlist');
  }
  localStorage.setItem('fk_wish', JSON.stringify([...wishlist]));

  // Keep wishlist page in sync if open
  if ($('#wishlist-page').is(':visible')) renderWishlistPage();
}

// ═══════════════════════════════════════════════════════
//  TOAST  (type: 'success' | 'error' | 'cart' | 'wish' | 'info')
// ═══════════════════════════════════════════════════════
const TOAST_ICONS = {
  success: '<i class="bi bi-check-circle-fill"></i>',
  error:   '<i class="bi bi-x-circle-fill"></i>',
  cart:    '<i class="bi bi-cart-check-fill"></i>',
  wish:    '<i class="bi bi-heart-fill"></i>',
  info:    '<i class="bi bi-info-circle-fill"></i>',
};
const TOAST_COLORS = {
  success: '#26a541',
  error:   '#ff6161',
  cart:    '#2874f0',
  wish:    '#ff4081',
  info:    '#555',
};

function showToast(type, message) {
  
  if (message === undefined) {
    message = type;
    type = 'info';
  }

  const icon  = TOAST_ICONS[type]  || TOAST_ICONS.info;
  const color = TOAST_COLORS[type] || TOAST_COLORS.info;

  const toast = $(`
    <div class="fk-toast" style="border-left:4px solid ${color};">
      <span style="color:${color};font-size:16px;">${icon}</span>
      <span>${message}</span>
    </div>`);

  $('#toast-wrap').append(toast);
  requestAnimationFrame(() => requestAnimationFrame(() => toast.addClass('show')));
  setTimeout(() => { toast.removeClass('show'); setTimeout(() => toast.remove(), 300); }, 2800);
}

//  GLOBAL EXPORTS (so onclick="" in HTML can reach them)
Object.assign(window, {
  addToCart, addToCartFromModal, applyRatingFilter, applySortFilter,
  buyNow, changeQty, checkout, closeLoginModal, filterByPrice,
  guestLogin, loginUser, logoutUser, openLoginModal, openModal,
  registerUser, removeFromCart, renderWishlistPage, runSearch,
  selectSuggestion, showHome, showOffersPage, showOrdersPage,
  showToast, showWishlistPage, switchToLogin, switchToRegister,
  toggleCart, togglePwd, toggleUserMenu, toggleWish, toggleWishFromModal,
  viewAll,
});
