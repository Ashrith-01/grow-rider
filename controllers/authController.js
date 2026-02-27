const User = require("../models/User");
const generateToken = require("../utils/generateToken");

exports.register = async (req, res) => {
  try {
    const { username, password, avatar } = req.body;
    if (!username || !password) {
      return res.status(400).json({ message: "Username and password required" });
    }
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }
    const user = await User.create({ username, password, avatar });
    const token = generateToken(user);
    res.status(201).json({
      user: {
        username: user.username,
        avatar: user.avatar,
        preferences: user.preferences,
      },
      token,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user);
      return res.json({
        user: {
          username: user.username,
          avatar: user.avatar,
          preferences: user.preferences,
        },
        token,
      });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({
      username: user.username,
      avatar: user.avatar,
      preferences: user.preferences,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });
    const { avatar, preferences } = req.body;
    if (avatar) user.avatar = avatar;
    if (preferences) user.preferences = preferences;
    await user.save();
    res.json({
      username: user.username,
      avatar: user.avatar,
      preferences: user.preferences,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
