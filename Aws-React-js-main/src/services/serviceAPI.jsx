import api from "./api";

export const serviceAPI = {
  // GET all services
  getAll: () => api.get("/services"),

  // GET single service
  getById: (id) => api.get(`/services/${id}`),

  // CREATE service (with image upload)
  create: (serviceData) => {
    // For forms with file uploads, use FormData
    const formData = new FormData();

    // Append all fields to FormData
    Object.keys(serviceData).forEach((key) => {
      if (key === "image" && serviceData[key] instanceof File) {
        formData.append("image", serviceData[key]);
      } else {
        formData.append(key, serviceData[key]);
      }
    });

    return api.post("/services", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  // UPDATE service (with optional image upload)
  update: (id, serviceData) => {
    // Check if we have a new image file
    if (serviceData.image && serviceData.image instanceof File) {
      const formData = new FormData();

      Object.keys(serviceData).forEach((key) => {
        if (key === "image") {
          formData.append("image", serviceData[key]);
        } else {
          formData.append(key, serviceData[key]);
        }
      });

      return api.patch(`/services/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
    } else {
      // No image update, send as JSON
      return api.patch(`/services/${id}`, serviceData);
    }
  },

  // DELETE service
  delete: (id) => api.delete(`/services/${id}`),
};
