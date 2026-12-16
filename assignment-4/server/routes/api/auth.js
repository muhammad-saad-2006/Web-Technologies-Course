const express = require("express");

const User = require("../../models/User");
const requireAuth = require("../../middlewares/auth");

const router = express.Router();

const isValidEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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
// Create an account, hash its password through the User model, and sign it in.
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

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters."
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

    // Renew the session ID after authentication to reduce session-fixation risk.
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
    // A unique index also protects against two requests registering the
    // same email at nearly the same time.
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
// Verify the password and create an authenticated session.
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

// GET /api/auth/me
// This protected route is a simple way to confirm that the session works.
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
