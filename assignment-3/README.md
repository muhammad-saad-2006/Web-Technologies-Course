# Assignment 3 — Making It Interactive

**Reference site:** Allbirds — https://www.allbirds.com/  
**Reference site note:** Same reference site as Assignment 2.  
**Implementation:** HTML, CSS and plain JavaScript (ES6+)  
**Data source:** `products.json` loaded with the Fetch API

Assignment 3 builds on the static Allbirds storefront created in Assignment 2. It keeps the same visual direction, product imagery and responsive layout, then adds dynamically loaded products, a working shopping cart and client-side checkout validation.

This is a browser-side project. It does not use Node.js, Express, EJS, React, a database or a payment service.

---

## Features

### 1. Dynamic Best Sellers

- The eight Best Sellers shown in Assignment 2 are stored in `products.json`.
- `script.js` requests the JSON file with `fetch()` when the page loads.
- JavaScript creates the product cards and inserts them into the homepage.
- Each card links to the shared product detail page with its product ID in the URL, for example:
  - `product.html?id=womens-cruiser-slip-on`
  - `product.html?id=mens-cruiser`
- The product detail page reads the ID from the query string and displays the matching product name, colour, price and image.
- Size options are stored with each product record and displayed on the product detail page.

### 2. Add to Cart

- The homepage's Quick Add buttons and the product detail page's Add to Cart button add products to the cart.
- The product detail page asks the customer to select a shoe size before adding a product.
- The selected product, colour, price, image, quantity and selected size are stored in the browser cart.
- The header cart badge displays the total number of units.
- Cart data is persisted in `localStorage` so it remains available when the customer opens another page or refreshes the browser.

### 3. Shopping Cart

The `cart.html` page displays the stored cart items and supports:

- Increasing and decreasing item quantities.
- Removing an item.
- Showing the selected size, colour and product image.
- Calculating the subtotal and estimated total.
- Showing an empty-cart message when there are no items.
- Displaying a free-shipping progress message based on the $100 demonstration threshold.

The cart implementation uses JavaScript array methods:

- `map()` to render the cart item list.
- `filter()` to remove an item.
- `reduce()` to calculate the item count and subtotal.

### 4. Checkout Validation

The `checkout.html` page contains the required delivery fields:

- Full name
- Email address
- Phone number
- Delivery address

The `checkout.js` file validates these fields in the browser and shows an inline message when a value is invalid. Regular expressions are used for the name, email, phone and address checks. An invalid form is not submitted.

This is a front-end assignment demonstration only. A valid form displays a confirmation message; it does not create a real order, store customer details on a server or collect payment.

---

## Project Structure

```text
assignment-3/
│
├── index.html
├── product.html
├── cart.html
├── checkout.html
│
├── style.css
├── script.js
├── cart.js
├── checkout.js
├── products.json
├── README.md
│
└── images/
    ├── allbirds-logo.png
    ├── hero-campaign.png
    ├── hero-campaign-mobile.png
    ├── Best Sellers/
    ├── Cards/
    └── Featured Cards/
```

### Main files

| File | Purpose |
| --- | --- |
| `index.html` | Homepage and dynamically rendered Best Sellers container |
| `product.html` | Reusable product detail page |
| `cart.html` | Shopping cart interface |
| `checkout.html` | Delivery form and order summary |
| `products.json` | Product information used by Fetch API |
| `script.js` | Announcement controls, product fetching/rendering, product detail rendering and Add to Cart |
| `cart.js` | Cart rendering, quantity controls, removal and totals |
| `checkout.js` | Checkout summary and client-side validation |
| `style.css` | Shared storefront, product, cart and checkout styling |
| `images/` | Product and campaign images reused from Assignment 2 |

---

## How to Run

Because the homepage loads `products.json` through the Fetch API, run the project through a local web server instead of opening `index.html` directly with a `file://` URL.

### Using Visual Studio Code Live Server

1. Open the `assignment-3` folder in Visual Studio Code.
2. Make sure the Live Server extension is installed.
3. Open `index.html`.
4. Right-click the editor and choose **Open with Live Server**.
5. The browser should open the site at a local address similar to `http://127.0.0.1:5500`.

Use the same Live Server origin when navigating between the homepage, product page, cart and checkout.

---

## Suggested Test Checklist

- [ ] Homepage loads all eight Best Sellers from `products.json`.
- [ ] Product cards show the correct name, colour, price and image.
- [ ] Each product card opens the product detail page for the selected product.
- [ ] Each product detail page displays its size selector.
- [ ] Add to Cart asks for a size when a size has not been selected.
- [ ] Add to Cart updates the header count.
- [ ] Cart items remain after refreshing or navigating between pages.
- [ ] Cart quantity controls update item quantities and totals.
- [ ] Remove deletes the selected item from the cart.
- [ ] Empty cart state appears when all items are removed.
- [ ] Invalid email and phone formats show errors and prevent checkout validation.
- [ ] Valid checkout details display the demonstration confirmation message.
- [ ] Browser Developer Tools Console has no errors during the tested flow.

Capture the required browser screenshots after running these checks. Keep the actual screenshots with the assignment submission; do not mark a checklist item complete until it has been tested in the browser.

---

## Notes and Limitations

- This project uses plain browser-side JavaScript. There is no server or database.
- The cart is stored in the current browser's `localStorage`; it is not shared across devices or browsers.
- The size values in `products.json` are selector options for this course project, not live stock or inventory data.
- Product prices and listing details are the values represented in the Assignment 2 project data.
- Shipping, taxes, payment processing, order creation and customer-account functionality are outside this assignment's implemented scope.

---

## Credits

- Storefront layout and original project assets: Assignment 2.
- Visual reference: [Allbirds](https://www.allbirds.com/).
- Framework assets: Bootstrap 5.3.3 and Bootstrap Icons 1.11.3 via CDN.
- Fonts: Figtree and Newsreader via Google Fonts.
