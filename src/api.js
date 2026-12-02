
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  "https://portfolio-updated-chcaihqwn-nihala-ms-projects.vercel.app"
).replace(/\/+$/, "");

export async function apiRequest(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    const responseText = await response.text();

    let data = {};

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = { error: responseText };
    }

    if (!response.ok) {
      console.error("Portfolio API failed:", {
        status: response.status,
        data,
      });

      throw new Error(
        data.error ||
        data.message ||
        `Request failed with status ${response.status}`
      );
    }

    return data;
  } catch (error) {
    console.error("API request error:", error);
    throw error;
  }
}
