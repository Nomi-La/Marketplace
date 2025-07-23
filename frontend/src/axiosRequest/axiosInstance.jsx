import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "https://receipt-marketplace.propulsion-learn.ch/backend/api/",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstance;