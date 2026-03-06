import { useNavigate } from "react-router-dom";
import { Battery, Fuel, Activity, CarFront } from "lucide-react";
import Card from "../components/Card";
import clsx from "clsx";

const VehicleSelection = () => {
  const navigate = useNavigate();

  const vehicles = [
    {
      id: "ev",
      name: "Electric Vehicle",
      description: "Zero emissions, full battery monitoring & adaptive BMS control.",
      icon: Battery,
      color: "text-neonGreen",
      glow: "hover:shadow-[0_0_30px_rgba(0,255,0,0.3)] border-green-500/20",
      path: "/ev-dashboard"
    },
    {
      id: "fuel",
      name: "Fuel Vehicle",
      description: "Traditional combustion engine with real-time fuel & thermal tracking.",
      icon: Fuel,
      color: "text-orange-500",
      glow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] border-orange-500/20",
      path: "/fuel-dashboard"
    },
    {
      id: "hybrid",
      name: "Hybrid Vehicle",
      description: "Combined electric and fuel telemetry for optimal efficiency.",
      icon: Activity,
      color: "text-neonPurple",
      glow: "hover:shadow-[0_0_30px_rgba(255,0,255,0.3)] border-fuchsia-500/20",
      path: "/hybrid-dashboard"
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 animate-in fade-in duration-700">
      <div className="text-center max-w-2xl">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-neonBlue to-neonPurple bg-clip-text text-transparent mb-4">
          Select Vehicle Profile
        </h1>
        <p className="text-slate-600">
          Choose a vehicle architecture to instantiate the relevant diagnostic telemetry dashboard.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl px-4">
        {vehicles.map((v) => (
          <Card 
            key={v.id} 
            noPadding 
            className={clsx("group cursor-pointer transition-all duration-300 hover:-translate-y-2 border border-slate-200 bg-white/90", v.glow)}
          >
            <div className="p-8 flex flex-col items-center text-center h-full gap-6">
              <div className={clsx("p-6 rounded-full bg-slate-100 transition-transform duration-500 group-hover:scale-110", v.color)}>
                <v.icon size={48} />
              </div>
              <div>
                <h3 className={clsx("text-2xl font-bold mb-3", v.color)}>{v.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
              </div>
              <button 
                onClick={() => navigate(v.path)}
                className={clsx("mt-auto px-6 py-2.5 rounded-full font-medium transition-colors w-full bg-white hover:bg-slate-100 text-slate-900 border border-slate-200")}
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
