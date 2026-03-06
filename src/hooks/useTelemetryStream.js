import { useEffect, useMemo, useState } from "react";
import { getLatestTelemetry, getTelemetryHistory } from "../lib/telemetryApi";

function toChartTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

export default function useTelemetryStream(vehicleType, historyLimit = 12) {
  const [latest, setLatest] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const poll = async () => {
      try {
        const [latestRecord, historyRecords] = await Promise.all([
          getLatestTelemetry(vehicleType),
          getTelemetryHistory({ vehicleType, limit: historyLimit })
        ]);

        if (!active) return;
        setLatest(latestRecord);
        setHistory(Array.isArray(historyRecords) ? historyRecords : []);
        setError("");
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to fetch telemetry");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    poll();
    const timer = setInterval(poll, 2000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [vehicleType, historyLimit]);

  const chartData = useMemo(() => {
    return [...history].reverse().map((item) => ({
      ...item,
      time: toChartTime(item.timestamp)
    }));
  }, [history]);

  return { latest, history, chartData, loading, error };
}
