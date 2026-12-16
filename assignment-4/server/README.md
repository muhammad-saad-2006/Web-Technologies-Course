# Assignment 4 Server

This folder contains the Node.js and Express backend.

## Requirements

- Node.js and npm
- MongoDB Community Server running locally
- MongoDB connection URI configured in `.env`

The expected local database is:

`mongodb://127.0.0.1:27017/allbirds_assignment4`

MongoDB creates the `allbirds_assignment4` database automatically when the application first writes data. You do not need to create it manually.

## Install and run

From this `server` folder:

```bash
npm install
npm run dev
```

The application first connects to MongoDB. It starts the Express HTTP server only after the database connection succeeds.

By default, the server listens at:

`http://localhost:3000`

Open `http://localhost:3000/api/health` to check both the API and database connection.

A successful response has HTTP status `200` and reports:

```json
{
  "success": true,
  "server": "running",
  "database": "connected",
  "message": "Assignment 4 API and MongoDB are ready"
}
```

## Environment setup

1. Copy `.env.example` to `.env`.
2. Keep `PORT=3000`.
3. Set `MONGO_URI=mongodb://127.0.0.1:27017/allbirds_assignment4` for the local MongoDB service.
4. Keep the actual `.env` file private; it is ignored by Git.

The database connection is implemented in `config/db.js` and called by `server.js`.

## Troubleshooting

- If the server reports a MongoDB connection error, confirm MongoDB Community Server is installed and its service is running.
- Confirm the URI uses the correct host and port. The default local MongoDB port is `27017`.
- If you changed the MongoDB port or database name, update `MONGO_URI` in `.env`.
- The application exits rather than starting in a partly connected state when MongoDB cannot be reached.

Do not commit `.env` or `node_modules/`.
