import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const adminApi = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

const getToken = () => (
  localStorage.getItem("token") ||
  localStorage.getItem("authToken") ||
  localStorage.getItem("smartBuyToken")
);

adminApi.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getAdminDashboard = async () => {
  const response = await adminApi.get("/admin/dashboard");

  return response.data;
};

export const updateAdminUserStatus = async (userId, status) => {
  const response = await adminApi.patch(`/admin/users/${userId}/status`, {
    status
  });

  return response.data;
};

export default adminApi;
