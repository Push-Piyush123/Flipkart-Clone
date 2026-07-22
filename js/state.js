export let cart = JSON.parse(localStorage.getItem('fk_cart') || '[]');
export let wishlist = new Set(JSON.parse(localStorage.getItem('fk_wish') || '[]'));
export let orders = JSON.parse(localStorage.getItem('fk_orders') || '[]');
export let users = JSON.parse(localStorage.getItem('fk_users') || '[]');
export let currentUser = JSON.parse(localStorage.getItem('fk_current_user') || 'null');
export let currentModal = null;

export function setCart(nextCart) {
  cart = nextCart;
}

export function setOrders(nextOrders) {
  orders = nextOrders;
}

export function setCurrentUser(user) {
  currentUser = user;
}

export function setCurrentModal(product) {
  currentModal = product;
}

export function saveCart() {
  localStorage.setItem('fk_cart', JSON.stringify(cart));
}

export function saveWishlist() {
  localStorage.setItem('fk_wish', JSON.stringify([...wishlist]));
}

export function saveOrders() {
  localStorage.setItem('fk_orders', JSON.stringify(orders));
}

export function saveUsers() {
  localStorage.setItem('fk_users', JSON.stringify(users));
}
