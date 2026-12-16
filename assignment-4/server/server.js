require("dotenv").config();

const express = require("express");
const path = require("path");

const connectDB = require("./config/db");
const logger = require("./middlewares/logger");
const pageRoutes = require("./routes");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;

// EJS templates and public assets live in the separate frontend folder.
const viewsPath = path.join(__dirname, "../frontend/views");
const publicPath = path.join(__dirname, "../frontend/public");

app.set("view engine", "ejs");
app.set("views", viewsPath);

// Built-in middleware for incoming request bodies.
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve CSS, browser JavaScript and images from frontend/public.
app.use(express.static(publicPath));

// Custom request logger.
app.use(logger);

// Page routes and REST API routes are kept separate.
app.use("/", pageRoutes);
app.use("/api", apiRoutes);

// Return JSON for unknown API endpoints and an EJS page for other URLs.
app.use((req, res) => {
  if (req.originalUrl.startsWith("/api/")) {
    return res.status(404).json({
      success: false,
      message: "API endpoint not found"
    });
  }

  return res.status(404).render("404", {
    pageTitle: "Page Not Found"
  });
});

// Central error handler.
app.use((error, req, res, next) => {
  console.error("Request error:", error);

  if (res.headersSent) {
    return next(error);
  }

  if (req.originalUrl.startsWith("/api/")) {
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }

  return res.status(500).send("Something went wrong.");
});

// Connect to MongoDB first. Only start accepting HTTP requests after
// the database connection has succeeded.
const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start the application:", error.message);
    process.exit(1);
  }
};

startServer();
