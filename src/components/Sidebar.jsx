import { NavLink } from "react-router-dom";
import { LayoutDashboard, CarFront, History, BrainCircuit, Settings, LogOut } from "lucide-react";
import clsx from "clsx";

const Sidebar = () => {
  const menuItems = [
    { name: "Dashboard", path: "/ev-dashboard", icon: LayoutDashboard },
    { name: "Vehicle Type", path: "/select-vehicle", icon: CarFront },
    { name: "Telemetry History", path: "/history", icon: History },
    { name: "AI Insights", path: "/ai-insights", icon: BrainCircuit },
    { name: "Settings", path: "/settings", icon: Settings },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col h-full transition-all duration-300">
      <div className="h-16 flex items-center px-6 border-b border-slate-200 shrink-0">
        <span className="text-xl font-bold bg-gradient-to-r from-neonBlue to-neonPurple bg-clip-text text-transparent">Smart Telemetry</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 flex flex-col gap-2 px-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => clsx(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
              isActive 
                ? "bg-neonBlue/10 text-neonBlue border border-neonBlue/30 shadow-[0_0_15px_rgba(0,187,255,0.2)]" 
                : "text-slate-600 hover:text-slate-800 hover:bg-white"
            )}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.name}</span>
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-slate-200 shrink-0">
        <button className="flex w-full items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-colors">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
