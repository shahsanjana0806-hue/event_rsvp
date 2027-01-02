import { Routes, Route, Navigate } from "react-router-dom";

import ProtectedRoute from "../components/common/ProtectedRoute";

import Login from "../pages/Login";
import Register from "../pages/Register";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<h1>Welcome to Event RSVP</h1>} />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Admin Routes */}
      <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
        <Route
          path="/admin/dashboard"
          element={<h1>Admin Dashboard</h1>}
        />
      </Route>

      {/* Organizer Routes */}
      <Route element={<ProtectedRoute allowedRoles={["Organizer"]} />}>
        <Route
          path="/organizer/dashboard"
          element={<h1>Organizer Dashboard</h1>}
        />
      </Route>

      {/* Guest Routes */}
      <Route element={<ProtectedRoute allowedRoles={["Guest"]} />}>
        <Route
          path="/guest/dashboard"
          element={<h1>Guest Dashboard</h1>}
        />
      </Route>

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;