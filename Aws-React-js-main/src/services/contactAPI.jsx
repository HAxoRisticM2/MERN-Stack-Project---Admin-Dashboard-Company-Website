import api from "./api";

export const contactAPI = {
  sendMessage: (messageData) => api.post("/messages", messageData),
  getMessages: () => api.get("/messages"), // For future admin panel
};
