import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://receipt-marketplace.propulsion-learn.ch/backend/api/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

const devToken =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzUzNzM2NTkzLCJpYXQiOjE3NTMzMDQ1OTMsImp0aSI6IjUyMjc0YjQ5ZDRjZTQ4NzI4OWU0OWM5YmQwN2YzMjAwIiwidXNlcl9pZCI6NX0.BXW_TMMn4Bk79kDeltlxfz-Of4cRhhDvh1FgoU6uKvk"; // il tuo token completo JWT

axiosInstance.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${devToken}`;
  return config;
});

export default axiosInstance;
