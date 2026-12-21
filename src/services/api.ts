import axios, {
  type InternalAxiosRequestConfig,
} from "axios";

// Track retry attempts for individual requests.
declare module "axios" {
  interface InternalAxiosRequestConfig {
    _retryCount?: number;
  }
}

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:8080/api",

  headers: {
    "Content-Type": "application/json",
  },

  // Render Free can take time to wake up after inactivity.
  timeout: 90000,
});

// Attach the latest token to every API request.
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("daybasket_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Automatically retry temporary GET request failures.
// Never retry POST, PUT, PATCH or DELETE operations.
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const config = error.config as
      | InternalAxiosRequestConfig
      | undefined;

    if (!config) {
      return Promise.reject(error);
    }

    const method = config.method?.toLowerCase();

    const isSafeGetRequest = method === "get";

    const isCancelled =
      axios.isCancel(error) ||
      error.code === "ERR_CANCELED";

    const isTemporaryFailure =
      error.code === "ECONNABORTED" ||
      error.code === "ETIMEDOUT" ||
      error.code === "ERR_NETWORK" ||
      [502, 503, 504].includes(error.response?.status);

    const retryCount = config._retryCount ?? 0;
    const maximumRetries = 2;

    if (
      !isSafeGetRequest ||
      isCancelled ||
      !isTemporaryFailure ||
      retryCount >= maximumRetries
    ) {
      return Promise.reject(error);
    }

    config._retryCount = retryCount + 1;

    // Wait 1.5 seconds before the first retry,
    // then 3 seconds before the second retry.
    const delay = 1500 * Math.pow(2, retryCount);

    await new Promise((resolve) => setTimeout(resolve, delay));

    return api(config);
  }
);

export const setAuthToken = (token: string | null) => {
  if (token) {
    localStorage.setItem("daybasket_token", token);
  } else {
    localStorage.removeItem("daybasket_token");
  }
};

// Preserve the token when authentication fails.
// Authentication failures should be diagnosed separately.
export default api;