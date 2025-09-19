import api from "./axios.js";  // your configured axios instance

export const articleAPI = {
  create: (articleData) => api.post("/api/articles/create", articleData),
  getAll: () => api.get("/api/articles"),
  getById: (id) => api.get(`/api/articles/${id}`),
  getByUser: (userId) => api.get(`/api/articles/user/${userId}`),
};
