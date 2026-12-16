const express = require("express");

const Product = require("../../models/Product");

const router = express.Router();

const formatProduct = (product) => ({
  id: product.slug,
  name: product.name,
  category: product.category,
  color: product.color,
  price: product.price,
  image: product.image.startsWith("/") ? product.image : `/${product.image}`,
  isNew: product.isNewArrival,
  requiresSize: product.requiresSize,
  sizeLabel: product.sizeLabel,
  sizes: product.sizes,
  sizeNote: product.sizeNote,
  description: product.description,
  features: product.features,
  officialUrl: product.officialUrl
});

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

router.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.id }).lean();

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
