import api from "./api";

export const authAPI = {
  login: (credentials) => api.post("/users/login", credentials),
  register: (userData) => api.post("/users/register", userData),
  getProfile: () => api.get("/users/profile"),
  updateProfile: (userData) => api.patch("/users/profile", userData),
};
