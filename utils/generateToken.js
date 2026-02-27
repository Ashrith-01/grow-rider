const jwt = require("jsonwebtoken");

const generateToken = (user) => {
  const payload = { id: user._id, username: user.username };
  return jwt.sign(payload, process.env.JWT_SECRET || "secret", {
    expiresIn: "7d",
  });
};

module.exports = generateToken;
