
const QRCode = require("qrcode");

const generateQR = async (data) => {
  try {
    return await QRCode.toDataURL(data);
  } catch (error) {
    throw new Error("QR generation failed: " + error.message);
  }
};

module.exports = generateQR;
