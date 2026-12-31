
const Invitation = require("../models/Invitation");

const seedInvitations = async (event) => {
  try {
    const invitation = await Invitation.findOneAndUpdate(
      { event_id: event._id },
      {
        event_id: event._id,
        invitation_link: "https://example.com/invite/college-fest-2027",
        expiry_date: new Date("2027-01-14T23:59:59Z"),
      },
      { upsert: true,returnDocument: "after", runValidators: true }
    );

    console.log("Invitation Seeded Successfully!");

    return invitation;
  } catch (error) {
    console.error("Invitation Seeder Error:", error.message);
    throw error;
  }
};

module.exports = seedInvitations;
