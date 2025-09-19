// src/services/teamAPI.js
import api from "./api";

export const teamAPI = {
  // GET all team members
  getAll: () => api.get("/ourTeam"),

  // GET single team member
  getById: (id) => api.get(`/ourTeam/${id}`),

  // CREATE team member (with image upload)
  create: (teamData) => {
    const formData = new FormData();

    Object.keys(teamData).forEach((key) => {
      if (key === "image" && teamData[key] instanceof File) {
        formData.append("image", teamData[key]);
      } else {
        formData.append(key, teamData[key]);
      }
    });

    return api.post("/ourTeam", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // UPDATE team member (with optional image upload)
  update: (id, teamData) => {
    if (teamData.image && teamData.image instanceof File) {
      const formData = new FormData();

      Object.keys(teamData).forEach((key) => {
        if (key === "image") {
          formData.append("image", teamData[key]);
        } else {
          formData.append(key, teamData[key]);
        }
      });

      return api.patch(`/ourTeam/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } else {
      return api.patch(`/ourTeam/${id}`, teamData);
    }
  },

  // DELETE team member
  delete: (id) => api.delete(`/ourTeam/${id}`),
};
