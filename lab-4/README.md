# Lab 4 - Your First API Endpoint

A small Express and browser JavaScript exercise. The project contains **one API route**, `GET /api/products`, which returns a hardcoded array of six products as JSON with HTTP status `200`.

No database is connected for this lab.

## Project structure

```text
lab-4/
├── server.js
├── package.json
├── README.md
└── public/
    ├── index.html
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

## Run the project

1. Open a terminal in the `lab-4` folder.
2. Install Express:

   ```bash
   npm install
   ```

3. Start the server:

   ```bash
   npm start
   ```

4. Open the page:

   `http://localhost:3002/`

5. Open the raw JSON endpoint:

   `http://localhost:3002/api/products`

The endpoint should return HTTP `200 OK` and a JSON array containing six product objects.

## How it works

- `server.js` defines the hardcoded product array, serves the static front-end files, and declares exactly one API route: `GET /api/products`.
- `public/index.html` is the page to open in the browser.
- `public/js/app.js` uses `fetch('/api/products')`, parses the JSON response, and creates the product cards in the DOM.
- `public/css/style.css` contains the page styling.

## Port note

The server uses port `3002` by default to avoid common local conflicts. To use another port in PowerShell:

```powershell
$env:PORT = "3003"
npm start
```

Then open `http://localhost:3003/`.
