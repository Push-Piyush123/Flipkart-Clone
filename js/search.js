import { PRODUCTS } from '../data.js';
import { productCardHTML } from './productView.js';
import { hideAllPages } from './pages.js';
import { discountFor, formatPrice } from './utils.js';

let searchResultsFiltered = [];

export function setupSearch() {
  const input = $('#searchInput');
  const box = $('#searchBox');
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

export function selectSuggestion(name) {
  $('#searchInput').val(name);
  $('#searchBox').removeClass('active');
  runSearch();
}

export function runSearch() {
  const query = $('#searchInput').val().trim().toLowerCase();
  if (!query) return;
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.cat.toLowerCase().includes(query) ||
    p.subcat.toLowerCase().includes(query)
  );
  showSearchPage(results, query);
}

export function viewAll(category) {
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

export function applySortFilter() {
  const sort = $('#sortSelect').val();
  const sorted = [...searchResultsFiltered];
  if (sort === 'lh') sorted.sort((a, b) => a.price - b.price);
  else if (sort === 'hl') sorted.sort((a, b) => b.price - a.price);
  else if (sort === 'rat') sorted.sort((a, b) => b.rating - a.rating);
  else if (sort === 'disc') sorted.sort((a, b) => discountFor(b) - discountFor(a));
  renderSearchResults(sorted);
}

export function filterByPrice(value) {
  $('#priceLabel').text(formatPrice(parseInt(value, 10)));
  renderSearchResults(searchResultsFiltered.filter(p => p.price <= parseInt(value, 10)));
}

export function buildRatingFilters() {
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

export function applyRatingFilter() {
  const checked = [4, 3, 2, 1].filter(r => $(`#rat${r}`).prop('checked'));
  if (!checked.length) { renderSearchResults(searchResultsFiltered); return; }
  const min = Math.min(...checked);
  renderSearchResults(searchResultsFiltered.filter(p => p.rating >= min));
}

function populateBrandFilters(products) {
  const brands = [...new Set(products.map(p => p.subcat))];
  const wrap = $('#brandFilters');
  wrap.empty();
  brands.forEach(b => {
    wrap.append(`<div class="form-check"><input class="form-check-input" type="checkbox" id="br-${b}"/><label class="form-check-label" for="br-${b}">${b}</label></div>`);
  });
}
