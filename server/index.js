import http from "node:http";
import fs from "node:fs";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { URL } from "node:url";

const PORT = Number(process.env.API_PORT || 4000);
const DATA_DIR = path.resolve("server/data");
const DB_FILE = path.join(DATA_DIR, "telemetry.db.json");
const DB_TMP_FILE = path.join(DATA_DIR, "telemetry.db.tmp.json");
const CSE_FILE = path.join(DATA_DIR, "telemetry.cse.json");
const MAX_RECORDS = 5000;

const DEFAULT_CSE_CONFIG = {
  updateIntervalMs: 2000,
  vehicles: {
    ev: {
      battery: [60, 95],
      voltage: [360, 410],
      current: [80, 180],
      power: [20, 80],
      temperature: [28, 50],
      speed: [20, 130],
      health: [70, 100]
    },
    fuel: {
      fuelLevel: [10, 95],
      engineTemp: [75, 110],
      speed: [20, 150],
      rpm: [900, 4200],
      fuelConsumption: [6, 20],
      health: [65, 100]
    },
    hybrid: {
      battery: [35, 90],
      fuelLevel: [10, 80],
      motorPower: [10, 60],
      efficiency: [70, 98],
      speed: [20, 140],
      health: [68, 100]
    }
  }
};

const defaultDb = { telemetry: [] };
let db = defaultDb;
let cseConfig = DEFAULT_CSE_CONFIG;
let generatorTimer = null;
let writeInFlight = false;
let writeQueued = false;

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(payload));
}

function clampHistory(records) {
  if (records.length <= MAX_RECORDS) return records;
  return records.slice(records.length - MAX_RECORDS);
}

function randomFromRange(range, precision = 0) {
  if (!Array.isArray(range) || range.length < 2) return 0;
  const [min, max] = range;
  const value = Math.random() * (max - min) + min;
  return Number(value.toFixed(precision));
}

