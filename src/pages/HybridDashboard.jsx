import { useState } from "react";
import { Battery, Fuel, Activity, Settings2, Zap, AlertTriangle } from "lucide-react";
import clsx from "clsx";
import MetricCard from "../components/MetricCard";
import LineChartComponent from "../components/LineChartComponent";
import Card from "../components/Card";
import useTelemetryStream from "../hooks/useTelemetryStream";

const HybridDashboard = () => {
  const [activeMode, setActiveMode] = useState("Hybrid");
  const { latest, chartData, error } = useTelemetryStream("hybrid", 12);
  const healthScore = latest?.health ?? 0;
  const isLowHealth = healthScore < 60;

  const modes = [
    { name: "Electric", description: "Zero emissions" },
    { name: "Hybrid", description: "Optimal efficiency" },
    { name: "Fuel", description: "Maximum range" }
  ];

  const effData = chartData.map((row) => ({ time: row.time, eff: row.efficiency ?? 0 }));

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-bold">Hybrid Vehicle Synergy</h1>

        <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200">
          {modes.map((mode) => (
            <button
              key={mode.name}
              onClick={() => setActiveMode(mode.name)}
              className={clsx(
                "px-6 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                activeMode === mode.name
                  ? "bg-slate-100 text-slate-900 shadow-md border border-slate-300"
                  : "text-slate-600 hover:text-slate-800"
              )}
            >
              {mode.name}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <Card className="border border-red-300 bg-red-50 text-red-700">
          API error: {error}
        </Card>
      )}

      {isLowHealth && (
        <Card className="border border-red-300 bg-red-50 text-red-700">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5" size={18} />
            <div>
              <p className="font-semibold">Service Required</p>
              <p className="text-sm">Health score is low. Warranty Not Available until hybrid system service is completed.</p>
            </div>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard title="Battery Level" value={latest?.battery ?? "--"} unit="%" icon={Battery} colorClass="text-neonGreen" />
        <MetricCard title="Fuel Level" value={latest?.fuelLevel ?? "--"} unit="%" icon={Fuel} colorClass="text-orange-500" />
        <MetricCard title="Motor Power" value={latest?.motorPower ?? "--"} unit="kW" icon={Zap} colorClass="text-neonBlue" />
        <MetricCard title="Comb. Efficiency" value={latest?.efficiency ?? "--"} unit="%" icon={Activity} colorClass={isLowHealth ? "text-red-500" : "text-neonPurple"} alert={isLowHealth} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <LineChartComponent title="Combined Efficiency Trend (%)" data={effData} dataKey="eff" color="#f0f" />
        </div>

        <div className="flex flex-col gap-6">
          <Card title="Active Power Flow" className="h-full">
            <div className="flex flex-col items-center justify-center p-6 gap-8 h-full">
              <div className={clsx("p-4 rounded-full border-2 transition-colors", activeMode !== "Fuel" ? "border-neonGreen shadow-[0_0_20px_rgba(0,255,0,0.2)]" : "border-slate-200 opacity-50")}>
                <Battery size={32} className={activeMode !== "Fuel" ? "text-neonGreen" : "text-slate-8000"} />
              </div>

              <div className="flex items-center gap-2">
                <div className={clsx("h-16 w-1 rounded-full text-neonGreen", activeMode !== "Fuel" ? "bg-neonGreen animate-pulse" : "bg-slate-100")} />
                <Settings2 className="text-slate-600 mx-2" size={32} />
                <div className={clsx("h-16 w-1 rounded-full", activeMode !== "Electric" ? "bg-orange-500 animate-pulse" : "bg-slate-100")} />
              </div>

              <div className={clsx("p-4 rounded-full border-2 transition-colors", activeMode !== "Electric" ? "border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.2)]" : "border-slate-200 opacity-50")}>
                <Fuel size={32} className={activeMode !== "Electric" ? "text-orange-500" : "text-slate-8000"} />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default HybridDashboard;