
import API from "./api";

// Submit RSVP Response
export const submitRSVP = async (rsvpData) => {
  const response = await API.post("/rsvp", rsvpData);
  return response.data;
};

// Get All RSVP Responses
export const getAllRSVPResponses = async () => {
  const response = await API.get("/rsvp");
  return response.data;
};

// Get RSVP By Registration ID
export const getRSVPByRegistration = async (registrationId) => {
  const response = await API.get(
    `/rsvp/registration/${registrationId}`
  );

  return response.data;
};
