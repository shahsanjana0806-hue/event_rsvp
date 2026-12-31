
const Attendance = require("../models/Attendance");

const seedAttendance = async (registration, users) => {
  try {
    const organizer = users.organizer;

    const attendance = await Attendance.findOneAndUpdate(
      { registration_id: registration._id },
      {
        registration_id: registration._id,
        verified_by: organizer._id,
        check_in_time: new Date("2027-01-15T04:30:00Z"),
        attendance_status: "present",
      },
      { upsert: true, returnDocument: "after", runValidators: true }
    );

    console.log("Attendance Seeded Successfully!");

    return attendance;
  } catch (error) {
    console.error("Attendance Seeder Error:", error.message);
    throw error;
  }
};

module.exports = seedAttendance;
