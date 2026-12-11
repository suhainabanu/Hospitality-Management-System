import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8001/api",
});

api.interceptors.request.use((config) => {
  const accessToken = localStorage.getItem("sociostay_access");
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

export async function login(username, password) {
  const { data } = await api.post("/token/", { username, password });
  localStorage.setItem("sociostay_access", data.access);
  localStorage.setItem("sociostay_refresh", data.refresh);
  return data;
}

export default api;
