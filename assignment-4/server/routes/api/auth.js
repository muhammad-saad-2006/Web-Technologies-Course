const express = require("express");

const User = require("../../models/User");
const requireAuth = require("../../middlewares/auth");

const router = express.Router();

const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

const isStrongPassword = (password) =>
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[a-z]/.test(password) &&
  /[0-9]/.test(password) &&
  /[^A-Za-z0-9\s]/.test(password);

const publicUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email
});

const regenerateSession = (req) =>
  new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) return reject(error);
      return resolve();
    });
  });

const saveSession = (req) =>
  new Promise((resolve, reject) => {
    req.session.save((error) => {
      if (error) return reject(error);
      return resolve();
    });
  });

// POST /api/auth/register
// Validate the new account, hash its password through the User model,
// and create an authenticated session.
router.post("/register", async (req, res, next) => {
  try {
    const name =
      typeof req.body.name === "string" ? req.body.name.trim() : "";
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    if (name.length < 2 || name.length > 80) {
      return res.status(400).json({
        success: false,
        message: "Name must contain between 2 and 80 characters."
      });
    }

    if (!isValidEmail(email) || email.length > 254) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address."
      });
    }

    if (!isStrongPassword(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number and a special character."
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "An account with this email address already exists."
      });
    }

    const user = await User.create({ name, email, password });

    await regenerateSession(req);
    req.session.userId = user._id.toString();
    req.session.user = publicUser(user);
    await saveSession(req);

    return res.status(201).json({
      success: true,
      message: "Account created successfully.",
      user: req.session.user
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "An account with this email address already exists."
      });
    }

    return next(error);
  }
});

// POST /api/auth/login
// Existing accounts can sign in with their original password.
router.post("/login", async (req, res, next) => {
  try {
    const email =
      typeof req.body.email === "string"
        ? req.body.email.trim().toLowerCase()
        : "";
    const password =
      typeof req.body.password === "string" ? req.body.password : "";

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    await regenerateSession(req);
    req.session.userId = user._id.toString();
    req.session.user = publicUser(user);
    await saveSession(req);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: req.session.user
    });
  } catch (error) {
    return next(error);
  }
});

// GET /api/auth/me — protected current-user endpoint.
router.get("/me", requireAuth, (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.session.user
  });
});

// POST /api/auth/logout
router.post("/logout", requireAuth, async (req, res, next) => {
  try {
    await new Promise((resolve, reject) => {
      req.session.destroy((error) => {
        if (error) return reject(error);
        return resolve();
      });
    });

    res.clearCookie("allbirds.sid", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/"
    });

    return res.status(200).json({
      success: true,
      message: "You have been logged out."
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
