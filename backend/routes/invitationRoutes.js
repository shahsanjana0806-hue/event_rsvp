
const express = require("express");
const router = express.Router();

const {
  createEventInvitation,
  getInvitationDetails,
  getEventInvitations,
  sendInvitationEmail,
} = require("../controllers/invitationController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public route - View invitation using token
router.get("/view/:token", getInvitationDetails);

// Protected routes
router.use(authMiddleware, roleMiddleware("admin", "organizer"));

// Create event invitation
router.post("/", createEventInvitation);

// Get invitations for an event
router.get("/event/:eventId", getEventInvitations);

// Send invitation through email
router.post("/:id/send-email", sendInvitationEmail);

module.exports = router;
