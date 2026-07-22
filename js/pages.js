import { PRODUCTS } from '../data.js';
import { orders, wishlist } from './state.js';
import { productCardHTML } from './productView.js';
import { discountFor, formatPrice } from './utils.js';

export function hideAllPages() {
  $('#home-page, #search-page, #wishlist-page, #orders-page, #offers-page').hide();
  $('.cat-item').removeClass('active');
}

export function showHome() {
  hideAllPages();
  $('#home-page').show();
  $('#searchInput').val('');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function showWishlistPage() {
  hideAllPages();
  $('#wishlist-page').show();
  renderWishlistPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function renderWishlistPage() {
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

export function showOrdersPage() {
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

  orders.slice().reverse().forEach(order => {
    const itemsHTML = order.items.map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return '';
      return `
        <div class="order-item">
          <img src="${p.img}" alt="${p.name}" />
          <div>
            <div class="order-item-name">${p.name}</div>
            <div class="order-item-meta">Qty: ${item.qty} &middot; ${formatPrice(p.price * item.qty)}</div>
          </div>
        </div>`;
    }).join('');

    const statusClass = order.status === 'Delivered' ? 'status-delivered'
                      : order.status === 'Shipped' ? 'status-shipped'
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
          <span class="text-muted" style="font-size:12px"><i class="bi bi-truck me-1"></i>Free Delivery &middot; ${order.eta}</span>
          <button class="order-track-btn" onclick="showToast('info','Tracking not available in demo')">Track Order</button>
        </div>
      </div>`);
  });
}

export function showOffersPage() {
  hideAllPages();
  $('#offers-page').show();
  const discounted = [...PRODUCTS].sort((a, b) => discountFor(b) - discountFor(a));
  const grid = $('#offersGrid');
  grid.empty();
  discounted.forEach(p => grid.append(productCardHTML(p)));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
