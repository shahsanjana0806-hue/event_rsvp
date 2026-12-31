
const User = require("../models/User");
const sendResponse = require("../utils/sendResponse");

// Get All Users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    return sendResponse(
      res,
      200,
      true,
      "Users fetched successfully.",
      users
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Single User
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return sendResponse(res, 404, false, "User not found.");
    }

    return sendResponse(res, 200, true, "User fetched successfully.", user);
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Update User
const updateUser = async (req, res) => {
  try {
    const { name, email, phone, role } = req.body;

    const user = await User.findById(req.params.id);

    if (!user) {
      return sendResponse(res, 404, false, "User not found.");
    }

    if (email && email.toLowerCase() !== user.email) {
      const existingUser = await User.findOne({
        email: email.toLowerCase(),
      });

      if (existingUser) {
        return sendResponse(res, 400, false, "Email already in use.");
      }
    }

    if (role && !["admin", "organizer"].includes(role)) {
      return sendResponse(res, 400, false, "Invalid user role.");
    }

    if (name !== undefined) user.name = name;
    if (email !== undefined) user.email = email;
    if (phone !== undefined) user.phone = phone;
    if (role !== undefined) user.role = role;

    await user.save();

    const updatedUser = await User.findById(user._id).select("-password");

    return sendResponse(
      res,
      200,
      true,
      "User updated successfully.",
      updatedUser
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Delete User
const deleteUser = async (req, res) => {
  try {
    if (req.user._id.toString() === req.params.id) {
      return sendResponse(
        res,
        400,
        false,
        "You cannot delete your own account."
      );
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return sendResponse(res, 404, false, "User not found.");
    }

    await User.findByIdAndDelete(req.params.id);

    return sendResponse(res, 200, true, "User deleted successfully.");
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
