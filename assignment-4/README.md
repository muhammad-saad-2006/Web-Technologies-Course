# Assignment 4 — A Real Backend: API, Database, and Login

**Reference site:** Allbirds — https://www.allbirds.com/  
**Reference site note:** Same reference site as Assignment 2.  
**Frontend:** EJS templates, CSS and plain browser JavaScript  
**Backend:** Node.js and Express  
**Database:** MongoDB with Mongoose

This assignment extends the Allbirds storefront from Assignment 3 with a real REST API, MongoDB-backed products, user accounts and authenticated orders.

## Project structure

- `server/` contains the Express application, database configuration, models, middleware, API routes and setup instructions.
- `frontend/views/` contains EJS page templates and reusable partials.
- `frontend/public/` contains CSS, browser JavaScript and images.

## Development status

The initial Express/EJS foundation and API health-check are being prepared first. Product database integration, registration, login, protected order creation, frontend migration and final evidence will be added in subsequent implementation stages.

See [server/README.md](server/README.md) for backend setup instructions.

## Required API endpoints

- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/orders`

The final submission PDF and successful API testing evidence will be added after implementation and verification.
