import api from "./api";

export const contactAPI = {
  sendMessage: (messageData) => api.post("/contact", messageData),
  getMessages: () => api.get("/contact"), // For future admin panel
};