function generateTelemetryForVehicle(vehicleType, ranges) {
  const timestamp = new Date().toISOString();
  if (vehicleType === "ev") {
    return {
      id: `EV-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      vehicleType,
      timestamp,
      battery: randomFromRange(ranges.battery, 1),
      voltage: randomFromRange(ranges.voltage, 1),
      current: randomFromRange(ranges.current, 1),
      power: randomFromRange(ranges.power, 1),
      temperature: randomFromRange(ranges.temperature, 1),
      speed: randomFromRange(ranges.speed, 0),
      health: randomFromRange(ranges.health, 0)
    };
  }
  if (vehicleType === "fuel") {
    return {
      id: `FUEL-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      vehicleType,
      timestamp,
      fuelLevel: randomFromRange(ranges.fuelLevel, 1),
      engineTemp: randomFromRange(ranges.engineTemp, 1),
      speed: randomFromRange(ranges.speed, 0),
      rpm: randomFromRange(ranges.rpm, 0),
      fuelConsumption: randomFromRange(ranges.fuelConsumption, 1),
      health: randomFromRange(ranges.health, 0)
    };
  }
  return {
    id: `HYB-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    vehicleType: "hybrid",
    timestamp,
    battery: randomFromRange(ranges.battery, 1),
    fuelLevel: randomFromRange(ranges.fuelLevel, 1),
    motorPower: randomFromRange(ranges.motorPower, 1),
    efficiency: randomFromRange(ranges.efficiency, 1),
    speed: randomFromRange(ranges.speed, 0),
    health: randomFromRange(ranges.health, 0)
  };
}

async function atomicWriteDb(payload) {
  const content = `${JSON.stringify(payload, null, 2)}\n`;
  await writeFile(DB_TMP_FILE, content, "utf-8");
  await fs.promises.rename(DB_TMP_FILE, DB_FILE);
}

async function persistDb() {
  if (writeInFlight) {
    writeQueued = true;
    return;
  }

  writeInFlight = true;
  try {
    try {
      await atomicWriteDb(db);
    } catch (error) {
      if (error?.code === "EBADF" || error?.code === "EPERM") {
        await new Promise((resolve) => setTimeout(resolve, 50));
        await atomicWriteDb(db);
      } else {
        throw error;
      }
    }
  } finally {
    writeInFlight = false;
    if (writeQueued) {
      writeQueued = false;
      void persistDb();
    }
  }
}

async function ensureDataFiles() {
  await mkdir(DATA_DIR, { recursive: true });
  if (!fs.existsSync(CSE_FILE)) {
    await writeFile(CSE_FILE, `${JSON.stringify(DEFAULT_CSE_CONFIG, null, 2)}\n`, "utf-8");
  }
  if (!fs.existsSync(DB_FILE)) {
    await writeFile(DB_FILE, `${JSON.stringify(defaultDb, null, 2)}\n`, "utf-8");
  }
}

async function loadDb() {
  try {
    const raw = await readFile(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    db = { telemetry: Array.isArray(parsed.telemetry) ? parsed.telemetry : [] };
  } catch {
    db = defaultDb;
    await persistDb();
  }
}

async function loadCseConfig() {
  try {
    const raw = await readFile(CSE_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    cseConfig = parsed?.vehicles ? parsed : DEFAULT_CSE_CONFIG;
  } catch {
    cseConfig = DEFAULT_CSE_CONFIG;
  }
}

function startGenerator() {
  if (generatorTimer) clearInterval(generatorTimer);

  const intervalMs = Number(cseConfig.updateIntervalMs || 2000);
  generatorTimer = setInterval(() => {
    try {
      const vehicles = cseConfig.vehicles || {};
      const generated = [];
      for (const [vehicleType, ranges] of Object.entries(vehicles)) {
        generated.push(generateTelemetryForVehicle(vehicleType, ranges));
      }
      db.telemetry = clampHistory([...db.telemetry, ...generated]);
      void persistDb();
    } catch (error) {
      console.error("Telemetry generation error:", error.message);
    }
  }, intervalMs);
}

function parseLimit(value, fallback = 20) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) return fallback;
  return Math.min(parsed, 500);
}

function getByVehicle(vehicleType) {
  if (!vehicleType) return db.telemetry;
  return db.telemetry.filter((item) => item.vehicleType === vehicleType);
}

function getLatest(vehicleType) {
  const records = getByVehicle(vehicleType);
  if (records.length === 0) return null;
  return records[records.length - 1];
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1000000) reject(new Error("Payload too large"));
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (!req.url || !req.method) return sendJson(res, 400, { error: "Invalid request" });

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const { pathname, searchParams } = url;

  if (pathname === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, {
      status: "ok",
      records: db.telemetry.length,
      updateIntervalMs: Number(cseConfig.updateIntervalMs || 2000)
    });
  }

  if (pathname === "/api/telemetry/latest" && req.method === "GET") {
    return sendJson(res, 200, { data: getLatest(searchParams.get("vehicleType")) });
  }

  if (pathname === "/api/telemetry/history" && req.method === "GET") {
    const vehicleType = searchParams.get("vehicleType");
    const limit = parseLimit(searchParams.get("limit"), 20);
    const records = getByVehicle(vehicleType).slice(-limit).reverse();
    return sendJson(res, 200, { data: records });
  }

  if (pathname === "/api/telemetry" && req.method === "POST") {
    try {
      const body = await parseBody(req);
      const vehicleType = body.vehicleType;
      if (!vehicleType || typeof body.metrics !== "object") {
        return sendJson(res, 400, { error: "Expected { vehicleType, metrics }" });
      }
      const record = {
        id: `MANUAL-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        vehicleType,
        timestamp: new Date().toISOString(),
        ...body.metrics
      };
      db.telemetry = clampHistory([...db.telemetry, record]);
      await persistDb();
      return sendJson(res, 201, { data: record });
    } catch (error) {
      return sendJson(res, 400, { error: error.message });
    }
  }

  if (pathname === "/api/telemetry/config" && req.method === "GET") {
    return sendJson(res, 200, { data: cseConfig });
  }

  return sendJson(res, 404, { error: "Not found" });
});

async function boot() {
  await ensureDataFiles();
  await loadDb();
  await loadCseConfig();
  startGenerator();

  fs.watchFile(CSE_FILE, { interval: 1000 }, async () => {
    await loadCseConfig();
    startGenerator();
  });

  server.listen(PORT, () => {
    console.log(`Telemetry API listening at http://localhost:${PORT}`);
  });
}

boot();
