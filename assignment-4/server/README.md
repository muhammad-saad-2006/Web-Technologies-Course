# Assignment 4 Server

This folder contains the Node.js and Express backend.

## Requirements

- Node.js and npm
- MongoDB Community Server running locally
- MongoDB connection URI configured in `.env`

The expected local database is:

`mongodb://127.0.0.1:27017/allbirds`

MongoDB creates the `allbirds` database automatically when the first documents are inserted. The `products` collection is created when the product seeder runs.

## Install and run

From this `server` folder:

```bash
npm install
```

Copy `.env.example` to `.env` and configure your local settings. Then start the application:

```bash
npm run dev
```

The application first connects to MongoDB. It starts the Express HTTP server only after the database connection succeeds.

By default, the server listens at `http://localhost:3000`. Your own `.env` file may select another port.

## Seed the starter products

Keep MongoDB running. Open a second terminal in this `server` folder and run:

```bash
npm run seed
```

The script in `seed.js` reads the eight starter records from `data/products.js`, connects to MongoDB, and inserts or updates them in the `products` collection.

The seeder uses each product's `slug` to identify it. You can safely run the command again: it updates matching products instead of creating duplicates. It does not delete unrelated products.

## Product API endpoints

The API is available on the same port as the Express application:

- `GET /api/health` — checks the Express and MongoDB connection.
- `GET /api/products` — returns all products from MongoDB.
- `GET /api/products/:id` — returns one product, where `:id` is its slug, for example `mens-cruiser`.

Example URLs when the server uses port 3001:

- `http://localhost:3001/api/products`
- `http://localhost:3001/api/products/mens-cruiser`

A successful list response contains `success`, `count`, and a `data` array. A successful single-product response contains `success` and one `data` object. An unknown product slug returns HTTP `404`.

The API response keeps the Assignment 3 product property names, including `id`, `isNew`, `price`, `image`, and `sizes`, so the storefront can be migrated without changing its product-data shape.

## Where the files are

- `config/db.js` — connection to MongoDB.
- `models/Product.js` — rules/schema for product documents.
- `data/products.js` — the initial eight product records copied from Assignment 3.
- `seed.js` — inserts or updates the starter records in MongoDB.
- `routes/api/index.js` — combines and mounts API route modules.
- `routes/api/products.js` — handles product list and single-product requests.

Do not commit `.env` or `node_modules/`.
