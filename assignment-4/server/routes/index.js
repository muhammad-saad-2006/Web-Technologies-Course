const express = require("express");

const router = express.Router();

// Render the homepage. Product data will be loaded through the REST API.
router.get("/", (req, res) => {
  res.render("index", {
    pageTitle: "Allbirds | Assignment 4"
  });
});

module.exports = router;
