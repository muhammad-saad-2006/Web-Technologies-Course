require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");

const connectDB = require("./config/db");
const logger = require("./middlewares/logger");
const pageRoutes = require("./routes");
const apiRoutes = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_COOKIE_NAME = "allbirds.sid";

if (!process.env.SESSION_SECRET || process.env.SESSION_SECRET.length < 32) {
  console.error(
    "SESSION_SECRET is missing or too short. Generate a random secret and add it to server/.env."
  );
  process.exit(1);
}

const viewsPath = path.join(__dirname, "../frontend/views");
const publicPath = path.join(__dirname, "../frontend/public");

app.set("view engine", "ejs");
app.set("views", viewsPath);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(publicPath));
app.use(logger);

app.use(
  session({
    name: SESSION_COOKIE_NAME,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000
    }
  })
);

// Make the authenticated user available to shared EJS navigation.
app.use((req, res, next) => {
  res.locals.currentUser = req.session ? req.session.user || null : null;
  next();
});

app.use("/", pageRoutes);
app.use("/api", apiRoutes);

app.use((req, res) => {
  if (req.originalUrl.startsWith("/api/")) {
    return res.status(404).json({
      success: false,
      message: "API endpoint not found"
    });
  }

  return res.status(404).render("404", { pageTitle: "Page Not Found" });
});

app.use((error, req, res, next) => {
  console.error("Request error:", error);
  if (res.headersSent) return next(error);

  if (req.originalUrl.startsWith("/api/")) {
    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }

  return res.status(500).send("Something went wrong.");
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log("Session authentication is enabled for local development.");
    });
  } catch (error) {
    console.error("Unable to start the application:", error.message);
    process.exit(1);
  }
};

startServer();
