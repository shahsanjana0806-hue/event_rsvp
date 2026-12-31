
const express = require("express");
const router = express.Router();

const {
  createRegistration,
  getEventRegistrations,
  updateRegistrationStatus,
  deleteRegistration,
} = require("../controllers/registrationController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public route - Guest registration
router.post("/", createRegistration);

// Protected routes - Admin and Organizer
router.use(authMiddleware, roleMiddleware("admin", "organizer"));

// Get registrations for an event
router.get("/event/:eventId", getEventRegistrations);

// Update registration status
router.put("/:id/status", updateRegistrationStatus);

// Delete registration
router.delete("/:id", deleteRegistration);

module.exports = router;
