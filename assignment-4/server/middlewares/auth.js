// Protect routes that should only be available to signed-in users.
const requireAuth = (req, res, next) => {
  if (!req.session || !req.session.userId) {
    return res.status(401).json({
      success: false,
      message: "Authentication required. Please log in first."
    });
  }

  return next();
};

module.exports = requireAuth;
