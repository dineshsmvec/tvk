import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VehicleSelection from "./pages/VehicleSelection";
import EVDashboard from "./pages/EVDashboard";
import FuelDashboard from "./pages/FuelDashboard";
import HybridDashboard from "./pages/HybridDashboard";
import History from "./pages/History";
import AIInsights from "./pages/AIInsights";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/login" replace />} />
          <Route path="select-vehicle" element={<VehicleSelection />} />
          <Route path="ev-dashboard" element={<EVDashboard />} />
          <Route path="fuel-dashboard" element={<FuelDashboard />} />
          <Route path="hybrid-dashboard" element={<HybridDashboard />} />
          <Route path="history" element={<History />} />
          <Route path="ai-insights" element={<AIInsights />} />
          <Route path="*" element={<Navigate to="/select-vehicle" replace />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
