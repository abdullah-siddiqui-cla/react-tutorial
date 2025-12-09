import axios from "axios";

// Create axios instance with base configuration
const httpClient = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 seconds
});

// Request interceptor to add Bearer token from localStorage
httpClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("accessToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor (optional - for error handling)
httpClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem("accessToken");
      window.location.href = "/signin";
    }

    return Promise.reject(error);
  }
);

// GET method
export const get = async (url, config = {}) => {
  const response = await httpClient.get(url, config);
  return response.data;
};

// POST method
export const post = async (url, data = {}, config = {}) => {
  const response = await httpClient.post(url, data, config);
  return response.data;
};

export default httpClient;

