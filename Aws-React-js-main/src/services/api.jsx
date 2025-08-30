// src/services/api.js
import axios from "axios";

// Simple API configuration - no complex interceptors yet
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;
