const express = require("express");
const mongoose = require("mongoose");

const productRoutes = require("./products");
const authRoutes = require("./auth");
const orderRoutes = require("./orders");

const router = express.Router();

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

router.use("/products", productRoutes);
router.use("/auth", authRoutes);
router.use("/orders", orderRoutes);

module.exports = router;
