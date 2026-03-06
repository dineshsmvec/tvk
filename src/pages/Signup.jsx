import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Activity } from "lucide-react";

const Signup = () => {
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate("/select-vehicle");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neonPurple/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="w-full max-w-md glass rounded-2xl p-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-6 text-center">
          <div className="p-3 bg-white rounded-xl mb-4 border border-slate-200 shadow-[0_0_15px_rgba(255,0,255,0.2)]">
            <Activity className="text-neonPurple" size={32} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">Register Operator</h1>
          <p className="text-slate-600 text-sm">Secure telemetric uplink initialization</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Full Name</label>
            <input required type="text" className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-neonPurple focus:ring-1 focus:ring-neonPurple transition-all" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Email</label>
            <input required type="email" className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-neonPurple focus:ring-1 focus:ring-neonPurple transition-all" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Password</label>
              <input required type="password" className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-neonPurple focus:ring-1 focus:ring-neonPurple transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Confirm</label>
              <input required type="password" className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-neonPurple focus:ring-1 focus:ring-neonPurple transition-all" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">Vehicle Registration No.</label>
            <input required type="text" className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2.5 text-slate-900 focus:outline-none focus:border-neonPurple focus:ring-1 focus:ring-neonPurple transition-all font-mono uppercase" placeholder="EV-2026-X" />
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-neonPurple to-purple-600 hover:from-purple-500 hover:to-purple-700 text-slate-900 font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(255,0,255,0.3)] hover:shadow-[0_0_30px_rgba(255,0,255,0.5)] mt-4"
          >
            CREATE ACCOUNT
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          Existing operator? <Link to="/login" className="text-neonPurple hover:text-purple-400 font-medium transition-colors">Return to login</Link>
        </div>
      </div>
    </div>
  );
};
export default Signup;
