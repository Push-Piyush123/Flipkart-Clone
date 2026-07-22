# Flipkart Clone

A responsive Flipkart-style e-commerce UI built with HTML, CSS, Bootstrap, JavaScript, and jQuery. The project includes product browsing, search, filters, wishlist, cart, checkout flow, login/register UI, and localStorage-based persistence.

## Tech Stack

| Technology | Use |
| --- | --- |
| HTML5 | Page structure |
| CSS3 | Custom styling and responsive layout |
| Bootstrap 5 | Grid, carousel, modals, utilities |
| Bootstrap Icons | UI icons |
| jQuery 3.7 | DOM updates and event handling |
| JavaScript ES Modules | Modular app logic |
| localStorage | Cart, wishlist, orders, and user session data |

## Features

- Sticky Flipkart-style navbar
- Product search with suggestions
- Category navigation
- Bootstrap hero carousel
- Deals of the day with countdown timer
- Offer banners
- Product cards with rating, price, discount, wishlist, and add-to-cart actions
- Search results page with price, rating, category filters, and sorting
- Product detail modal
- Cart sidebar with quantity controls and checkout
- Wishlist page
- Orders page
- Login, register, guest login, and logout flow
- Toast notifications
- Responsive layout for desktop, tablet, and mobile screens

## Project Structure

```text
Flipkart_clone/
|-- index.html
|-- styles.css
|-- data.js
|-- app.js
|-- js/
|   |-- auth.js
|   |-- cart.js
|   |-- modal.js
|   |-- pages.js
|   |-- productView.js
|   |-- search.js
|   |-- state.js
|   |-- toast.js
|   |-- utils.js
|   `-- wishlist.js
`-- images/
```

## JavaScript Modules

| File | Responsibility |
| --- | --- |
| `app.js` | Main entry point, app initialization, and global browser handlers |
| `data.js` | Categories, carousel slides, products, and offer banner data |
| `js/state.js` | Shared state and localStorage helpers |
| `js/utils.js` | Common helper functions |
| `js/auth.js` | Login, register, guest login, logout, and navbar user state |
| `js/productView.js` | Category nav, carousel, product grids, cards, deals, and banners |
| `js/search.js` | Search, suggestions, filters, sorting, and category result pages |
| `js/pages.js` | Home, wishlist, orders, and offers page navigation/rendering |
| `js/modal.js` | Product detail modal actions |
| `js/cart.js` | Cart sidebar, quantity updates, checkout, and order creation |
| `js/wishlist.js` | Wishlist toggle and persistence |
| `js/toast.js` | Toast notification rendering |

## Run Locally

Because the project uses modern ES module imports, run it through a local server instead of opening `index.html` directly.

Using Python:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500/index.html
```

If Python is not available, any static server works. For example, use the Live Server extension in VS Code.

## Product Data

The app includes 18 demo products across:

- Electronics
- Fashion
- Home and Kitchen

Each product contains name, category, subcategory, price, original price, image, rating, reviews, and specifications.

## Notes

- This is a frontend-only project.
- Data is stored in the browser using `localStorage`.
- No backend, database, build tool, or framework is required.
- Bootstrap and jQuery are loaded from CDN.

## License

This project is for educational purposes only. Flipkart branding belongs to Flipkart Internet Pvt. Ltd. This clone is not affiliated with or endorsed by Flipkart.
