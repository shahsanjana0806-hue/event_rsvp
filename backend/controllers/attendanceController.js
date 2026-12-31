
const Attendance = require("../models/Attendance");
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const sendResponse = require("../utils/sendResponse");

// Mark Attendance
const markAttendance = async (req, res) => {
  try {
    const { registration_id, attendance_status } = req.body;

    if (!registration_id) {
      return sendResponse(
        res,
        400,
        false,
        "Please provide registration ID."
      );
    }

    const status = attendance_status || "present";

    if (!["present", "absent"].includes(status)) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid attendance status."
      );
    }

    const registration = await Registration.findById(registration_id);

    if (!registration) {
      return sendResponse(res, 404, false, "Registration not found.");
    }

    const event = await Event.findById(registration.event_id);

    if (!event) {
      return sendResponse(res, 404, false, "Event not found.");
    }

    const isAdmin = req.user.role === "admin";
    const isOrganizer =
      event.organizer_id.toString() === req.user._id.toString();

    if (!isAdmin && !isOrganizer) {
      return sendResponse(
        res,
        403,
        false,
        "You cannot manage attendance for this event."
      );
    }

    if (registration.registration_status !== "confirmed") {
      return sendResponse(
        res,
        400,
        false,
        "Only confirmed registrations can have attendance marked."
      );
    }

    let attendance = await Attendance.findOne({
      registration_id,
    });

    if (attendance) {
      attendance.attendance_status = status;
      attendance.verified_by = req.user._id;
      attendance.check_in_time = new Date();
      await attendance.save();
    } else {
      attendance = await Attendance.create({
        registration_id,
        verified_by: req.user._id,
        attendance_status: status,
      });
    }

    return sendResponse(
      res,
      200,
      true,
      "Attendance marked successfully.",
      attendance
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Attendance By Event
const getEventAttendance = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return sendResponse(res, 404, false, "Event not found.");
    }

    const isAdmin = req.user.role === "admin";
    const isOrganizer =
      event.organizer_id.toString() === req.user._id.toString();

    if (!isAdmin && !isOrganizer) {
      return sendResponse(
        res,
        403,
        false,
        "You cannot view this attendance."
      );
    }

    const registrations = await Registration.find({
      event_id: req.params.eventId,
    }).select("_id guest_id registration_status");

    const attendance = await Attendance.find({
      registration_id: { $in: registrations.map((item) => item._id) },
    })
      .populate({
        path: "registration_id",
        populate: [
          { path: "guest_id", select: "guest_name email phone" },
          { path: "event_id", select: "event_name event_date" },
        ],
      })
      .populate("verified_by", "name email");

    return sendResponse(
      res,
      200,
      true,
      "Attendance fetched successfully.",
      attendance
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get My Attendance
const getMyAttendance = async (req, res) => {
  try {
    const registrations = await Registration.find({
      guest_id: req.params.guestId,
    }).select("_id");

    const attendance = await Attendance.find({
      registration_id: { $in: registrations.map((item) => item._id) },
    }).populate({
      path: "registration_id",
      populate: {
        path: "event_id",
        select: "event_name event_date event_time venue",
      },
    });

    return sendResponse(
      res,
      200,
      true,
      "Your attendance fetched successfully.",
      attendance
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  markAttendance,
  getEventAttendance,
  getMyAttendance,
};
