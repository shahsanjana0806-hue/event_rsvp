
const generateQR = require("../utils/generateQR");
const Registration = require("../models/Registration");

const generateRegistrationQR = async (registrationId) => {
  try {
    const registration = await Registration.findById(registrationId)
      .select("+qr_token");

    if (!registration) {
      throw new Error("Registration not found.");
    }

    const qrCode = await generateQR(registration.qr_token);

    return qrCode;
  } catch (error) {
    throw new Error("QR generation failed: " + error.message);
  }
};

module.exports = {
  generateRegistrationQR,
};
