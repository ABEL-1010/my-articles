import api from "./axios.js";

export const authAPI = {
  signup: (userData) => api.post("/api/auth/signup", userData),
  login: (credentials) => api.post("/api/auth/login", credentials),
  checkAuth: () => api.get("/api/auth/check"),
};

