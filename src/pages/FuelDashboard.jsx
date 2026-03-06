import { Fuel, Activity, Thermometer, Gauge, AlertTriangle } from "lucide-react";
import MetricCard from "../components/MetricCard";
import LineChartComponent from "../components/LineChartComponent";
import Card from "../components/Card";
import useTelemetryStream from "../hooks/useTelemetryStream";

const FuelDashboard = () => {
  const { latest, chartData, error } = useTelemetryStream("fuel", 12);

  const engineTemp = latest?.engineTemp ?? 0;
  const fuelLevel = latest?.fuelLevel ?? 0;

  const rpmData = chartData.map((row) => ({ time: row.time, rpm: row.rpm ?? 0 }));
  const fuelConsData = chartData.map((row) => ({ time: row.time, cons: row.fuelConsumption ?? 0 }));

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Fuel Vehicle Telemetry</h1>
        {fuelLevel < 20 && (
          <div className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-sm font-medium flex items-center gap-2">
            <AlertTriangle size={16} /> Low Fuel Warning
          </div>
        )}
      </div>

      {error && (
        <Card className="border border-red-300 bg-red-50 text-red-700">
          API error: {error}
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <MetricCard title="Fuel Level" value={latest?.fuelLevel ?? "--"} unit="%" icon={Fuel} colorClass={fuelLevel < 20 ? "text-red-500" : "text-neonBlue"} alert={fuelLevel < 20} />
        <MetricCard title="Engine Temp" value={latest?.engineTemp ?? "--"} unit="deg C" icon={Thermometer} colorClass={engineTemp > 105 ? "text-red-500" : "text-orange-500"} alert={engineTemp > 105} />
        <MetricCard title="Vehicle Speed" value={latest?.speed ?? "--"} unit="km/h" icon={Gauge} />
        <MetricCard title="Engine RPM" value={latest?.rpm ?? "--"} unit="" icon={Activity} colorClass="text-neonPurple" />
        <MetricCard title="Fuel Cons." value={latest?.fuelConsumption ?? "--"} unit="L/100km" icon={Fuel} />
        <MetricCard title="Health Score" value={latest?.health ?? "--"} unit="/100" icon={Activity} colorClass="text-neonGreen" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LineChartComponent title="Engine RPM History" data={rpmData} dataKey="rpm" color="#0bf" />
        <LineChartComponent title="Fuel Consumption Rate (L/h)" data={fuelConsData} dataKey="cons" color="#f97316" />
      </div>
    </div>
  );
};

export default FuelDashboard;
