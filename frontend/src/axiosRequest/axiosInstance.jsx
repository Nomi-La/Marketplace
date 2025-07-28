import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://receipt-marketplace.propulsion-learn.ch/backend/api/",
    timeout: 10000,
    headers: {
        "Content-Type": "application/json",
    },
});

const devToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzU0MTI4NjY1LCJpYXQiOjE3NTM2OTY2NjUsImp0aSI6IjNlMTM3NTc2MTBhOTQ2ZGE4MTc4NTMzYWY5OGU4MDc2IiwidXNlcl9pZCI6MX0.hYtC0N0TSqK5NaDPIlELvZyGh0-yu4Dn3_hl-DUPP4M"; // il tuo token completo JWT

axiosInstance.interceptors.request.use((config) => {
    config.headers.Authorization = `Bearer ${devToken}`;
    return config;
});

export default axiosInstance;
