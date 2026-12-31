
const Registration = require("../models/Registration");
const Guest = require("../models/Guest");
const Event = require("../models/Event");
const { getInvitationByToken } = require("../services/invitationService");
const sendResponse = require("../utils/sendResponse");

// Create Guest Registration
const createRegistration = async (req, res) => {
  try {
    const { invitation_token, guest_name, email, phone } = req.body;

    if (!invitation_token || !guest_name || !email || !phone) {
      return sendResponse(
        res,
        400,
        false,
        "Please provide all registration details."
      );
    }

    const invitation = await getInvitationByToken(invitation_token);

    if (!invitation) {
      return sendResponse(
        res,
        404,
        false,
        "Invitation not found or expired."
      );
    }

    const eventId = invitation.event_id._id;

    const event = await Event.findById(eventId);

    if (!event || event.status === "cancelled") {
      return sendResponse(res, 400, false, "This event is unavailable.");
    }

    if (new Date(event.event_date) < new Date()) {
      return sendResponse(res, 400, false, "This event has already passed.");
    }

    const normalizedEmail = email.trim().toLowerCase();

    let guest = await Guest.findOne({ email: normalizedEmail });

    if (guest) {
      const existingRegistration = await Registration.findOne({
        event_id: eventId,
        guest_id: guest._id,
      });

      if (existingRegistration) {
        return sendResponse(
          res,
          400,
          false,
          "You are already registered for this event."
        );
      }
    } else {
      guest = await Guest.create({
        guest_name,
        email: normalizedEmail,
        phone,
      });
    }

    const registrationCount = await Registration.countDocuments({
      event_id: eventId,
      registration_status: { $ne: "cancelled" },
    });

    if (registrationCount >= event.capacity) {
      return sendResponse(res, 400, false, "Event capacity is full.");
    }

    const registration = await Registration.create({
      event_id: eventId,
      guest_id: guest._id,
      registration_status: "pending",
    });

    return sendResponse(
      res,
      201,
      true,
      "Registration successful.",
      registration
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Registrations For an Event
const getEventRegistrations = async (req, res) => {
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
        "You cannot view these registrations."
      );
    }

    const registrations = await Registration.find({
      event_id: req.params.eventId,
    })
      .populate("guest_id", "guest_name email phone")
      .populate("event_id", "event_name event_date");

    return sendResponse(
      res,
      200,
      true,
      "Registrations fetched successfully.",
      registrations
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Update Registration Status
const updateRegistrationStatus = async (req, res) => {
  try {
    const { registration_status } = req.body;

    if (
      !["pending", "confirmed", "cancelled"].includes(registration_status)
    ) {
      return sendResponse(
        res,
        400,
        false,
        "Invalid registration status."
      );
    }

    const registration = await Registration.findById(req.params.id);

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
        "You cannot update this registration."
      );
    }

    if (
      registration_status === "confirmed" &&
      registration.registration_status !== "confirmed"
    ) {
      const confirmedCount = await Registration.countDocuments({
        event_id: event._id,
        registration_status: "confirmed",
      });

      if (confirmedCount >= event.capacity) {
        return sendResponse(
          res,
          400,
          false,
          "Event capacity is full."
        );
      }
    }

    registration.registration_status = registration_status;
    await registration.save();

    return sendResponse(
      res,
      200,
      true,
      "Registration status updated successfully.",
      registration
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Delete Registration
const deleteRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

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
        "You cannot delete this registration."
      );
    }

    await Registration.findByIdAndDelete(req.params.id);

    return sendResponse(
      res,
      200,
      true,
      "Registration deleted successfully."
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  createRegistration,
  getEventRegistrations,
  updateRegistrationStatus,
  deleteRegistration,
};
