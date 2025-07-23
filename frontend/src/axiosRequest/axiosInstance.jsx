import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://receipt-marketplace.propulsion-learn.ch/backend/api/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const devToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzUzNzEzODIxLCJpYXQiOjE3NTMyODE4MjEsImp0aSI6IjQxNTJjYTVjNDhiMTQwYzJhMTJmZmZmYTA0OGM2MGYyIiwidXNlcl9pZCI6Mn0.d3RXctoHrbXo4UKpKzj2_BrCkFdHSDC0jseCB7IknRU"; // il tuo token completo JWT

axiosInstance.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${devToken}`;
  return config;
});

export default axiosInstance;