import { PRODUCTS } from '../data.js';
import { currentModal, setCurrentModal, wishlist } from './state.js';
import { discountFor, formatPrice } from './utils.js';
import { addToCart, toggleCart } from './cart.js';
import { toggleWish } from './wishlist.js';
import { showToast } from './toast.js';

export function openModal(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  setCurrentModal(product);

  const disc = discountFor(product);
  const inWish = wishlist.has(product.id);

  $('#modalImg').attr('src', product.img);
  $('#modalTitle').text(product.name);
  $('#modalRating').html(`<i class="bi bi-star-fill" style="font-size:10px"></i> ${product.rating}`);
  $('#modalReviews').text(`(${product.reviews.toLocaleString('en-IN')} ratings)`);
  $('#modalPrice').text(formatPrice(product.price));
  $('#modalOrig').text(formatPrice(product.orig));
  $('#modalDisc').text(disc + '% off');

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

export function addToCartFromModal() {
  if (currentModal) addToCart(currentModal.id);
}

export function toggleWishFromModal() {
  if (!currentModal) return;
  const fakeBtn = document.createElement('button');
  fakeBtn.className = wishlist.has(currentModal.id) ? 'wishlist-btn active' : 'wishlist-btn';
  toggleWish(currentModal.id, fakeBtn);

  const inWish = wishlist.has(currentModal.id);
  const $wb = $('#modalWishBtn');
  if (inWish) {
    $wb.html('<i class="bi bi-heart-fill me-1" style="color:var(--fk-red)"></i> Wishlisted').addClass('wishlisted');
  } else {
    $wb.html('<i class="bi bi-heart me-1"></i> Add to Wishlist').removeClass('wishlisted');
  }

  $(`#pc-${currentModal.id} .wishlist-btn`).toggleClass('active', inWish)
    .html(`<i class="bi bi-heart${inWish ? '-fill' : ''}"></i>`);
}

export function buyNow() {
  if (!currentModal) return;
  addToCart(currentModal.id);
  bootstrap.Modal.getInstance('#productModal')?.hide();
  setTimeout(() => { toggleCart(); showToast('info', 'Proceed to checkout from your cart &rarr;'); }, 300);
}
