
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const checkAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const user = await User.findOne({ email: "admin@gmail.com" });

    if (!user) {
      console.log("ADMIN USER NOT FOUND!");
      return;
    }

    console.log("Admin found:", user.email);
    console.log("Role:", user.role);
    console.log(
      "Password match:",
      await bcrypt.compare("Admin@123", user.password)
    );
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

checkAdmin();

