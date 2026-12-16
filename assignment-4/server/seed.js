require("dotenv").config();

const mongoose = require("mongoose");

const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./data/products");

// This script copies the starter product records into MongoDB.
// It is safe to run more than once: existing slugs are updated, not duplicated.
const seedProducts = async () => {
  try {
    await connectDB();

    const operations = products.map((product) => ({
      updateOne: {
        filter: { slug: product.slug },
        update: { $set: product },
        upsert: true
      }
    }));

    const result = await Product.bulkWrite(operations);

    console.log("Product seeding completed.");
    console.log(`Inserted: ${result.upsertedCount}`);
    console.log(`Updated: ${result.modifiedCount}`);
    console.log(`Matched existing records: ${result.matchedCount}`);
    console.log(`Starter products processed: ${products.length}`);
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB connection closed.");
  }
};

seedProducts();
