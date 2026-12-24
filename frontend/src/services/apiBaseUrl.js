const isLoopbackUrl = (value) => {
  try {
    const hostname = new URL(value).hostname;
    return (
      hostname === "localhost" ||
      hostname === "[::1]" ||
      /^127(?:\.\d{1,3}){3}$/.test(hostname)
    );
  } catch {
    return false;
  }
};

export const resolveApiBaseUrl = (configuredUrl, isProduction) => {
  const normalizedUrl =
    typeof configuredUrl === "string" ? configuredUrl.trim() : "";

  if (isProduction && (!normalizedUrl || isLoopbackUrl(normalizedUrl))) {
    return "/api";
  }

  return normalizedUrl || "http://localhost:5000/api";
};
