
import API from "./api";

// Get All Guests
export const getAllGuests = async () => {
  const response = await API.get("/guests");
  return response.data;
};

// Get Guest By ID
export const getGuestById = async (guestId) => {
  const response = await API.get(`/guests/${guestId}`);
  return response.data;
};

// Update Guest
export const updateGuest = async (guestId, guestData) => {
  const response = await API.put(`/guests/${guestId}`, guestData);
  return response.data;
};

// Delete Guest
export const deleteGuest = async (guestId) => {
  const response = await API.delete(`/guests/${guestId}`);
  return response.data;
};

export default {
  getAllGuests,
  getGuestById,
  updateGuest,
  deleteGuest,
};
