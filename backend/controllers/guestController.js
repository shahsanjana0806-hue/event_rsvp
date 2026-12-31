
const Guest = require("../models/Guest");
const sendResponse = require("../utils/sendResponse");

// Get All Guests
const getAllGuests = async (req, res) => {
  try {
    const guests = await Guest.find().sort({ createdAt: -1 });

    return sendResponse(
      res,
      200,
      true,
      "Guests fetched successfully.",
      guests
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Guest By ID
const getGuestById = async (req, res) => {
  try {
    const guest = await Guest.findById(req.params.id);

    if (!guest) {
      return sendResponse(res, 404, false, "Guest not found.");
    }

    return sendResponse(
      res,
      200,
      true,
      "Guest fetched successfully.",
      guest
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Update Guest
const updateGuest = async (req, res) => {
  try {
    const { guest_name, email, phone } = req.body;

    const guest = await Guest.findById(req.params.id);

    if (!guest) {
      return sendResponse(res, 404, false, "Guest not found.");
    }

    if (guest_name !== undefined) guest.guest_name = guest_name;
    if (email !== undefined) guest.email = email;
    if (phone !== undefined) guest.phone = phone;

    await guest.save();

    return sendResponse(
      res,
      200,
      true,
      "Guest updated successfully.",
      guest
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Delete Guest
const deleteGuest = async (req, res) => {
  try {
    const guest = await Guest.findById(req.params.id);

    if (!guest) {
      return sendResponse(res, 404, false, "Guest not found.");
    }

    await Guest.findByIdAndDelete(req.params.id);

    return sendResponse(res, 200, true, "Guest deleted successfully.");
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  getAllGuests,
  getGuestById,
  updateGuest,
  deleteGuest,
};
