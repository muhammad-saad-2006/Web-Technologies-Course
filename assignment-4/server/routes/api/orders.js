const express = require("express");

const Order = require("../../models/Order");
const Product = require("../../models/Product");
const requireAuth = require("../../middlewares/auth");

const router = express.Router();

const formatOrder = (order) => ({
  id: order._id.toString(),
  user: order.user.toString(),
  items: order.items.map((item) => ({
    productId: item.productSlug,
    name: item.name,
    image: item.image,
    unitPrice: item.unitPrice,
    quantity: item.quantity,
    size: item.size,
    lineTotal: item.lineTotal
  })),
  delivery: order.delivery,
  subtotal: order.subtotal,
  status: order.status,
  createdAt: order.createdAt
});

// POST /api/orders
// Only signed-in users can place orders. Prices are always read from MongoDB.
router.post("/", requireAuth, async (req, res, next) => {
  try {
    const cartItems = req.body.items;
    const delivery = req.body.delivery || {};

    if (!Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "The order must contain at least one cart item."
      });
    }

    if (cartItems.length > 30) {
      return res.status(400).json({
        success: false,
        message: "An order cannot contain more than 30 different cart items."
      });
    }

    const deliveryName = typeof delivery.name === "string" ? delivery.name.trim() : "";
    const deliveryEmail = typeof delivery.email === "string" ? delivery.email.trim().toLowerCase() : "";
    const deliveryPhone = typeof delivery.phone === "string" ? delivery.phone.trim() : "";
    const deliveryAddress = typeof delivery.address === "string" ? delivery.address.trim() : "";
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(deliveryEmail);
    const phoneDigits = deliveryPhone.replace(/\D/g, "").length;

    if (
      deliveryName.length < 2 ||
      deliveryName.length > 120 ||
      !validEmail ||
      phoneDigits < 10 ||
      phoneDigits > 15 ||
      deliveryAddress.length < 8 ||
      deliveryAddress.length > 500
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide valid delivery name, email, phone and address details."
      });
    }

    for (const item of cartItems) {
      if (!item || typeof item.productId !== "string" || !item.productId.trim()) {
        return res.status(400).json({
          success: false,
          message: "Every cart item must include a valid productId."
        });
      }

      if (!Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) {
        return res.status(400).json({
          success: false,
          message: "Each item quantity must be a whole number between 1 and 20."
        });
      }

      if (item.size !== undefined && typeof item.size !== "string") {
        return res.status(400).json({
          success: false,
          message: "Product size must be text."
        });
      }
    }

    const requestedSlugs = [
      ...new Set(cartItems.map((item) => item.productId.trim().toLowerCase()))
    ];

    const products = await Product.find({
      slug: { $in: requestedSlugs }
    }).lean();

    const productsBySlug = new Map(products.map((product) => [product.slug, product]));
    const orderItems = [];
    let subtotal = 0;

    for (const cartItem of cartItems) {
      const slug = cartItem.productId.trim().toLowerCase();
      const product = productsBySlug.get(slug);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "Product not found: " + cartItem.productId
        });
      }

      const selectedSize = typeof cartItem.size === "string" ? cartItem.size.trim() : "";

      if (product.requiresSize && !selectedSize) {
        return res.status(400).json({
          success: false,
          message: "Please select a size for " + product.name + "."
        });
      }

      if (product.requiresSize && !product.sizes.includes(selectedSize)) {
        return res.status(400).json({
          success: false,
          message: "The selected size is not available for " + product.name + "."
        });
      }

      const unitPrice = Number(product.price);
      const lineTotal = Number((unitPrice * cartItem.quantity).toFixed(2));

      orderItems.push({
        product: product._id,
        productSlug: product.slug,
        name: product.name,
        image: product.image,
        unitPrice,
        quantity: cartItem.quantity,
        size: selectedSize,
        lineTotal
      });

      subtotal += lineTotal;
    }

    subtotal = Number(subtotal.toFixed(2));

    const order = await Order.create({
      user: req.session.userId,
      items: orderItems,
      delivery: {
        name: deliveryName,
        email: deliveryEmail,
        phone: deliveryPhone,
        address: deliveryAddress
      },
      subtotal
    });

    return res.status(201).json({
      success: true,
      message: "Order created successfully.",
      order: formatOrder(order)
    });
  } catch (error) {
    return next(error);
  }
});

// GET /api/orders/my — only return the signed-in user's own orders.
router.get("/my", requireAuth, async (req, res, next) => {
  try {
    const orders = await Order.find({
      user: req.session.userId
    }).sort({ createdAt: -1 }).lean();

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders.map(formatOrder)
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
