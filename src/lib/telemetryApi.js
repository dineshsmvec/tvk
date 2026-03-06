const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

async function readJson(response) {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `HTTP ${response.status}`);
  }
  return response.json();
}

export async function getLatestTelemetry(vehicleType) {
  const params = new URLSearchParams();
  if (vehicleType) params.set("vehicleType", vehicleType);
  const res = await fetch(`${API_BASE_URL}/api/telemetry/latest?${params.toString()}`);
  const json = await readJson(res);
  return json.data;
}

export async function getTelemetryHistory({ vehicleType, limit = 20 } = {}) {
  const params = new URLSearchParams();
  if (vehicleType) params.set("vehicleType", vehicleType);
  params.set("limit", String(limit));
  const res = await fetch(`${API_BASE_URL}/api/telemetry/history?${params.toString()}`);
  const json = await readJson(res);
  return json.data || [];
}

export { API_BASE_URL };
