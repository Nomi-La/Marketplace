import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://receipt-marketplace.propulsion-learn.ch/backend/api/",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default axiosInstance;
