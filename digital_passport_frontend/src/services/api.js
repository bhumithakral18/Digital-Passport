import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: 15000,
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("dp_token");
  if (token && token !== "demo-token") config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const apiRoutes = {
  login: (payload) => api.post("/auth/login", payload),
  analyseIssue: (payload) => api.post("/ai/analyze-issue", payload),
  getStartups: (params = {}) => api.get("/startups", { params }),
  createRequest: (payload) => api.post("/requests", payload),
  getRequests: (params = {}) => api.get("/requests", { params }),
  updateRequest: (id, payload) => api.patch(`/requests/${id}/status`, payload),
  createReview: (payload) => api.post("/reviews", payload),
  getMessages: (params = {}) => api.get("/messages", { params }),
  sendMessage: (payload) => api.post("/messages", payload),
  getInvitations: () => api.get("/invitations"),
  createInvitation: (payload) => api.post("/invitations", payload),
  getVerifications: () => api.get("/admin/verifications"),
  updateVerification: (id, payload) => api.patch(`/admin/verifications/${id}`, payload)
};

export default api;
