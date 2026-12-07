const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3002;

// Hardcoded sample data for this lab. No database is connected.
const products = [
  {
    id: 1,
    name: "Wool Runner",
    category: "Shoes",
    price: 98,
    color: "Natural Grey"
  },
  {
    id: 2,
    name: "Tree Runner",
    category: "Shoes",
    price: 105,
    color: "Medium Grey"
  },
  {
    id: 3,
    name: "Wool Runner Mizzle",
    category: "Water-Repellent Shoes",
    price: 125,
    color: "Dark Grey"
  },
  {
    id: 4,
    name: "Tree Dasher 2",
    category: "Running Shoes",
    price: 135,
    color: "Blizzard"
  },
  {
    id: 5,
    name: "Wool Piper",
    category: "Everyday Shoes",
    price: 95,
    color: "Natural Black"
  },
  {
    id: 6,
    name: "Tree Lounger",
    category: "Slip-On Shoes",
    price: 100,
    color: "Hazy Indigo"
  }
];

// Serve the plain HTML, CSS and browser JavaScript files.
app.use(express.static(path.join(__dirname, "public")));

// The single API route required by Lab 4.
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

app.listen(PORT, () => {
  console.log("Lab 4 server is running at http://localhost:" + PORT);
  console.log("Products API: http://localhost:" + PORT + "/api/products");
});
