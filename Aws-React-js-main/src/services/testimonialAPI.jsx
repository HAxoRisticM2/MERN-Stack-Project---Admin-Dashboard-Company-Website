// src/services/testimonialAPI.js
import api from "./api";

export const testimonialAPI = {
  getAll: () => api.get("/testimonial"),
  getById: (id) => api.get(`/testimonial/${id}`),
};
