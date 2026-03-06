import { API_BASE_URL } from "./telemetryApi";

async function readJson(response) {
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || `HTTP ${response.status}`);
  }
  return payload;
}

function toApiUrl(path) {
  return `${API_BASE_URL}${path}`;
}

async function postJson(path, payload) {
  try {
    const response = await fetch(toApiUrl(path), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return await readJson(response);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error("Cannot connect to API server. Start backend and try again.");
    }
    throw error;
  }
}

export async function signupUser(payload) {
  return postJson("/api/auth/signup", payload);
}

export async function loginUser(payload) {
  return postJson("/api/auth/login", payload);
}
