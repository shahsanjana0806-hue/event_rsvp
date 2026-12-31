
const express = require("express");
const router = express.Router();

const {
  markAttendance,
  getEventAttendance,
} = require("../controllers/attendanceController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// All attendance routes require authentication
router.use(authMiddleware);

// Mark attendance - Admin and Organizer
router.post(
  "/",
  roleMiddleware("admin", "organizer"),
  markAttendance
);

// Get attendance for an event - Admin and Organizer
router.get(
  "/event/:eventId",
  roleMiddleware("admin", "organizer"),
  getEventAttendance
);

module.exports = router;
