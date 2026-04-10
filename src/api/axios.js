// src/api/axios.js
import axios from "axios";

const api = axios.create({
  // baseURL: "https://ecom-backend-k1t3.onrender.com/api", // change backend to port 5000
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.request.use((config) => {
  const token = document.cookie
    .split("; ")
    .find((row) => row.startsWith("token="))
    ?.split("=")[1];

  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

export default api;
