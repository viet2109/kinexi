import { env } from "@/app/config/env";
import { store } from "@/app/store";
import { setToken } from "@/features/auth/slices/authSlice";
import axios, {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface ErrorResponse {
  message?: string;
  error?: string;
  statusCode?: number;
}
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else if (token) {
      promise.resolve(token);
    }
  });
  failedQueue = [];
};

const AUTH_EXCLUDE = [
  "/auth/login",
  "/auth/register",
  "/auth/token/refresh",
  "/auth/password/forgot",
  "/auth/password/reset",
  "/auth/email/verify",
];

const axiosClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 30000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const accessToken = store.getState().auth.token;
    if (!config.headers.Authorization && accessToken) {
      config.headers.set("Authorization", `Bearer ${accessToken}`);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axiosClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError<ErrorResponse>) => {
    if (!error.response) {
      return Promise.reject({
        message: "Network error. Please check your connection.",
        isNetworkError: true,
      });
    }

    const originalRequest = error.config as RetryableRequestConfig;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    const { status } = error.response;

    if (status !== 401) {
      return Promise.reject(error);
    }

    const reqUrl = originalRequest.url || "";
    if (AUTH_EXCLUDE.some((path) => reqUrl.includes(path))) {
      return Promise.reject(error);
    }

    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          if (originalRequest.headers) {
            originalRequest.headers["Authorization"] = `Bearer ${token}`;
          }
          return axiosClient(originalRequest);
        })
        .catch((err) => {
          return Promise.reject(err);
        });
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const refreshClient = axios.create({
        baseURL: env.apiUrl,
        timeout: 10000,
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      });

      const xsrfToken = await refreshClient.get<string>("/csrf");
      const resp = await refreshClient.post<string>(
        "/auth/token/refresh",
        {},
        {
          headers: {
            "X-XSRF-TOKEN": xsrfToken.data,
          },
        }
      );

      const newAccessToken = resp.data;

      store.dispatch(setToken(newAccessToken));

      processQueue(null, newAccessToken);

      if (originalRequest.headers) {
        originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
      }

      return axiosClient(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);

      window.dispatchEvent(new CustomEvent("auth:session-expired"));

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  }
);

export default axiosClient;
