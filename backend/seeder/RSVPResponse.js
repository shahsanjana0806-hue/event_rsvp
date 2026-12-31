
const RSVPResponse = require("../models/RSVPResponse");

const seedRSVPResponses = async (registration) => {
  try {
    const rsvp = await RSVPResponse.findOneAndUpdate(
      { registration_id: registration._id },
      {
        registration_id: registration._id,
        response: "accepted",
        response_date: new Date(),
      },
      { upsert: true,returnDocument: "after", runValidators: true }
    );

    console.log("RSVP Response Seeded Successfully!");

    return rsvp;
  } catch (error) {
    console.error("RSVP Seeder Error:", error.message);
    throw error;
  }
};

module.exports = seedRSVPResponses;
