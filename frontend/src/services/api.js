import axios from "axios";

const api = axios.create({
  // Local dev talks to the Django dev server. Hosted builds set
  // VITE_API_BASE_URL (e.g. https://smilecare-dental-api.onrender.com/api);
  // the Firebase demo build overrides this file with "/api" (static JSON).
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;