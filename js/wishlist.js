import { wishlist, saveWishlist } from './state.js';
import { renderWishlistPage } from './pages.js';
import { showToast } from './toast.js';

export function toggleWish(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    $(btn).removeClass('active').html('<i class="bi bi-heart"></i>');
    showToast('info', 'Removed from wishlist');
  } else {
    wishlist.add(id);
    $(btn).addClass('active').html('<i class="bi bi-heart-fill"></i>');
    showToast('wish', 'Added to Wishlist');
  }
  saveWishlist();

  if ($('#wishlist-page').is(':visible')) renderWishlistPage();
}
