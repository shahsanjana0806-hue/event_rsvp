
const Invitation = require("../models/Invitation");
const crypto = require("crypto");

const createInvitation = async (eventId, expiryDate) => {
  try {
    const invitationToken = crypto.randomBytes(32).toString("hex");

    const invitation = await Invitation.create({
      event_id: eventId,
      invitation_link: invitationToken,
      expiry_date: expiryDate,
    });

    return invitation;
  } catch (error) {
    throw new Error("Invitation creation failed: " + error.message);
  }
};

const getInvitationByToken = async (token) => {
  try {
    const invitation = await Invitation.findOne({
      invitation_link: token,
      expiry_date: { $gt: new Date() },
    }).populate("event_id");

    return invitation;
  } catch (error) {
    throw new Error("Unable to fetch invitation: " + error.message);
  }
};

module.exports = {
  createInvitation,
  getInvitationByToken,
};
