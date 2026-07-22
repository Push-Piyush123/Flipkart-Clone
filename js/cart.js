import { PRODUCTS } from '../data.js';
import { cart, orders, saveCart, saveOrders, setCart } from './state.js';
import { discountFor, formatPrice } from './utils.js';
import { showToast } from './toast.js';

export function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ id, qty: 1 });
  saveCart();
  updateCartBadge();
  showToast('cart', `${product.name.split(' ').slice(0, 3).join(' ')} added to cart`);
}

export function removeFromCart(id) {
  setCart(cart.filter(c => c.id !== id));
  saveCart();
  updateCartBadge();
  renderCart();
}

export function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCartBadge();
  renderCart();
}

export function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  $('#cartCount').text(total);
}

export function toggleCart() {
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
        <img src="${p.img}" alt="${p.name}" onclick="openModal(${p.id})"/>
        <div class="cart-item-info">
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${formatPrice(lineTotal)}</div>
          <div style="font-size:11px;color:var(--fk-gray);margin-bottom:6px">${formatPrice(p.price)} each &middot; ${discountFor(p)}% off</div>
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

export function checkout() {
  if (!cart.length) return;

  const subtotal = cart.reduce((sum, item) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);

  const order = {
    id: 'FK' + Date.now(),
    date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    items: [...cart],
    total: subtotal,
    status: 'Order Placed',
    eta: 'Estimated delivery: ' + new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
  };

  orders.push(order);
  saveOrders();

  setCart([]);
  saveCart();
  updateCartBadge();
  toggleCart();

  $('#checkoutMsg').text(`Order #${order.id} placed! Delivery by ${order.eta.replace('Estimated delivery: ', '')}`);
  new bootstrap.Modal('#checkoutModal').show();
}
