const express = require("express");
const mongoose = require("mongoose");

const productRoutes = require("./products");

const router = express.Router();

// Report whether both the Express API and MongoDB connection are ready.
router.get("/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  return res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    server: "running",
    database: databaseConnected ? "connected" : "disconnected",
    message: databaseConnected
      ? "Assignment 4 API and MongoDB are ready"
      : "API is running but MongoDB is not connected"
  });
});

// Mount the product endpoints below /api/products.
router.use("/products", productRoutes);

module.exports = router;
