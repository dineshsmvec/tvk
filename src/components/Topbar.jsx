import { Bell, User, Search, Menu } from "lucide-react";

const Topbar = () => {
  return (
    <header className="h-16 shrink-0 flex items-center justify-between px-6 bg-white/80 backdrop-blur-md border-b border-slate-200 z-10 w-full">
      <div className="flex items-center gap-4 flex-1">
        <button className="md:hidden text-slate-600 hover:text-slate-800 transition-colors">
          <Menu size={24} />
        </button>
        {/* Search Bar */}
        <div className="relative hidden md:block w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
          <input 
            type="text" 
            placeholder="Search telemetry..." 
            className="w-full bg-white border border-slate-200 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-neonBlue focus:ring-1 focus:ring-neonBlue transition-all text-slate-800"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-600 hover:text-slate-800 transition-colors rounded-full hover:bg-white">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </button>
        <button className="h-9 w-9 bg-white rounded-full flex items-center justify-center border border-slate-200 hover:border-slate-500 transition-colors">
          <User size={18} className="text-slate-700" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
