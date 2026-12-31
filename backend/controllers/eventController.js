
const Event = require("../models/Event");
const sendResponse = require("../utils/sendResponse");

// Create Event
const createEvent = async (req, res) => {
  try {
    const {
      event_name,
      description,
      event_date,
      event_time,
      venue,
      capacity,
    } = req.body;

    if (
      !event_name ||
      !description ||
      !event_date ||
      !event_time ||
      !venue ||
      !capacity
    ) {
      return sendResponse(res, 400, false, "Please provide all event details.");
    }

    const event = await Event.create({
      organizer_id: req.user._id,
      event_name,
      description,
      event_date,
      event_time,
      venue,
      capacity,
    });

    return sendResponse(res, 201, true, "Event created successfully.", event);
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get All Events
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("organizer_id", "name email")
      .sort({ createdAt: -1 });

    return sendResponse(res, 200, true, "Events fetched successfully.", events);
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Single Event
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("organizer_id", "name email");

    if (!event) {
      return sendResponse(res, 404, false, "Event not found.");
    }

    return sendResponse(res, 200, true, "Event fetched successfully.", event);
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Update Event
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return sendResponse(res, 404, false, "Event not found.");
    }

    const isAdmin = req.user.role === "admin";
    const isOrganizer =
      event.organizer_id.toString() === req.user._id.toString();

    if (!isAdmin && !isOrganizer) {
      return sendResponse(res, 403, false, "You cannot update this event.");
    }

    const allowedFields = [
      "event_name",
      "description",
      "event_date",
      "event_time",
      "venue",
      "capacity",
      "status",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        event[field] = req.body[field];
      }
    });

    await event.save();

    return sendResponse(res, 200, true, "Event updated successfully.", event);
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Delete Event
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return sendResponse(res, 404, false, "Event not found.");
    }

    const isAdmin = req.user.role === "admin";
    const isOrganizer =
      event.organizer_id.toString() === req.user._id.toString();

    if (!isAdmin && !isOrganizer) {
      return sendResponse(res, 403, false, "You cannot delete this event.");
    }

    await Event.findByIdAndDelete(req.params.id);

    return sendResponse(res, 200, true, "Event deleted successfully.");
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Organizer's Own Events
const getMyEvents = async (req, res) => {
  try {
    const events = await Event.find({
      organizer_id: req.user._id,
    }).sort({ createdAt: -1 });

    return sendResponse(
      res,
      200,
      true,
      "Your events fetched successfully.",
      events
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  getMyEvents,
};
