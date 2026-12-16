const express = require("express");

const Product = require("../../models/Product");

const router = express.Router();

// Convert a MongoDB document into the product shape used in Assignment 3.
// The public "id" remains the familiar product slug.
const formatProduct = (product) => ({
  id: product.slug,
  name: product.name,
  category: product.category,
  color: product.color,
  price: product.price,
  image: product.image,
  isNew: product.isNewArrival,
  requiresSize: product.requiresSize,
  sizeLabel: product.sizeLabel,
  sizes: product.sizes,
  sizeNote: product.sizeNote,
  description: product.description,
  features: product.features,
  officialUrl: product.officialUrl
});

// GET /api/products
// Return every product stored in the MongoDB products collection.
router.get("/", async (req, res, next) => {
  try {
    const products = await Product.find().sort({ _id: 1 }).lean();

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products.map(formatProduct)
    });
  } catch (error) {
    return next(error);
  }
});

// GET /api/products/:id
// The :id route parameter is the product slug, e.g. "mens-cruiser".
router.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findOne({
      slug: req.params.id
    }).lean();

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product not found: ${req.params.id}`
      });
    }

    return res.status(200).json({
      success: true,
      data: formatProduct(product)
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
