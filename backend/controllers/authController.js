
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const sendResponse = require("../utils/sendResponse");

// Register User
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    if (!name || !email || !password) {
      return sendResponse(
        res,
        400,
        false,
        "Please provide name, email and password."
      );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return sendResponse(res, 400, false, "Email already registered.");
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "organizer",
    });

    const token = generateToken(user._id);

    return sendResponse(res, 201, true, "Registration successful.", {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Login User
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendResponse(
        res,
        400,
        false,
        "Please provide email and password."
      );
    }

    const user = await User.findOne({ email });

    if (!user) {
      return sendResponse(res, 401, false, "Invalid email or password.");
    }

    const isPasswordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordMatch) {
      return sendResponse(res, 401, false, "Invalid email or password.");
    }

    const token = generateToken(user._id);

    return sendResponse(res, 200, true, "Login successful.", {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token,
    });
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Logged-in User
const getMe = async (req, res) => {
  try {
    return sendResponse(res, 200, true, "User details fetched successfully.", {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      phone: req.user.phone,
    });
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};
