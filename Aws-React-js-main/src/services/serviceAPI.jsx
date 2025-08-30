import api from "./api";

// Only basic GET requests for now
export const serviceAPI = {
  getAll: () => api.get("/services"),
  getById: (id) => api.get(`/services/${id}`),
};
