import { useEffect, useState } from "react";
import { Filter, Download } from "lucide-react";
import Card from "../components/Card";
import { getTelemetryHistory } from "../lib/telemetryApi";

const History = () => {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const poll = async () => {
      try {
        const data = await getTelemetryHistory({ limit: 50 });
        if (!active) return;
        setRows(data || []);
        setError("");
      } catch (err) {
        if (!active) return;
        setError(err.message || "Failed to load history");
      }
    };

    poll();
    const timer = setInterval(poll, 2000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500 h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold">Telemetry History</h1>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
            <Filter size={16} className="text-slate-600" />
            <span className="text-sm text-slate-700">Auto-refresh 2s</span>
          </div>
          <button className="flex items-center gap-2 bg-neonBlue/10 hover:bg-neonBlue/20 text-neonBlue border border-neonBlue/30 px-4 py-2 rounded-lg transition-colors text-sm font-medium">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {error && (
        <Card className="border border-red-300 bg-red-50 text-red-700">
          API error: {error}
        </Card>
      )}

      <Card className="flex-1 overflow-hidden flex flex-col" noPadding>
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-600 uppercase bg-white border-b border-slate-200 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-4">Log ID</th>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4">Vehicle</th>
                <th className="px-6 py-4">Speed (km/h)</th>
                <th className="px-6 py-4">Battery (%)</th>
                <th className="px-6 py-4">Temp (deg C)</th>
                <th className="px-6 py-4">Voltage (V)</th>
                <th className="px-6 py-4">Current (A)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const batteryValue = row.battery ?? "-";
                const batteryLow = typeof batteryValue === "number" && batteryValue < 30;
                return (
                  <tr key={row.id} className="border-b border-slate-200 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-neonBlue">{row.id}</td>
                    <td className="px-6 py-4 text-slate-700">{new Date(row.timestamp).toLocaleString()}</td>
                    <td className="px-6 py-4 uppercase">{row.vehicleType}</td>
                    <td className="px-6 py-4">{row.speed ?? "-"}</td>
                    <td className="px-6 py-4">
                      <span className={batteryLow ? "px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-500" : "px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-500"}>
                        {batteryValue === "-" ? "-" : `${batteryValue}%`}
                      </span>
                    </td>
                    <td className="px-6 py-4">{row.temperature ?? row.engineTemp ?? "-"}</td>
                    <td className="px-6 py-4">{row.voltage ?? "-"}</td>
                    <td className="px-6 py-4">{row.current ?? "-"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default History;
