
const Invitation = require("../models/Invitation");
const Event = require("../models/Event");
const {
  createInvitation,
  getInvitationByToken,
} = require("../services/invitationService");
const sendEmail = require("../services/emailService");
const sendResponse = require("../utils/sendResponse");

// Create Invitation
const createEventInvitation = async (req, res) => {
  try {
    const { event_id, expiry_date } = req.body;

    if (!event_id || !expiry_date) {
      return sendResponse(
        res,
        400,
        false,
        "Please provide event ID and expiry date."
      );
    }

    const event = await Event.findById(event_id);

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
        "You cannot create an invitation for this event."
      );
    }

    const expiryDate = new Date(expiry_date);

    if (Number.isNaN(expiryDate.getTime()) || expiryDate <= new Date()) {
      return sendResponse(
        res,
        400,
        false,
        "Please provide a valid future expiry date."
      );
    }

    const invitation = await createInvitation(event_id, expiryDate);

    const invitationUrl =
      `${process.env.FRONTEND_URL || "http://localhost:3000"}/invite/` +
      invitation.invitation_link;

    return sendResponse(
      res,
      201,
      true,
      "Invitation created successfully.",
      {
        invitation,
        invitationUrl,
      }
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Invitation By Token (Public)
const getInvitationDetails = async (req, res) => {
  try {
    const invitation = await getInvitationByToken(req.params.token);

    if (!invitation) {
      return sendResponse(
        res,
        404,
        false,
        "Invitation not found or expired."
      );
    }

    return sendResponse(
      res,
      200,
      true,
      "Invitation fetched successfully.",
      invitation
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get Invitations For an Event
const getEventInvitations = async (req, res) => {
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
        "You cannot view these invitations."
      );
    }

    const invitations = await Invitation.find({
      event_id: req.params.eventId,
    }).populate("event_id", "event_name event_date venue");

    return sendResponse(
      res,
      200,
      true,
      "Invitations fetched successfully.",
      invitations
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Send Invitation Email
const sendInvitationEmail = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return sendResponse(res, 400, false, "Please provide guest email.");
    }

    const invitation = await Invitation.findById(req.params.id)
      .populate("event_id");

    if (!invitation || invitation.expiry_date <= new Date()) {
      return sendResponse(
        res,
        404,
        false,
        "Invitation not found or expired."
      );
    }

    const event = invitation.event_id;

    const isAdmin = req.user.role === "admin";
    const isOrganizer =
      event.organizer_id.toString() === req.user._id.toString();

    if (!isAdmin && !isOrganizer) {
      return sendResponse(
        res,
        403,
        false,
        "You cannot send this invitation."
      );
    }

    const invitationUrl =
      `${process.env.FRONTEND_URL || "http://localhost:3000"}/invite/` +
      invitation.invitation_link;

    const message = `
      <h2>You're Invited!</h2>
      <p>You are invited to <strong>${event.event_name}</strong>.</p>
      <p>Date: ${new Date(event.event_date).toLocaleDateString()}</p>
      <p>Time: ${event.event_time}</p>
      <p>Venue: ${event.venue}</p>
      <p><a href="${invitationUrl}">View Invitation</a></p>
    `;

    await sendEmail(email, `Invitation: ${event.event_name}`, message);

    return sendResponse(res, 200, true, "Invitation email sent successfully.");
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  createEventInvitation,
  getInvitationDetails,
  getEventInvitations,
  sendInvitationEmail,
};
    