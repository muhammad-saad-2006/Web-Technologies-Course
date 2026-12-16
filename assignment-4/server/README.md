# Assignment 4 Server

This folder contains the Node.js and Express backend.

## Requirements

- Node.js and npm
- MongoDB Community Server running locally
- MongoDB database URI configured in `.env`

The expected local database is:

`mongodb://127.0.0.1:27017/allbirds_assignment4`

## Install and run

From this `server` folder:

```bash
npm install
npm run dev
```

The server listens on `http://localhost:3000` by default.

Open `http://localhost:3000/api/health` to check the API.

## Environment

Copy `.env.example` to `.env` and update the values for your machine.

The MongoDB connection helper is in `config/db.js`. Database connection is added to the server startup in the database integration stage.

Do not commit `.env` or `node_modules/`.
