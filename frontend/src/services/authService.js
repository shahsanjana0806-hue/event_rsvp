
import API from "./api";

// User Registration
export const registerUser = async (userData) => {
  const response = await API.post("/auth/register", userData);
  return response.data;
};

// User Login
export const loginUser = async (loginData) => {
  const response = await API.post("/auth/login", loginData);
  return response.data;
};

// Get Logged-in User
export const getMe = async () => {
  const response = await API.get("/auth/me");
  return response.data;
};
