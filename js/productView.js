import { CATEGORIES, OFFER_BANNERS, PRODUCTS, SLIDES } from '../data.js';
import { wishlist } from './state.js';
import { discountFor, formatPrice } from './utils.js';

export function buildCategoryNav() {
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

export function buildCarousel() {
  const indicators = $('#carouselIndicators');
  const slides = $('#carouselSlides');
  indicators.empty();
  slides.empty();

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

export function startTimer() {
  let end = new Date();
  end.setHours(23, 59, 59, 0);

  function tick() {
    let diff = end - new Date();
    if (diff < 0) {
      end = new Date();
      end.setDate(end.getDate() + 1);
      end.setHours(23, 59, 59, 0);
      diff = end - new Date();
    }
    $('#th').text(String(Math.floor(diff / 3600000)).padStart(2, '0'));
    $('#tm').text(String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0'));
    $('#ts').text(String(Math.floor((diff % 60000) / 1000)).padStart(2, '0'));
  }
  tick();
  setInterval(tick, 1000);
}

export function buildDeals() {
  const deals = [...PRODUCTS].sort(() => Math.random() - 0.5).slice(0, 10);
  $('#dealScroll').empty();
  deals.forEach(p => $('#dealScroll').append(productCardHTML(p)));
}

export function buildOfferBanners() {
  const wrap = $('#offerBanners');
  wrap.empty();
  OFFER_BANNERS.forEach(banner => {
    wrap.append(`
      <div class="offer-banner" onclick="viewAll('${banner.cat}')" style="background:${banner.gradient}">
        <i class="bi ${banner.icon} offer-banner-icon"></i>
        <div class="offer-banner-title">${banner.title}</div>
        <div class="offer-banner-sub">${banner.sub}</div>
        <div class="offer-banner-cta">Shop Now &rarr;</div>
      </div>`);
  });
}

export function productCardHTML(product) {
  const disc = discountFor(product);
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

export function buildGrid(containerId, products, limit) {
  const container = $(`#${containerId}`);
  container.empty();
  products.slice(0, limit).forEach(p => container.append(productCardHTML(p)));
}
