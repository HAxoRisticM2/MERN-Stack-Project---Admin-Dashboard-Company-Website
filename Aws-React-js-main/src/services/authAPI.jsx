import api from "./api";

export const authAPI = {
  login: (credentials) => api.post("/users/login", credentials),
  logout: () => api.post("/users/logout"),
  register: (userData) => api.post("/users/register", userData),
};
