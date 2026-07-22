import { PRODUCTS } from './data.js';
import { openLoginModal, closeLoginModal, switchToLogin, switchToRegister, togglePwd, loginUser, registerUser, guestLogin, logoutUser, restoreUserSession, toggleUserMenu } from './js/auth.js';
import { addToCart, changeQty, checkout, removeFromCart, toggleCart, updateCartBadge } from './js/cart.js';
import { addToCartFromModal, buyNow, openModal, toggleWishFromModal } from './js/modal.js';
import { showHome, showOffersPage, showOrdersPage, showWishlistPage, renderWishlistPage } from './js/pages.js';
import { buildCarousel, buildCategoryNav, buildDeals, buildGrid, buildOfferBanners, startTimer } from './js/productView.js';
import { applyRatingFilter, applySortFilter, buildRatingFilters, filterByPrice, runSearch, selectSuggestion, setupSearch, viewAll } from './js/search.js';
import { showToast } from './js/toast.js';
import { toggleWish } from './js/wishlist.js';

$(function () {
  buildCategoryNav();
  buildCarousel();
  buildDeals();
  buildOfferBanners();
  buildGrid('electronicsGrid', PRODUCTS.filter(p => p.cat === 'Electronics'), 6);
  buildGrid('fashionGrid', PRODUCTS.filter(p => p.cat === 'Fashion'), 6);
  buildGrid('homeGrid', PRODUCTS.filter(p => p.cat === 'Home'), 6);
  updateCartBadge();
  startTimer();
  setupSearch();
  buildRatingFilters();
  restoreUserSession();

  $(document).on('click', function (e) {
    if (!$(e.target).closest('#userDropdown').length) {
      $('#userDropdownMenu').hide();
    }
  });
});

Object.assign(window, {
  addToCart,
  addToCartFromModal,
  applyRatingFilter,
  applySortFilter,
  buyNow,
  changeQty,
  checkout,
  closeLoginModal,
  filterByPrice,
  guestLogin,
  loginUser,
  logoutUser,
  openLoginModal,
  openModal,
  registerUser,
  removeFromCart,
  renderWishlistPage,
  runSearch,
  selectSuggestion,
  showHome,
  showOffersPage,
  showOrdersPage,
  showToast,
  showWishlistPage,
  switchToLogin,
  switchToRegister,
  toggleCart,
  togglePwd,
  toggleUserMenu,
  toggleWish,
  toggleWishFromModal,
  viewAll,
});
