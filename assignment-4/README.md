# Assignment 4 — A Real Backend: API, Database, and Login

**Reference site:** Allbirds — https://www.allbirds.com/  
**Reference site note:** Same reference site as Assignment 2.  
**Frontend:** EJS templates, CSS and plain browser JavaScript  
**Backend:** Node.js and Express  
**Database:** Local MongoDB database named `allbirds`, accessed with Mongoose

This assignment extends the Allbirds storefront from Assignment 3 with a REST API, MongoDB-backed products, user accounts and authenticated orders.

## Project structure

- `server/` contains the Express application, database configuration, models, middleware, seed data, seeder and API routes.
- `frontend/views/` contains EJS page templates and reusable partials.
- `frontend/public/` contains CSS, browser JavaScript and images.

## Development progress

- [x] Express server and EJS view configuration
- [x] Request-logging middleware
- [x] Local MongoDB connection using Mongoose
- [x] Server starts only after MongoDB connects
- [x] Product model, seeder and product API endpoints
- [x] User model, password hashing and session-based authentication
- [x] Protected order creation and current-user order history
- [x] Assignment 3 Allbirds homepage and product page migrated to EJS
- [x] Cart and checkout pages migrated to EJS
- [x] Frontend product loading changed from `products.json` to `GET /api/products`
- [x] Registration and login pages connected to the authentication APIs
- [x] Checkout submits an authenticated order to MongoDB
- [ ] Full local UI and end-to-end testing
- [ ] Completion PDF and final screenshots

## Pages

- `/` — homepage and product listing
- `/product?id=mens-cruiser` — product details
- `/cart` — shopping bag
- `/checkout` — authenticated checkout
- `/login` — sign in
- `/register` — create account

## API endpoints

### Products
- `GET /api/products`
- `GET /api/products/:id`

### Authentication
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (protected)
- `POST /api/auth/logout`

### Orders
- `POST /api/orders` (protected)
- `GET /api/orders/my` (protected)

The product browser script reads product data from the MongoDB-backed API. The cart remains in browser localStorage until checkout. Checkout sends product slugs, quantities, sizes and delivery details to the API. The server verifies the session, checks the products and sizes, obtains prices from MongoDB, calculates the subtotal and creates an order linked to the signed-in user.

The order endpoint is a coursework demonstration. It does not process payment or arrange shipping.

See [server/README.md](server/README.md) for setup and API details.
