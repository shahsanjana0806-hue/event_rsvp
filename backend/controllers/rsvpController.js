
const RSVPResponse = require("../models/RSVPResponse");
const Registration = require("../models/Registration");
const sendResponse = require("../utils/sendResponse");

// Submit RSVP Response
const submitRSVP = async (req, res) => {
  try {
    const { registration_id, response } = req.body;

    if (!registration_id || !response) {
      return sendResponse(
        res,
        400,
        false,
        "Please provide registration ID and RSVP response."
      );
    }

    if (!["accepted", "declined", "maybe"].includes(response)) {
      return sendResponse(res, 400, false, "Invalid RSVP response.");
    }

    const registration = await Registration.findById(registration_id);

    if (!registration) {
      return sendResponse(res, 404, false, "Registration not found.");
    }

    if (registration.registration_status === "cancelled") {
      return sendResponse(
        res,
        400,
        false,
        "Cannot respond to a cancelled registration."
      );
    }

    let rsvp = await RSVPResponse.findOne({
      registration_id,
    });

    if (rsvp) {
      rsvp.response = response;
      rsvp.response_date = new Date();
      await rsvp.save();
    } else {
      rsvp = await RSVPResponse.create({
        registration_id,
        response,
      });
    }

    return sendResponse(
      res,
      200,
      true,
      "RSVP response submitted successfully.",
      rsvp
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get RSVP Response By Registration
const getRSVPByRegistration = async (req, res) => {
  try {
    const rsvp = await RSVPResponse.findOne({
      registration_id: req.params.registrationId,
    }).populate("registration_id");

    if (!rsvp) {
      return sendResponse(res, 404, false, "RSVP response not found.");
    }

    return sendResponse(
      res,
      200,
      true,
      "RSVP response fetched successfully.",
      rsvp
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// Get All RSVP Responses
const getAllRSVPResponses = async (req, res) => {
  try {
    const responses = await RSVPResponse.find()
      .populate({
        path: "registration_id",
        populate: [
          { path: "guest_id", select: "guest_name email phone" },
          { path: "event_id", select: "event_name event_date" },
        ],
      })
      .sort({ response_date: -1 });

    return sendResponse(
      res,
      200,
      true,
      "RSVP responses fetched successfully.",
      responses
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  submitRSVP,
  getRSVPByRegistration,
  getAllRSVPResponses,
};
