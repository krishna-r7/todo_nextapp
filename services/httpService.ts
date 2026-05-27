import axios from "axios";
import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
} from "axios";

import { store } from "../redux/store";
import type { RootState } from "../redux/store";

/**
 * Axios Instance
 */
const instance: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 600000,
  maxContentLength: Infinity,
  maxBodyLength: Infinity,
  headers: {
    Accept: "application/json",
  },
});

/**
 * Request Interceptor
 */
instance.interceptors.request.use(
  (config) => {
    const state: RootState = store.getState();

    const token = state.user.userSession?.token;

    console.log(token,'tok');

    // For FormData don't force content-type
    if (
      config.data instanceof FormData &&
      config.headers
    ) {
      delete config.headers["Content-Type"];
    }

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response handler
 */
const responseBody = <T>(
  response: AxiosResponse<T>
): T => response.data;

/**
 * API methods
 */
const requests = {
  get: <T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    instance
      .get<T>(url, config)
      .then(responseBody),

  post: <T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    instance
      .post<T>(url, body, config)
      .then(responseBody),

  put: <T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    instance
      .put<T>(url, body, config)
      .then(responseBody),

  patch: <T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    instance
      .patch<T>(url, body, config)
      .then(responseBody),

  delete: <T = unknown>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> =>
    instance
      .delete<T>(url, config)
      .then(responseBody),
};

export default requests;