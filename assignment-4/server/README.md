# Assignment 4 Server

This folder contains the Node.js and Express backend.

## Requirements and environment

- Node.js and npm
- MongoDB Community Server running locally
- A `.env` file containing `PORT`, `MONGO_URI` and a private `SESSION_SECRET`

Default MongoDB URI:

`mongodb://127.0.0.1:27017/allbirds`

Generate a strong session secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy `.env.example` to `.env` if needed. Do not commit `.env` or share the generated secret.

## Install and run

```bash
npm install
npm run dev
```

The app connects to MongoDB before listening. The port is configured in your local `.env` file (the existing setup uses 3001).

## Seed products

Run once, or again safely, from this folder:

```bash
npm run seed
```

This inserts or updates the eight starter products in MongoDB using their unique slugs.

## Pages

- `/` — homepage
- `/product?id=mens-cruiser` — product details
- `/cart` — shopping bag
- `/checkout` — checkout, requires login
- `/login` — sign in
- `/register` — create account

## Product API

- `GET /api/products` — list products from MongoDB.
- `GET /api/products/:id` — retrieve one product using its slug.
- `GET /api/health` — check API and database status.

## Authentication API

- `POST /api/auth/register` — create account; required fields: `name`, `email`, `password`; returns 201.
- `POST /api/auth/login` — check credentials and create session; required fields: `email`, `password`.
- `GET /api/auth/me` — protected current-user endpoint.
- `POST /api/auth/logout` — destroy session.

New account passwords must be at least 8 characters and include uppercase, lowercase, number and special character. The browser displays live validation hints, and the server enforces the same policy. Passwords are hashed with bcrypt. Sessions use a signed, HTTP-only cookie. Express's default in-memory session store is used for this local coursework project; sessions are cleared when the server restarts and the MemoryStore is not suitable for production.

## Order API

- `POST /api/orders` — protected. Accepts an `items` array and `delivery` object. Validates product slugs, quantities, sizes and delivery details. The server obtains prices from MongoDB and calculates the subtotal. Returns 201 when an order is created.
- `GET /api/orders/my` — protected. Returns only the signed-in user's orders.

Expected order request format:

```json
{
  "items": [
    { "productId": "mens-cruiser", "quantity": 1, "size": "10" }
  ],
  "delivery": {
    "name": "Demo Student",
    "email": "student@example.com",
    "phone": "+1 202 555 0100",
    "address": "123 Example Street, Example City"
  }
}
```

The order is saved to MongoDB and linked to the authenticated user's ID. This coursework endpoint does not process payments or arrange shipping.

## Main backend files

- `config/db.js` — MongoDB connection.
- `models/Product.js` — product schema.
- `models/User.js` — user schema and password hashing.
- `models/Order.js` — order and delivery schema.
- `middlewares/auth.js` — session authentication.
- `seed.js` and `data/products.js` — starter product seeding.
- `routes/api/products.js` — product endpoints.
- `routes/api/auth.js` — authentication endpoints.
- `routes/api/orders.js` — order endpoints.
- `routes/index.js` — EJS page routes.
