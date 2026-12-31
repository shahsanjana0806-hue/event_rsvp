
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const seedUsers = async () => {
  try {
    const adminPassword = await bcrypt.hash("Admin@123", 12);
    const organizerPassword = await bcrypt.hash("Organizer@123", 12);

    const admin = await User.findOneAndUpdate(
      { email: "admin@gmail.com" },
      {
        name: "Admin User",
        email: "admin@gmail.com",
        password: adminPassword,
        role: "admin",
        phone: "9876543210",
      },
      { upsert: true, returnDocument: "after", runValidators: true }
    );

    const organizer = await User.findOneAndUpdate(
      { email: "rahul@gmail.com" },
      {
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        password: organizerPassword,
        role: "organizer",
        phone: "9876543211",
      },
      { upsert: true, returnDocument: "after", runValidators: true }
    );

    console.log("Users Seeded Successfully!");

    return { admin, organizer };
  } catch (error) {
    console.error("User Seeder Error:", error.message);
    throw error;
  }
};

module.exports = seedUsers;
