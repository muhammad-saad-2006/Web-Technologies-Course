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
- [x] API health endpoint reports database connection status
- [x] Product Mongoose model
- [x] Repeat-safe seeder for the eight Assignment 3 products
- [x] `GET /api/products` product-list endpoint
- [x] `GET /api/products/:id` single-product endpoint
- [ ] User registration, login and session authentication
- [ ] Authenticated order creation
- [ ] Complete Assignment 3 frontend migration and integration
- [ ] Final testing, screenshots and completion PDF

See [server/README.md](server/README.md) for backend setup and API details.

## Current product API endpoints

- `GET /api/products`
- `GET /api/products/:id`

The remaining required endpoints will be added in the authentication and orders stages.
