import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export function setupInterceptors(logout) {
  // Add token to every request
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  // If token is invalid/expired, logout
  api.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err?.response?.status === 401) {
        logout(); // clear token + user and redirect
      }
      return Promise.reject(err);
    }
  );
}

export default api;

