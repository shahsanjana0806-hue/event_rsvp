
import API from "./api";

// Generate Registration QR Code
export const generateRegistrationQR = async (registrationId) => {
  const response = await API.get(
    `/attendance/qr/${registrationId}`
  );

  return response.data;
};

// Scan and Verify QR Code
export const scanQRCode = async (qrToken) => {
  const response = await API.post("/attendance/scan", {
    qr_token: qrToken,
  });

  return response.data;
};
