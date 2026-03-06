import { useMemo, useState } from "react";
import { AlertTriangle, BatteryCharging, BrainCircuit, Thermometer, Zap } from "lucide-react";
import Card from "../components/Card";
import CircularProgress from "../components/CircularProgress";
import LineChartComponent from "../components/LineChartComponent";
import MetricCard from "../components/MetricCard";
import useTelemetryStream from "../hooks/useTelemetryStream";
import { computeEvDerived, evaluateEvFaults, statusFromScore } from "../lib/faults";

const tabList = ["Adaptive BMS", "AI Engine", "Battery Stress Index", "Energy Loss Analyzer"];

const alertClass = {
  critical: "border-rose-300 bg-rose-50 text-rose-700",
  warning: "border-amber-300 bg-amber-50 text-amber-700"
};

const EVDashboard = () => {
  const { latest, chartData, loading, error } = useTelemetryStream("ev", 16);
  const [activeTab, setActiveTab] = useState(tabList[0]);

  const derived = useMemo(() => computeEvDerived(latest, chartData), [latest, chartData]);
  const alerts = useMemo(() => evaluateEvFaults(latest, chartData), [latest, chartData]);

  const healthScore = latest?.health ?? 0;
  const batteryTempData = chartData.map((row) => ({ time: row.time, batteryTemp: row.temperature ?? 0 }));
  const voltageData = chartData.map((row) => ({ time: row.time, voltage: row.voltage ?? 0 }));
  const powerData = chartData.map((row) => ({ time: row.time, power: row.power ?? 0 }));

  const energyData = chartData.map((row) => {
    const input = row.power ?? 0;
    const output = Number((input * (derived.efficiency / 100)).toFixed(1));
    return {
      time: row.time,
      input,
      output,
      heatLoss: Number((input - output).toFixed(1))
    };
  });

  const stressTone = derived.stressScore < 40 ? "#34d399" : derived.stressScore < 70 ? "#f59e0b" : "#f43f5e";

  return (
    <div className="space-y-6 pb-4 float-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Electric Vehicle Monitoring Dashboard</h1>
          <p className="text-sm text-slate-600">Real-time battery telemetry and fault detection</p>
        </div>
        <span className="neon-pill border-cyan-300 bg-cyan-50 text-cyan-700">{loading ? "Connecting" : "Live Data"}</span>
      </div>

      {error ? <Card className="border-rose-300 text-rose-700">{error}</Card> : null}

      {alerts.length ? (
        <Card title="Fault Detection Alerts">
          <div className="space-y-2">
            {alerts.map((alert) => (
              <div key={alert.id} className={`rounded-xl border px-3 py-2 text-sm ${alertClass[alert.severity]}`}>
                <p className="flex items-center gap-2 font-semibold">
                  <AlertTriangle size={15} />
                  {alert.message}
                </p>
                <p className="mt-1 text-xs opacity-80">{alert.detail}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        <MetricCard title="Battery Percentage" value={latest?.battery ?? "--"} unit="%" icon={BatteryCharging} tone="green" />
        <MetricCard title="Battery Voltage" value={latest?.voltage ?? "--"} unit="V" icon={Zap} tone="cyan" />
        <MetricCard title="Current" value={latest?.current ?? "--"} unit="A" icon={Zap} tone="cyan" />
        <MetricCard title="Battery Temperature" value={latest?.temperature ?? "--"} unit="deg C" icon={Thermometer} tone={latest?.temperature > 45 ? "red" : "yellow"} alert={latest?.temperature > 45} />
        <MetricCard title="Motor Temperature" value={derived.motorTemp.toFixed(1)} unit="deg C" icon={Thermometer} tone={derived.motorTemp > 70 ? "yellow" : "green"} />
        <MetricCard title="Health Score" value={latest?.health ?? "--"} unit="/100" icon={BrainCircuit} tone={healthScore < 60 ? "red" : "green"} alert={healthScore < 60} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-4">
          <LineChartComponent
            title="Battery Temperature Graph"
            data={batteryTempData}
            lines={[{ dataKey: "batteryTemp", color: "#34d399" }]}
          />
          <LineChartComponent
            title="Voltage Trend Graph"
            data={voltageData}
            lines={[{ dataKey: "voltage", color: "#22d3ee" }]}
          />
          <LineChartComponent
            title="Power Consumption Graph"
            data={powerData}
            lines={[{ dataKey: "power", color: "#38bdf8" }]}
          />
        </div>

        <Card title="Vehicle Health Status">
          <div className="flex flex-col items-center gap-4 py-3">
            <CircularProgress value={healthScore} color={healthScore < 60 ? "#f43f5e" : "#22d3ee"} label="Score" />
            <p className="text-sm text-slate-600">{healthScore < 60 ? "Service required" : "Battery condition stable"}</p>
          </div>
        </Card>
      </div>

      <Card title="Electric Vehicle Advanced Tabs">
        <div className="mb-4 flex flex-wrap gap-2">
          {tabList.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                activeTab === tab
                  ? "border-cyan-300 bg-cyan-50 text-cyan-700"
                  : "border-slate-300 bg-white text-slate-600 hover:border-cyan-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Adaptive BMS" ? (
          <div className="space-y-3 text-sm text-slate-700">
            <div className="grid gap-3 md:grid-cols-3">
              <Card className="bg-slate-50" title="Battery temperature">
                <p className="text-2xl font-bold text-cyan-700">{latest?.temperature?.toFixed?.(1) ?? "--"} deg C</p>
              </Card>
              <Card className="bg-slate-50" title="Charging rate">
                <p className="text-2xl font-bold text-cyan-700">{derived.chargingRate.toFixed(0)}%</p>
              </Card>
              <Card className="bg-slate-50" title="Current flow">
                <p className="text-2xl font-bold text-cyan-700">{latest?.current?.toFixed?.(1) ?? "--"} A</p>
              </Card>
            </div>
            {latest?.temperature > 47 ? (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-700">
                Adaptive BMS activated - limiting power to protect battery
              </div>
            ) : null}
          </div>
        ) : null}

        {activeTab === "AI Engine" ? (
          <div className="space-y-3 text-sm text-slate-700">
            <p>Battery health prediction: <span className="font-semibold text-cyan-700">{Math.max(30, healthScore - 8)} / 100 in next 90 days</span></p>
            <p>Remaining battery life: <span className="font-semibold text-cyan-700">{Math.max(1, Math.round(healthScore / 12))} years estimated</span></p>
            <p>Maintenance recommendation: <span className="font-semibold text-amber-700">{healthScore < 65 ? "Maintenance recommended within 2 months" : "Routine inspection in next quarter"}</span></p>
            <div className="rounded-xl border border-cyan-300 bg-cyan-50 p-3 text-cyan-700">
              Battery degradation trend detected. Maintenance recommended within 2 months.
            </div>
          </div>
        ) : null}

        {activeTab === "Battery Stress Index" ? (
          <div className="grid gap-5 md:grid-cols-[200px_1fr]">
            <div className="flex flex-col items-center gap-2">
              <CircularProgress value={derived.stressScore} color={stressTone} label="/100" />
              <p className="text-lg font-semibold text-slate-900">{derived.stressScore} / 100</p>
              <p className="text-sm text-slate-600">Status: {statusFromScore(derived.stressScore)}</p>
            </div>
            <div className="space-y-2 text-sm text-slate-700">
              <p>Current spikes: <span className="font-semibold text-cyan-700">{derived.stressFactors.spikes}%</span></p>
              <p>Temperature impact: <span className="font-semibold text-cyan-700">{derived.stressFactors.temperature}%</span></p>
              <p>Charge / discharge rate: <span className="font-semibold text-cyan-700">{derived.stressFactors.rate}%</span></p>
            </div>
          </div>
        ) : null}

        {activeTab === "Energy Loss Analyzer" ? (
          <div className="space-y-4">
            <LineChartComponent
              title="Energy Input vs Output"
              data={energyData}
              lines={[
                { dataKey: "input", color: "#22d3ee" },
                { dataKey: "output", color: "#34d399" }
              ]}
            />
            <LineChartComponent
              title="Heat Loss Graph"
              data={energyData}
              lines={[{ dataKey: "heatLoss", color: "#f59e0b" }]}
            />
            <div className="rounded-xl border border-cyan-200 bg-slate-50 p-3 text-sm text-slate-700">
              <p>Battery efficiency: <span className="font-semibold text-cyan-700">{derived.efficiency}%</span></p>
              <p className="mt-1 text-amber-700">Energy loss increasing due to temperature rise.</p>
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  );
};

export default EVDashboard;
