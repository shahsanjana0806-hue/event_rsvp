
require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");

const seedUsers = require("./User");
const seedEvents = require("./Event");
const seedGuests = require("./Guest");
const seedInvitations = require("./Invitation");
const seedRegistrations = require("./Registration");
const seedRSVPResponses = require("./RSVPResponse");
const seedAttendance = require("./Attendance");

const importData = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    console.log("\nStarting Database Seeding...\n");

    // 1. Seed Users
    const users = await seedUsers();

    // 2. Seed Events
    const event = await seedEvents(users);

    // 3. Seed Guests
    const guest = await seedGuests();

    // 4. Seed Invitations
    await seedInvitations(event);

    // 5. Seed Registrations
    const registration = await seedRegistrations(event, guest);

    // 6. Seed RSVP Responses
    await seedRSVPResponses(registration);

    // 7. Seed Attendance
    await seedAttendance(registration, users);

    console.log("\nAll Data Seeded Successfully!");

  } catch (error) {
    console.error("\nDatabase Seeding Failed:", error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
    console.log("MongoDB Connection Closed.");
  }
};

importData();
