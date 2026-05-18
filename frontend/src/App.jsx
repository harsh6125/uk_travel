import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./routes/ProtectedRoute";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

import TourDetails from "./pages/TourDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Home />} />

        <Route path="/tour/:id" element={<TourDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
