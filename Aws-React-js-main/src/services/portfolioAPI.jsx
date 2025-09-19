// src/services/portfolioAPI.js
import api from "./api";

export const portfolioAPI = {
  // GET all projects
  getAll: () => api.get("/portfolio"),

  // GET single project
  getById: (id) => api.get(`/portfolio/${id}`),

  // CREATE project (with image upload)
  create: (projectData) => {
    const formData = new FormData();

    Object.keys(projectData).forEach((key) => {
      if (key === "image" && projectData[key] instanceof File) {
        formData.append("image", projectData[key]);
      } else {
        formData.append(key, projectData[key]);
      }
    });

    return api.post("/portfolio", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // UPDATE project (with optional image upload)
  update: (id, projectData) => {
    if (projectData.image && projectData.image instanceof File) {
      const formData = new FormData();

      Object.keys(projectData).forEach((key) => {
        if (key === "image") {
          formData.append("image", projectData[key]);
        } else {
          formData.append(key, projectData[key]);
        }
      });

      return api.patch(`/portfolio/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } else {
      return api.patch(`/portfolio/${id}`, projectData);
    }
  },

  // DELETE project
  delete: (id) => api.delete(`/portfolio/${id}`),
};
