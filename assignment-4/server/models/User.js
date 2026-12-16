const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// A user document stores account details. Passwords are never stored as plain text.
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      match: [
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{8,}$/,
        "Password must include uppercase, lowercase, number and special character."
      ],
      select: false
    }
  },
  {
    timestamps: true,
    collection: "users"
  }
);

// Hash the password before MongoDB saves a new or changed password.
userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 12);
});

// Compare a login attempt with the one-way hash stored in MongoDB.
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

const User =
  mongoose.models.User || mongoose.model("User", userSchema);

module.exports = User;
