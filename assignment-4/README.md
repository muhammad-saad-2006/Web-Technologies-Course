# Assignment 4 — A Real Backend: API, Database, and Login

**Reference website:** [Allbirds](https://www.allbirds.com/)  
**Reference site requirement:** This is the same reference website used in Assignment 2.  
**Frontend:** EJS, HTML, CSS, Bootstrap 5 and plain JavaScript  
**Backend:** Node.js and Express  
**Database:** MongoDB with Mongoose  
**Authentication:** bcrypt password hashing and Express sessions

This project extends the Allbirds storefront developed in Assignment 3. Product data is stored in MongoDB and delivered through REST API endpoints. Customers can create accounts, log in, add products to a shopping bag, and submit authenticated orders with delivery details.

---

## Features

### Storefront
- Allbirds-style responsive homepage with the original hero, category sections, featured content and product cards.
- Product details page with product information, available colours and shoe-size selection.
- Shopping bag with quantity updates, item removal and subtotal calculation.
- Cart data is retained in browser `localStorage` until checkout.
- Product information is fetched from the MongoDB-backed API; the storefront no longer reads Assignment 3's `products.json` at runtime.

### Accounts and authentication
- Separate Login and Registration pages.
- Email and password validation in the browser, with server-side validation as well.
- New passwords must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.
- Passwords are hashed with bcrypt before being stored; plain-text passwords are not saved.
- Session-based authentication using an HTTP-only cookie.
- Protected account and order endpoints, plus logout functionality.

### Orders and checkout
- Checkout requires the customer to be logged in.
- Delivery name, email, phone number and address are validated.
- The server checks the requested products, quantities and selected shoe sizes.
- Product prices and the order subtotal are calculated on the server using MongoDB records, rather than trusting prices sent by the browser.
- Each order is linked to the authenticated user's MongoDB ID and stores an order-time snapshot of the purchased product details.
- Customers can retrieve their own order history through a protected API endpoint.

> **Coursework scope:** Checkout saves an order record in MongoDB. It does not collect payment, calculate shipping charges or arrange real-world delivery.

---

## Technology and tools

| Area | Technology |
|---|---|
| Server runtime | Node.js |
| Web framework | Express 5 |
| Server-rendered pages | EJS |
| Database | MongoDB Community Server |
| Database object modelling | Mongoose |
| Password hashing | bcryptjs |
| Session authentication | express-session |
| Configuration | dotenv |
| Development restart | nodemon |
| Frontend styling | CSS and Bootstrap 5 |
| Browser interactions | Vanilla JavaScript and Fetch API |
| Database inspection | MongoDB Compass |

---

## Project structure

```text
assignment-4/
|
|-- README.md
|-- Assignment_4_Muhammad_Saad_FA24_BCS_076.pdf
|
|-- frontend/
|   |-- views/
|   |   |-- index.ejs
|   |   |-- product.ejs
|   |   |-- cart.ejs
|   |   |-- checkout.ejs
|   |   |-- 404.ejs
|   |   |-- auth/
|   |   |   |-- login.ejs
|   |   |   |-- register.ejs
|   |   |-- partials/
|   |       |-- header.ejs
|   |       |-- footer.ejs
|   |
|   |-- public/
|       |-- css/
|       |   |-- style.css
|       |-- js/
|       |   |-- app.js
|       |   |-- script.js
|       |   |-- cart.js
|       |   |-- checkout.js
|       |   |-- auth.js
|       |-- images/
|           |-- Best Sellers/
|           |-- Cards/
|           |-- Featured Cards/
|
|-- server/
    |-- config/
    |   |-- db.js
    |-- data/
    |   |-- products.js
    |-- middlewares/
    |   |-- auth.js
    |   |-- logger.js
    |-- models/
    |   |-- Product.js
    |   |-- User.js
    |   |-- Order.js
    |-- routes/
    |   |-- index.js
    |   |-- api/
    |       |-- index.js
    |       |-- products.js
    |       |-- auth.js
    |       |-- orders.js
    |-- .env.example
    |-- .gitignore
    |-- package.json
    |-- package-lock.json
    |-- seed.js
    |-- server.js
```

### Folder responsibilities

- **`frontend/views/`:** EJS templates rendered by Express. Storefront pages share header and footer partials; Login and Registration are standalone pages.
- **`frontend/public/`:** Static assets served by Express, including CSS, browser JavaScript and product images.
- **`server/config/`:** MongoDB connection configuration.
- **`server/data/`:** Initial product data used by the seeder.
- **`server/middlewares/`:** Request logging and session authentication checks.
- **`server/models/`:** Mongoose schemas and models for products, users and orders.
- **`server/routes/`:** Page routes and REST API route modules.
- **`server/seed.js`:** Inserts or updates the initial product records in MongoDB.
- **`server/server.js`:** Configures Express, EJS, static files, middleware, sessions and route mounting. It starts listening only after MongoDB connects.

---

## Installation and local setup

### Requirements

- Node.js and npm
- MongoDB Community Server running locally
- MongoDB Compass (recommended for viewing database records)
- Visual Studio Code or another code editor

### 1. Open the server folder

Open a terminal at the repository root and run:

```powershell
cd assignment-4/server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Copy the example file:

```powershell
Copy-Item .env.example .env
```

Generate a private session secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Put the generated value in `server/.env`. The local configuration should look like this:

```env
PORT=3001
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/allbirds
SESSION_SECRET=replace-with-your-generated-secret
```

Do not commit the real `.env` file or share its session secret. The `.gitignore` excludes `.env` and `node_modules/`.

### 4. Start MongoDB

Make sure the local MongoDB Community Server service is running before starting the application. The application uses the local MongoDB server at `127.0.0.1:27017`; the database name is `allbirds`.

### 5. Seed the initial products

Run this from the `assignment-4/server` folder:

```bash
npm run seed
```

The seeder inserts the eight initial Allbirds products into the `products` collection. It uses each product's unique slug to update an existing record or insert it when missing, so it can be run again without duplicating those products.

### 6. Start the application

```bash
npm run dev
```

Open the application at:

[http://localhost:3001](http://localhost:3001)

The port is controlled by `PORT` in the local `.env` file. The default project configuration uses port `3001`.

### Available npm scripts

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies. |
| `npm run dev` | Starts the development server with nodemon. |
| `npm start` | Starts the server with Node.js. |
| `npm run seed` | Inserts or updates the initial product records. |

---

## Application pages

| Route | Description | Access |
|---|---|---|
| `/` | Homepage and product listing | Public |
| `/product?id=mens-cruiser` | Product details; the `id` query parameter is the product slug | Public |
| `/cart` | Shopping bag | Public |
| `/checkout` | Delivery form and order submission | Login required |
| `/login` | Customer login | Public |
| `/register` | Customer registration | Public |

---

## REST API reference

All API routes are mounted under `/api`. The server returns JSON responses for API requests.

### Health

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Checks whether the Express API and MongoDB connection are ready. |

A successful health check returns HTTP `200`. If MongoDB is disconnected, it returns HTTP `503`.

### Products

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | Returns all products stored in MongoDB. |
| GET | `/api/products/:id` | Returns one product using its slug, for example `mens-cruiser`. |

The product-list response includes `success`, `count` and a `data` array. The single-product endpoint returns one product in `data`. An unknown slug returns HTTP `404`.

Example:

```text
GET http://localhost:3001/api/products
GET http://localhost:3001/api/products/mens-cruiser
```

### Authentication

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/auth/register` | Creates a customer account and starts a session. | Public |
| POST | `/api/auth/login` | Verifies credentials and starts a session. | Public |
| GET | `/api/auth/me` | Returns the currently signed-in user's public details. | Protected |
| POST | `/api/auth/logout` | Destroys the current session. | Protected |

Registration request body:

```json
{
  "name": "Demo Student",
  "email": "student@example.com",
  "password": "DemoPass123!"
}
```

Login request body:

```json
{
  "email": "student@example.com",
  "password": "DemoPass123!"
}
```

Registration returns HTTP `201` when an account is created. Login returns HTTP `200` when credentials are correct. Invalid input returns HTTP `400`, incorrect login credentials return HTTP `401`, and an already registered email returns HTTP `409`.

### Orders

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/orders` | Validates the cart and delivery details, calculates totals and creates an order. | Protected |
| GET | `/api/orders/my` | Returns the signed-in user's order history. | Protected |

Example order request body:

```json
{
  "items": [
    {
      "productId": "mens-cruiser",
      "quantity": 1,
      "size": "10"
    }
  ],
  "delivery": {
    "name": "Demo Student",
    "email": "student@example.com",
    "phone": "+1 202 555 0100",
    "address": "123 Example Street, Example City"
  }
}
```

Each cart item uses the product slug as `productId`. The quantity must be a whole number from 1 to 20. A size must be selected when the product requires one and must match an available size in the database.

The server validates the delivery name, email, phone number and address. It gets product prices from MongoDB and calculates the order subtotal on the server. The authenticated user ID is taken from the session, not from the request body.

A successful order creation returns HTTP `201`. Invalid cart or delivery data returns HTTP `400`, an unknown product returns HTTP `404`, and a request without a valid session returns HTTP `401`.

### Common HTTP status codes

| Status | Meaning in this project |
|---|---|
| `200 OK` | Request completed successfully. |
| `201 Created` | Account or order successfully created. |
| `400 Bad Request` | Invalid or missing request data. |
| `401 Unauthorized` | Authentication is required or credentials are invalid. |
| `404 Not Found` | Requested product or API endpoint does not exist. |
| `409 Conflict` | Email address is already registered. |
| `500 Internal Server Error` | Unexpected server-side error. |
| `503 Service Unavailable` | Health check reports that MongoDB is disconnected. |

---

## MongoDB database design

The application uses the local database named `allbirds`.

| Collection | Model | Stored information |
|---|---|---|
| `products` | Product | Product slug, name, category, colour, price, image, sizes, description and features. |
| `users` | User | Customer name, unique email and bcrypt password hash. |
| `orders` | Order | User reference, purchased item snapshots, delivery information, subtotal, status and timestamps. |

MongoDB creates collections when the first corresponding documents are inserted. Use MongoDB Compass to inspect the `allbirds` database and its `products`, `users` and `orders` collections.

### Data flow

1. `seed.js` inserts the initial product records into MongoDB.
2. The browser requests `GET /api/products` using the Fetch API.
3. Express routes the request to the product API, which queries MongoDB through Mongoose.
4. Product data is returned as JSON and rendered by the storefront JavaScript.
5. The shopping bag is held in browser `localStorage`.
6. At checkout, the browser sends cart and delivery details to `POST /api/orders`.
7. The backend checks the session, validates the request, gets product prices from MongoDB, calculates the subtotal and saves the order with the signed-in user's ID.

---

## Authentication and session notes

- Passwords are hashed using bcryptjs before they are saved to MongoDB.
- The session cookie is named `allbirds.sid`.
- The cookie is HTTP-only and uses `SameSite=Lax`; the Secure flag is enabled when `NODE_ENV=production`.
- `SESSION_SECRET` is used by express-session to sign and verify the session cookie. It must be kept private.
- The current coursework setup uses Express's default in-memory session store. Active sessions are cleared when the Node.js server restarts, but account and order documents remain stored in MongoDB.
- The default MemoryStore is for local coursework use and is not suitable for production deployment.

---

## Testing and submission

The application can be checked using the browser, PowerShell, Postman or Thunder Client.

Recommended checks:

- Open `/api/health` and confirm the database reports `connected`.
- Open `/api/products` and confirm the API returns the seeded products.
- Open a single product endpoint and try an unknown slug to verify the `404` response.
- Register an account, inspect the hashed password in MongoDB Compass, log in, access `/api/auth/me`, and log out.
- Try accessing checkout and protected order endpoints without logging in.
- Add a product to the bag, select a valid size, complete delivery details and place an order.
- Inspect the saved order in MongoDB Compass and verify that it is associated with the logged-in user.

The completed assignment document is available here:

[Assignment 4 — Submission PDF](Assignment_4_Muhammad_Saad_FA24_BCS_076.pdf)

---

## Notes and limitations

- This is a local academic coursework project; it is not a deployed production store.
- The order endpoint records orders but does not integrate a payment gateway, shipping provider or inventory management system.
- Cart contents are stored in the browser until an order is submitted; the server persists the resulting order in MongoDB.
- The Express in-memory session store resets when the server restarts.
- For development, keep MongoDB running and use the same local port configured in `.env`.

