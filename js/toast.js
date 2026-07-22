const TOAST_ICONS = {
  success: '<i class="bi bi-check-circle-fill"></i>',
  error: '<i class="bi bi-x-circle-fill"></i>',
  cart: '<i class="bi bi-cart-check-fill"></i>',
  wish: '<i class="bi bi-heart-fill"></i>',
  info: '<i class="bi bi-info-circle-fill"></i>',
};

const TOAST_COLORS = {
  success: '#26a541',
  error: '#ff6161',
  cart: '#2874f0',
  wish: '#ff4081',
  info: '#555',
};

export function showToast(type, message) {
  if (message === undefined) {
    message = type;
    type = 'info';
  }

  const icon = TOAST_ICONS[type] || TOAST_ICONS.info;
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
