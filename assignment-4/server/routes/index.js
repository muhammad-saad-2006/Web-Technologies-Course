const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {
  res.render("index", { pageTitle: "Allbirds | Comfortable Shoes" });
});

router.get("/product", (req, res) => {
  res.render("product", { pageTitle: "Product Details | Allbirds" });
});

router.get("/cart", (req, res) => {
  res.render("cart", { pageTitle: "Shopping Bag | Allbirds" });
});

router.get("/checkout", (req, res) => {
  if (!req.session || !req.session.userId) {
    return res.redirect("/login?next=/checkout");
  }
  return res.render("checkout", { pageTitle: "Checkout | Allbirds" });
});

router.get("/login", (req, res) => {
  res.render("auth/login", { pageTitle: "Log In | Allbirds" });
});

router.get("/register", (req, res) => {
  res.render("auth/register", { pageTitle: "Create Account | Allbirds" });
});

module.exports = router;
