
const Guest = require("../models/Guest");

const seedGuests = async () => {
  try {
    const guest = await Guest.findOneAndUpdate(
      { email: "priya@gmail.com" },
      {
        guest_name: "Priya Patel",
        email: "priya@gmail.com",
        phone: "9876543212",
      },
      { upsert: true, returnDocument: "after", runValidators: true }
    );

    console.log("Guest Seeded Successfully!");

    return guest;
  } catch (error) {
    console.error("Guest Seeder Error:", error.message);
    throw error;
  }
};

module.exports = seedGuests;
