import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import CrudPage from "./pages/CrudPage";
import Login from "./pages/Login";
import Reports from "./pages/Reports";
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/properties" element={<CrudPage type="properties" />} />
        <Route path="/rooms" element={<CrudPage type="rooms" />} />
        <Route path="/guests" element={<CrudPage type="guests" />} />
        <Route
          path="/reservations"
          element={<CrudPage type="reservations" />}
        />
        <Route path="/payments" element={<CrudPage type="payments" />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
