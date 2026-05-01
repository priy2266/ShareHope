import { Routes, Route } from "react-router-dom";
import Welcome from "../pages/Welcome";
import CreateAccount from "../features/auth/CreateAccount";
import NGODashboard from "../features/auth/ngo/NGODashboard";
import RestaurantDashboard from "../features/auth/restaurant/RestaurantDashboard";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />

      <Route path="/create-account" element={<CreateAccount />} />

      <Route path="/ngo" element={<NGODashboard />} />

      <Route path="/restaurant" element={<RestaurantDashboard />} />
    </Routes>
  );
}

export default AppRoutes;