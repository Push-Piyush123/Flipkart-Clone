export function formatPrice(value) {
  return 'Rs. ' + value.toLocaleString('en-IN');
}

export function discountFor(product) {
  return Math.round((1 - product.price / product.orig) * 100);
}
