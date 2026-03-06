import { useNavigate } from "react-router-dom";
import { BatteryCharging, Fuel } from "lucide-react";
import Card from "../components/Card";

const vehicles = [
  {
    id: "ev",
    title: "Electric Vehicle",
    description: "Battery telemetry, adaptive BMS control, and AI fault insights for EV systems.",
    icon: BatteryCharging,
    path: "/ev-dashboard",
    accent: "text-cyan-600"
  },
  {
    id: "fuel",
    title: "Fuel Vehicle",
    description: "Engine thermal monitoring, fuel efficiency checks, and maintenance fault alerts.",
    icon: Fuel,
    path: "/fuel-dashboard",
    accent: "text-emerald-600"
  }
];

const VehicleSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="float-in mx-auto max-w-5xl py-6">
      <h1 className="text-3xl font-bold text-slate-900">Vehicle Type Selection</h1>
      <p className="mt-2 text-slate-600">Select the vehicle architecture to open the monitoring dashboard.</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {vehicles.map((vehicle) => (
          <Card key={vehicle.id} className="border-cyan-300/20">
            <div className="flex h-full flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-cyan-300/30 bg-cyan-500/10 p-3">
                  <vehicle.icon className={vehicle.accent} size={28} />
                </div>
                <h2 className="text-2xl font-semibold text-slate-900">{vehicle.title}</h2>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">{vehicle.description}</p>

              <button
                onClick={() => navigate(vehicle.path)}
                className="mt-auto rounded-xl border border-cyan-300 bg-cyan-50 px-4 py-3 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-100"
              >
                Open Dashboard
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default VehicleSelection;
