
const express = require("express");
const router = express.Router();

const {
  submitRSVP,
  getRSVPByRegistration,
  getAllRSVPResponses,
} = require("../controllers/rsvpController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Guest submits RSVP response
router.post("/", submitRSVP);

// Protected routes
router.use(authMiddleware);

// Admin and Organizer can view all RSVP responses
router.get(
  "/",
  roleMiddleware("admin", "organizer"),
  getAllRSVPResponses
);

// View RSVP by Registration ID
router.get(
  "/registration/:registrationId",
  roleMiddleware("admin", "organizer"),
  getRSVPByRegistration
);

module.exports = router;