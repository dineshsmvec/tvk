import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Zap } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/select-vehicle");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neonBlue/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="w-full max-w-md glass rounded-2xl p-8 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="p-3 bg-white rounded-xl mb-4 border border-slate-200 shadow-[0_0_15px_rgba(0,187,255,0.2)]">
            <Zap className="text-neonBlue" size={32} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">System Access</h1>
          <p className="text-slate-600">Adaptive AI Battery Intelligence System</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Email</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-neonBlue focus:ring-1 focus:ring-neonBlue transition-all placeholder:text-slate-600"
              placeholder="operator@system.io"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2">Password</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-slate-900 focus:outline-none focus:border-neonBlue focus:ring-1 focus:ring-neonBlue transition-all placeholder:text-slate-600"
              placeholder="••••••••"
            />
          </div>

          <button 
            type="submit" 
            className="w-full bg-gradient-to-r from-neonBlue to-blue-600 hover:from-blue-500 hover:to-blue-700 text-slate-900 font-bold py-3 px-4 rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(0,187,255,0.3)] hover:shadow-[0_0_30px_rgba(0,187,255,0.5)] flex items-center justify-center mt-2"
          >
            INITIALIZE UPLINK
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-slate-600">
          New operator? <Link to="/signup" className="text-neonBlue hover:text-blue-400 font-medium transition-colors">Register credentials</Link>
        </div>
      </div>
    </div>
  );
};
export default Login;
