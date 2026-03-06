import { Battery, Zap, Activity, ShieldAlert } from "lucide-react";
import MetricCard from "../components/MetricCard";
import CircularProgress from "../components/CircularProgress";
import LineChartComponent from "../components/LineChartComponent";
import Card from "../components/Card";
import useTelemetryStream from "../hooks/useTelemetryStream";

const EVDashboard = () => {
  const { latest, chartData, loading, error } = useTelemetryStream("ev", 12);

  const healthScore = latest?.health ?? 0;
  const systemState = healthScore < 40 ? "Critical" : healthScore < 60 ? "Warning" : "System Normal";

  const tempChartData = chartData.map((row) => ({ time: row.time, temp: row.temperature ?? 0 }));
  const powerChartData = chartData.map((row) => ({ time: row.time, power: row.power ?? 0 }));

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Electric Vehicle Telemetry</h1>
        <div className="px-4 py-1.5 rounded-full bg-neonGreen/10 border border-neonGreen/30 text-neonGreen text-sm font-medium">
          {loading ? "Connecting..." : systemState}
        </div>
      </div>

      {error && (
        <Card className="border border-red-300 bg-red-50 text-red-700">
          API error: {error}
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard title="Battery Level" value={latest?.battery ?? "--"} unit="%" icon={Battery} colorClass="text-neonGreen" shadowColor="rgba(0,255,0,0.2)" />
        <MetricCard title="Total Voltage" value={latest?.voltage ?? "--"} unit="V" icon={Zap} />
        <MetricCard title="Current Draw" value={latest?.current ?? "--"} unit="A" icon={Activity} colorClass="text-neonPurple" shadowColor="rgba(255,0,255,0.2)" />
        <MetricCard title="Power Consumption" value={latest?.power ?? "--"} unit="kW" icon={Zap} colorClass="text-orange-400" shadowColor="rgba(251,146,60,0.2)" />
        <MetricCard
          title="Health Score"
          value={latest?.health ?? "--"}
          unit="/100"
          icon={ShieldAlert}
          colorClass={healthScore < 40 ? "text-red-500" : healthScore < 60 ? "text-yellow-500" : "text-neonBlue"}
          alert={healthScore < 60 && !loading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-6">
          <LineChartComponent title="Battery Temperature (deg C)" data={tempChartData} dataKey="temp" color="#f0f" />
          <LineChartComponent title="Power Consumption (kW)" data={powerChartData} dataKey="power" color="#0bf" />
        </div>

        <div className="flex flex-col gap-6">
          <Card title="Overall Health" className="items-center justify-center py-6">
            <CircularProgress
              value={healthScore}
              size={180}
              color={healthScore < 40 ? "#ef4444" : healthScore < 60 ? "#eab308" : "#0bf"}
            />
            <div className="mt-6 text-center">
              <h3 className="text-xl font-bold text-slate-800">
                {healthScore < 40 ? "Service Required" : healthScore < 60 ? "Warning" : "Optimal"}
              </h3>
              <p className="text-slate-600 text-sm mt-1">
                {healthScore < 40 ? "Critical battery degradation detected." : healthScore < 60 ? "Moderate wear detected." : "Battery cells are performing well."}
              </p>
            </div>
          </Card>

          <Card title="Adaptive BMS Actions">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-neonGreen animate-pulse"></div>
                  <span className="text-sm font-medium">Cell Balancing</span>
                </div>
                <span className="text-xs text-slate-600">Active</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                  <span className="text-sm font-medium">Power Limiting</span>
                </div>
                <span className="text-xs text-slate-600">Standby</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-lg bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-slate-600"></div>
                  <span className="text-sm font-medium">Active Cooling</span>
                </div>
                <span className="text-xs text-slate-600">Standby</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EVDashboard;
