import { resolveApiBaseUrl } from "./apiBaseUrl.js";

export const API_BASE_URL = resolveApiBaseUrl(
  import.meta.env.VITE_API_BASE_URL,
  import.meta.env.PROD,
);
