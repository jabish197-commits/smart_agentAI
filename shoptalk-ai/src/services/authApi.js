import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const authApi = axios.create({

  baseURL: API_URL,

  headers: {

    "Content-Type": "application/json"

  }

});

// ==========================================
// Token Storage
// ==========================================

export const saveAuthSession = (data) => {

  if (data?.token) {

    localStorage.setItem("token", data.token);

  }

  if (data?.user) {

    localStorage.setItem("user", JSON.stringify(data.user));

  }

};

export const clearAuthSession = () => {

  localStorage.removeItem("token");

  localStorage.removeItem("authToken");

  localStorage.removeItem("smartBuyToken");

  localStorage.removeItem("user");

};

// ==========================================
// Register
// ==========================================

export const register = async (payload) => {

  const response = await authApi.post("/auth/register", payload);

  saveAuthSession(response.data);

  return response.data;

};

// ==========================================
// Login
// ==========================================

export const login = async (payload) => {

  const response = await authApi.post("/auth/login", payload);

  saveAuthSession(response.data);

  return response.data;

};

export default authApi;
