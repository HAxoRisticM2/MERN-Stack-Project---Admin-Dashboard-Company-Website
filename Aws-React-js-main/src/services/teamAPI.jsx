// src/services/teamAPI.js
import api from "./api";

export const teamAPI = {
  getAll: () => api.get("/ourTeam"),
  getById: (id) => api.get(`/ourTeam/${id}`),
};
