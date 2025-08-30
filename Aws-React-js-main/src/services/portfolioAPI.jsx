// src/services/portfolioAPI.js
import api from "./api";

export const portfolioAPI = {
  getAll: () => api.get("/portfolio"),
  getById: (id) => api.get(`/portfolio/${id}`),
};
