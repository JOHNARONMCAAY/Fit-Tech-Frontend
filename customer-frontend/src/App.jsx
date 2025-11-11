import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Import Admin Page
import AdminDashboardPage from "./pages/admin/AdminDashboardPage.jsx";

function App() {
  return (
    <Router>
      <div className="w-screen min-h-screen bg-gray-100">
        <Routes>
          <Route path="/" element={<AdminDashboardPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
