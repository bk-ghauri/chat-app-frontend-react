/* eslint-disable @typescript-eslint/no-explicit-any */

import axios, { AxiosError } from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true, // if using cookies for refresh tokens
});

function getAccessToken() {
  return localStorage.getItem("access_token");
}

function setAccessToken(token: string) {
  localStorage.setItem("access_token", token);
}

// Automatically attach access token
api.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor to handle token refresh
let isRefreshing = false;
let failedQueue: {
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}[] = [];

function processQueue(error: unknown, token: string | null = null) {
  failedQueue.forEach((promise) => {
    if (error) promise.reject(error);
    else promise.resolve(token);
  });
  failedQueue = [];
}

api.interceptors.response.use(
  (response) => response, // if success, just return response

  async (error: AxiosError) => {
    const originalRequest = error.config as any;

    // Only refresh on 401 errors and not for login/signup routes
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes("/auth/login")
    ) {
      if (isRefreshing) {
        // Wait for refresh to finish, then retry
        return new Promise(function (resolve, reject) {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            if (token && originalRequest.headers)
              originalRequest.headers["Authorization"] = "Bearer " + token;
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Refresh token
        const response = await axios.post(
          `${API_BASE_URL}/auth/refresh`,
          null,
          {
            withCredentials: true,
            headers: { Authorization: `Bearer ${getAccessToken()}` },
          }
        );

        const newToken = response.data.access_token;
        setAccessToken(newToken);
        api.defaults.headers.common["Authorization"] = "Bearer " + newToken;
        processQueue(null, newToken);
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        localStorage.removeItem("access_token");
        window.location.href = "/login"; // redirect user to login
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    // Otherwise, reject error
    return Promise.reject(error);
  }
);

export default api;
