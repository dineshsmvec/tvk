import { useMemo, useState } from "react";
import { AlertTriangle, Droplets, Fuel, Gauge, Thermometer, Wrench } from "lucide-react";
import Card from "../components/Card";
import LineChartComponent from "../components/LineChartComponent";
import MetricCard from "../components/MetricCard";
import useTelemetryStream from "../hooks/useTelemetryStream";
import { computeFuelDerived, evaluateFuelFaults } from "../lib/faults";

const tabList = ["Adaptive BMS", "Oil Maintenance", "Brake Maintenance"];

const alertClass = {
  critical: "border-rose-300 bg-rose-50 text-rose-700",
  warning: "border-amber-300 bg-amber-50 text-amber-700"
};

const FuelDashboard = () => {
  const { latest, chartData, loading, error } = useTelemetryStream("fuel", 16);
  const [activeTab, setActiveTab] = useState(tabList[0]);

  const derived = useMemo(() => computeFuelDerived(latest), [latest]);
  const alerts = useMemo(
    () => evaluateFuelFaults(latest, chartData, derived.oilQuality, derived.brakeFluid),
    [latest, chartData, derived]
  );

  const tempData = chartData.map((row) => ({ time: row.time, engineTemp: row.engineTemp ?? 0 }));
  const consumptionData = chartData.map((row) => ({ time: row.time, fuelConsumption: row.fuelConsumption ?? 0 }));
  const rpmData = chartData.map((row) => ({ time: row.time, rpm: row.rpm ?? 0 }));

  return (
    <div className="space-y-6 pb-4 float-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fuel Vehicle Monitoring Dashboard</h1>
          <p className="text-sm text-slate-600">Engine telemetry, thermal control, and maintenance faults</p>
        </div>
        <span className="neon-pill border-emerald-300 bg-emerald-50 text-emerald-700">{loading ? "Connecting" : "Live Data"}</span>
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
        <MetricCard title="Fuel Level" value={latest?.fuelLevel ?? "--"} unit="%" icon={Fuel} tone={latest?.fuelLevel < 20 ? "red" : "green"} alert={latest?.fuelLevel < 20} />
        <MetricCard title="Engine Temperature" value={latest?.engineTemp ?? "--"} unit="deg C" icon={Thermometer} tone={latest?.engineTemp > 102 ? "red" : "yellow"} alert={latest?.engineTemp > 102} />
        <MetricCard title="Vehicle Speed" value={latest?.speed ?? "--"} unit="km/h" icon={Gauge} tone="cyan" />
        <MetricCard title="Fuel Consumption" value={latest?.fuelConsumption ?? "--"} unit="L/100km" icon={Fuel} tone="yellow" />
        <MetricCard title="Engine RPM (Flywheel RPM)" value={latest?.rpm ?? "--"} icon={Gauge} tone="cyan" />
        <MetricCard title="Health Score" value={latest?.health ?? "--"} unit="/100" icon={Wrench} tone={latest?.health < 60 ? "red" : "green"} alert={latest?.health < 60} />
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-4">
          <LineChartComponent title="Engine Temperature Graph" data={tempData} lines={[{ dataKey: "engineTemp", color: "#f59e0b" }]} />
          <LineChartComponent title="Fuel Consumption Graph" data={consumptionData} lines={[{ dataKey: "fuelConsumption", color: "#34d399" }]} />
          <LineChartComponent title="Engine RPM Trend" data={rpmData} lines={[{ dataKey: "rpm", color: "#22d3ee" }]} />
        </div>

        <Card title="Maintenance Status">
          <div className="space-y-3 text-sm text-slate-700">
            <p>Oil Quality: <span className="font-semibold text-cyan-700">{derived.oilQuality}%</span></p>
            <p>Brake Fluid Level: <span className="font-semibold text-cyan-700">{derived.brakeFluid}%</span></p>
            <p>Brake System Health: <span className="font-semibold text-cyan-700">{derived.brakeHealth}%</span></p>
          </div>
        </Card>
      </div>

      <Card title="Fuel Vehicle Advanced Tabs">
        <div className="mb-4 flex flex-wrap gap-2">
          {tabList.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg border px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                activeTab === tab
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                  : "border-slate-300 bg-white text-slate-600 hover:border-emerald-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Adaptive BMS" ? (
          <div className="space-y-3 text-sm text-slate-700">
            <p>Engine temperature: <span className="font-semibold text-cyan-700">{latest?.engineTemp ?? "--"} deg C</span></p>
            <p>Engine load balancing: <span className="font-semibold text-cyan-700">Automatic</span></p>
            {latest?.engineTemp > 102 ? (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-700">
                Adaptive system reducing engine load to prevent overheating.
              </div>
            ) : null}
          </div>
        ) : null}

        {activeTab === "Oil Maintenance" ? (
          <div className="space-y-3 text-sm text-slate-700">
            <p className="flex items-center gap-2"><Droplets size={15} /> Oil Density: <span className="font-semibold text-cyan-700">{derived.oilDensity} g/cm3</span></p>
            <p>Oil Quality Percentage: <span className="font-semibold text-cyan-700">{derived.oilQuality}%</span></p>
            {derived.oilQuality < 35 ? (
              <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-amber-700">
                Engine oil maintenance required.
              </div>
            ) : null}
          </div>
        ) : null}

        {activeTab === "Brake Maintenance" ? (
          <div className="space-y-3 text-sm text-slate-700">
            <p>Brake Fluid Level: <span className="font-semibold text-cyan-700">{derived.brakeFluid}%</span></p>
            <p>Brake System Health: <span className="font-semibold text-cyan-700">{derived.brakeHealth}%</span></p>
            {derived.brakeFluid < 30 ? (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-rose-700">
                Brake fluid replacement required.
              </div>
            ) : null}
          </div>
        ) : null}
      </Card>
    </div>
  );
};

export default FuelDashboard;
