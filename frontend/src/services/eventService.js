
import API from "./api";

// Create Event
export const createEvent = async (eventData) => {
  const response = await API.post("/events", eventData);
  return response.data;
};

// Get All Events
export const getAllEvents = async () => {
  const response = await API.get("/events");
  return response.data;
};

// Get Organizer's Events
export const getMyEvents = async () => {
  const response = await API.get("/events/my-events");
  return response.data;
};

// Get Event By ID
export const getEventById = async (eventId) => {
  const response = await API.get(`/events/${eventId}`);
  return response.data;
};

// Update Event
export const updateEvent = async (eventId, eventData) => {
  const response = await API.put(`/events/${eventId}`, eventData);
  return response.data;
};

// Delete Event
export const deleteEvent = async (eventId) => {
  const response = await API.delete(`/events/${eventId}`);
  return response.data;
};
