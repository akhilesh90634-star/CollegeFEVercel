const API_BASE_URL = "https://collegeberender.onrender.com";

/**
 * Refresh access token using refresh token (cookie)
 */
const refreshAccessToken = async () => {
  const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
    method: "POST",
    credentials: "include", // 🔥 send refresh-token cookie
  });

  if (!res.ok) {
    throw new Error("Session expired");
  }

  const data = await res.json();
  localStorage.setItem("token", data.accessToken);
  return data.accessToken;
};

/**
 * Main API helper
 */
export const apiFetch = async (url, options = {}) => {
  let token = localStorage.getItem("token");

  const headers = {
    ...(options.headers || {}),
    Authorization: token ? `Bearer ${token}` : "",
  };

  let response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
    credentials: "include",
  });

  // 🔁 If access token expired
  if (response.status === 401) {
    try {
      token = await refreshAccessToken();

      // retry original request with new token
      const retryHeaders = {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      };

      response = await fetch(`${API_BASE_URL}${url}`, {
        ...options,
        headers: retryHeaders,
        credentials: "include",
      });
    } catch (err) {
      // refresh failed → logout
      localStorage.clear();
      window.location.href = "/login";
      throw err;
    }
  }

  return response;
};