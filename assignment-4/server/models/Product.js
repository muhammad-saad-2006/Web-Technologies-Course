const mongoose = require("mongoose");

// A product schema describes the fields stored in each document.
const productSchema = new mongoose.Schema(
  {
    // The readable product slug is used by our frontend and API.
    // MongoDB still creates its own unique _id automatically.
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    color: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    image: {
      type: String,
      required: true
    },

    // "isNew" is a special Mongoose document property, so the
    // database field is named isNewArrival. The API maps it back to isNew.
    isNewArrival: {
      type: Boolean,
      default: false
    },
    requiresSize: {
      type: Boolean,
      default: false
    },
    sizeLabel: {
      type: String,
      default: ""
    },
    sizes: {
      type: [String],
      default: []
    },
    sizeNote: {
      type: String,
      default: ""
    },
    description: {
      type: String,
      default: ""
    },
    features: {
      type: [String],
      default: []
    },
    officialUrl: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true,
    collection: "products"
  }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

module.exports = Product;
