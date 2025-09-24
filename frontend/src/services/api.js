import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Schemes API
export const getSchemes = () => api.get("/schemes");
export const getScheme = (id) => api.get(`/schemes/${id}`);
export const createScheme = (schemeData) => api.post("/schemes", schemeData);
export const updateScheme = (id, schemeData) =>
  api.patch(`/schemes/${id}`, schemeData);
export const deleteScheme = (id) => api.delete(`/schemes/${id}`);

// Applications API
export const getApplications = () => api.get("/applications");
export const getApplication = (id) => api.get(`/applications/${id}`);
export const createApplication = (applicationData) =>
  api.post("/applications", applicationData);
export const updateApplication = (id, applicationData) =>
  api.patch(`/applications/${id}`, applicationData);
export const deleteApplication = (id) => api.delete(`/applications/${id}`);

export default api;
