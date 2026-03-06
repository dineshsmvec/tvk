import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { CarFront, Gauge, BatteryCharging, Fuel, LogOut } from "lucide-react";
import clsx from "clsx";
import { clearSession } from "../lib/session";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { name: "Vehicle Select", path: "/select-vehicle", icon: CarFront },
    { name: "EV Dashboard", path: "/ev-dashboard", icon: BatteryCharging },
    { name: "Fuel Dashboard", path: "/fuel-dashboard", icon: Fuel }
  ];

  const dashboardLabel = location.pathname.includes("fuel") ? "Fuel vehicle" : "Electric vehicle";

  return (
    <aside className="hidden h-full w-72 flex-col border-r border-slate-200 bg-white/90 p-4 md:flex">
      <div className="mb-6 rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4">
        <p className="text-xs uppercase tracking-[0.15em] text-cyan-700/80">Smart Vehicle Alert</p>
        <h1 className="mt-2 text-xl font-bold text-slate-900">Fault Detection Console</h1>
        <p className="mt-2 text-sm text-slate-600">Active profile: {dashboardLabel}</p>
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {links.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                "flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-all",
                isActive
                  ? "border-cyan-300 bg-cyan-100 text-cyan-800 glow-cyan"
                  : "border-transparent text-slate-600 hover:border-cyan-200 hover:bg-cyan-50"
              )
            }
          >
            <item.icon size={18} />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="mb-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
        <div className="mb-1 flex items-center gap-2 font-semibold uppercase tracking-[0.12em]">
          <Gauge size={14} />
          Live Polling
        </div>
        Telemetry updates every 2 seconds.
      </div>

      <button
        onClick={() => {
          clearSession();
          navigate("/login", { replace: true });
        }}
        className="flex items-center justify-center gap-2 rounded-xl border border-rose-300 bg-rose-50 px-4 py-2 text-sm text-rose-700 transition hover:bg-rose-100"
      >
        <LogOut size={16} />
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
