const express = require("express");

const router = express.Router();

// Temporary health-check endpoint used to verify that the API is running.
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Assignment 4 API is running"
  });
});

module.exports = router;
