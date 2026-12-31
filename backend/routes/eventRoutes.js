
const express = require("express");
const router = express.Router();

const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getMyEvents,
} = require("../controllers/eventController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public route - Get all events
router.get("/", getAllEvents);

// Protected routes
router.use(authMiddleware);

// Get organizer's own events
router.get("/my-events", roleMiddleware("organizer"), getMyEvents);

// Create event - Organizer only
router.post(
  "/",
  roleMiddleware("organizer"),
  createEvent
);

// Get event by ID
router.get("/:id", getEventById);

// Update event - Admin or Organizer
router.put(
  "/:id",
  roleMiddleware("admin", "organizer"),
  updateEvent
);

// Delete event - Admin or Organizer
router.delete(
  "/:id",
  roleMiddleware("admin", "organizer"),
  deleteEvent
);

module.exports = router;
