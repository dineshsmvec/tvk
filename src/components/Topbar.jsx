import { BellRing, ShieldCheck } from "lucide-react";

const Topbar = () => {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/85 px-4 backdrop-blur-md md:px-6">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-sky-700/70">Smart Monitoring</p>
        <h2 className="text-sm font-semibold text-slate-800 md:text-base">Vehicle Telemetry and Fault Detection Dashboard</h2>
      </div>

      <div className="flex items-center gap-3">
        <span className="neon-pill border-emerald-300/50 bg-emerald-50 text-emerald-700">
          <ShieldCheck size={14} />
          Monitoring Active
        </span>
        <button className="relative rounded-full border border-slate-300 bg-slate-50 p-2 text-slate-600 transition hover:bg-slate-100">
          <BellRing size={18} />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
