// src/services/testimonialAPI.js
import api from "./api";

export const testimonialAPI = {
  // GET all testimonials
  getAll: () => api.get("/testimonial"),

  // GET single testimonial
  getById: (id) => api.get(`/testimonial/${id}`),

  // CREATE testimonial (with image upload)
  create: (testimonialData) => {
    const formData = new FormData();

    Object.keys(testimonialData).forEach((key) => {
      if (key === "image" && testimonialData[key] instanceof File) {
        formData.append("image", testimonialData[key]);
      } else {
        formData.append(key, testimonialData[key]);
      }
    });

    return api.post("/testimonial", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // UPDATE testimonial (with optional image upload)
  update: (id, testimonialData) => {
    if (testimonialData.image && testimonialData.image instanceof File) {
      const formData = new FormData();

      Object.keys(testimonialData).forEach((key) => {
        if (key === "image") {
          formData.append("image", testimonialData[key]);
        } else {
          formData.append(key, testimonialData[key]);
        }
      });

      return api.patch(`/testimonial/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } else {
      return api.patch(`/testimonial/${id}`, testimonialData);
    }
  },

  // DELETE testimonial
  delete: (id) => api.delete(`/testimonial/${id}`),
};
