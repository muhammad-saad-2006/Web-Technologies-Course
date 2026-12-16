# Assignment 4 Server

This folder contains the Node.js and Express backend.

## Requirements

- Node.js and npm
- MongoDB Community Server running locally
- MongoDB connection URI configured in `.env`
- A private session secret in `.env`

The expected local database is:

`mongodb://127.0.0.1:27017/allbirds`

MongoDB creates the `allbirds` database automatically when the first documents are inserted. The `products` collection is created when the product seeder runs. The `users` collection is created when the first account is registered.

## Install and environment setup

From this `server` folder:

```bash
npm install
```

Copy `.env.example` to `.env` if you have not already created your local environment file. Then set:

```env
PORT=3001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/allbirds
SESSION_SECRET=your-own-private-random-secret
```

Generate a strong session secret in PowerShell or the VS Code terminal with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copy the generated value after `SESSION_SECRET=` in your local `.env` file. Do not share it or commit `.env`. The `.env` file is ignored by Git.

## Run the application

```bash
npm run dev
```

The application first connects to MongoDB. It starts the Express HTTP server only after the database connection succeeds.

The port is read from your `.env` file. For example, if `PORT=3001`, the server listens at `http://localhost:3001`.

## Seed the starter products

Keep MongoDB running. Open a second terminal in this `server` folder and run:

```bash
npm run seed
```

The script in `seed.js` reads the eight starter records from `data/products.js`, connects to MongoDB, and inserts or updates them in the `products` collection.

The seeder uses each product's `slug` to identify it. You can safely run the command again: it updates matching products instead of creating duplicates. It does not delete unrelated products.

## Product API endpoints

- `GET /api/health` — checks the Express and MongoDB connection.
- `GET /api/products` — returns all products from MongoDB.
- `GET /api/products/:id` — returns one product using its slug, for example `mens-cruiser`.

## Authentication API endpoints

All authentication endpoints use JSON request and response bodies. Passwords are hashed with bcrypt before being stored. Successful registration and login create a session cookie.

- `POST /api/auth/register` — create an account. Required fields: `name`, `email`, `password`. Returns HTTP `201`.
- `POST /api/auth/login` — verify credentials and sign in. Required fields: `email`, `password`. Returns HTTP `200`.
- `GET /api/auth/me` — protected example route. Returns the signed-in user's public details, or HTTP `401` when not signed in.
- `POST /api/auth/logout` — destroy the current session.

Example registration request:

```json
{
  "name": "Demo Student",
  "email": "student@example.com",
  "password": "DemoPass123!"
}
```

Example login request:

```json
{
  "email": "student@example.com",
  "password": "DemoPass123!"
}
```

Use the same browser session or an API client that retains cookies when testing `/api/auth/me` after registration or login.

## Session notes

The session cookie is named `allbirds.sid`. It is HTTP-only and uses SameSite=Lax. The Secure flag is enabled when `NODE_ENV=production`.

For this local coursework setup, Express uses its default in-memory session store. Sessions are cleared when the server restarts, and the default MemoryStore is not suitable for production deployment. The user's account and hashed password remain stored in MongoDB.

## Where the files are

- `config/db.js` — connection to MongoDB.
- `models/Product.js` — product document schema.
- `models/User.js` — user schema and password hashing.
- `middlewares/auth.js` — session authentication middleware.
- `data/products.js` — the initial eight product records copied from Assignment 3.
- `seed.js` — inserts or updates starter products in MongoDB.
- `routes/api/index.js` — combines and mounts API route modules.
- `routes/api/products.js` — product list and single-product endpoints.
- `routes/api/auth.js` — registration, login, current-user and logout endpoints.

Do not commit `.env` or `node_modules/`.
