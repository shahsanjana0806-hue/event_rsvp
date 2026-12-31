
const Event = require("../models/Event");

const seedEvents = async (users) => {
  try {
    const organizer = users.organizer;

    const event = await Event.findOneAndUpdate(
      { event_name: "Annual College Fest" },
      {
        organizer_id: organizer._id,
        event_name: "Annual College Fest",
        description: "Annual cultural celebration",
        event_date: new Date("2027-01-15T00:00:00Z"),
        event_time: "10:00 AM",
        venue: "College Auditorium",
        capacity: 500,
        status: "upcoming",
      },
      { upsert: true, returnDocument: "after", runValidators: true }
    );

    console.log("Event Seeded Successfully!");

    return event;
  } catch (error) {
    console.error("Event Seeder Error:", error.message);
    throw error;
  }
};

module.exports = seedEvents;
