import { BrowserRouter as Router, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import EVDashboard from "./pages/EVDashboard";
import FuelDashboard from "./pages/FuelDashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VehicleSelection from "./pages/VehicleSelection";
import { isAuthenticated } from "./lib/session";

function AppRoutes() {
  const authed = isAuthenticated();

  return (
    <Routes>
      <Route path="/login" element={authed ? <Navigate to="/select-vehicle" replace /> : <Login />} />
      <Route path="/signup" element={authed ? <Navigate to="/select-vehicle" replace /> : <Signup />} />

      <Route path="/" element={authed ? <Layout /> : <Navigate to="/login" replace />}>
        <Route index element={<Navigate to="/select-vehicle" replace />} />
        <Route path="select-vehicle" element={<VehicleSelection />} />
        <Route path="ev-dashboard" element={<EVDashboard />} />
        <Route path="fuel-dashboard" element={<FuelDashboard />} />
      </Route>

      <Route path="*" element={<Navigate to={authed ? "/select-vehicle" : "/login"} replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
