
const express = require("express");
const router = express.Router();

const {
  getAllGuests,
  getGuestById,
  updateGuest,
  deleteGuest,
} = require("../controllers/guestController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All guest management routes require authentication
router.use(authMiddleware);

// Get all guests - Admin and Organizer
router.get(
  "/",
  roleMiddleware("admin", "organizer"),
  getAllGuests
);

// Get guest by ID - Admin and Organizer
router.get(
  "/:id",
  roleMiddleware("admin", "organizer"),
  getGuestById
);

// Update guest - Admin and Organizer
router.put(
  "/:id",
  roleMiddleware("admin", "organizer"),
  updateGuest
);

// Delete guest - Admin and Organizer
router.delete(
  "/:id",
  roleMiddleware("admin", "organizer"),
  deleteGuest
);

module.exports = router;

