import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Gigs from "./pages/Gigs";
import GigDetails from "./pages/GigDetails";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/Protected";
import MyBids from "./pages/MyBids";



function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route
        path="/gigs"
        element={
          <ProtectedRoute>
            <Gigs />
          </ProtectedRoute>
        }
      />

      <Route
        path="/gigs/:id"
        element={
          <ProtectedRoute>
            <GigDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/my-bids"
        element={
          <ProtectedRoute>
            <MyBids />
          </ProtectedRoute>
        }
      />


      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
