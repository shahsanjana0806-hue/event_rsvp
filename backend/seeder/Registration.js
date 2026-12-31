
const Registration = require("../models/Registration");

const seedRegistrations = async (event, guest) => {
  try {
    const registration = await Registration.findOneAndUpdate(
      {
        event_id: event._id,
        guest_id: guest._id,
      },
      {
        event_id: event._id,
        guest_id: guest._id,
        registration_date: new Date(),
        registration_status: "confirmed",
      },
      {
        upsert: true,
        returnDocument: "after",
        runValidators: true,
        setDefaultsOnInsert: true,
      }
    );

    console.log("Registration Seeded Successfully!");

    return registration;
  } catch (error) {
    console.error("Registration Seeder Error:", error.message);
    throw error;
  }
};

module.exports = seedRegistrations;
