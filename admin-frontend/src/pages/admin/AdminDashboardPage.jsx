import React, { useState } from "react";
import { BarChart3, PieChart, LayoutDashboard } from "lucide-react";
import OverviewSection from "../../components/admin/OverviewSection.jsx";
import TrendsSection from "../../components/admin/TrendsSection.jsx";
import AnalysisSection from "../../components/admin/AnalysisSection.jsx";
import logo from "../../assets/img/drip-n-style.jpg";


export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-white">
      {/* 🟡 Header Section (Yellow) */}
      <header className="bg-yellow-400 shadow-md">
        <div className="flex items-center justify-between px-6 py-4">
          {/* Left: Logo + Brand */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Drip N' Style Logo"
              className="object-cover w-12 h-12 p-1 bg-white rounded-full"
            />
            <div>
              <p className="text-lg font-bold text-white">Drip N' Style</p>
              <p className="text-xs text-yellow-100">Admin Control</p>
            </div>
          </div>

          {/* Right: Avatar */}
          <div className="flex items-center justify-center w-10 h-10 font-bold text-yellow-500 bg-white rounded-full shadow-md">
            AD
          </div>
        </div>
      </header>

      {/* ⚪ White Tabs Section (moved slightly left) */}
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="flex gap-1 p-2 px-2 md:px-4">
          <TabButton
            label="Overview"
            icon={<LayoutDashboard className="w-4 h-4" />}
            active={activeTab === "overview"}
            onClick={() => setActiveTab("overview")}
          />
          <TabButton
            label="Trends"
            icon={<BarChart3 className="w-4 h-4" />}
            active={activeTab === "trends"}
            onClick={() => setActiveTab("trends")}
          />
          <TabButton
            label="Analysis"
            icon={<PieChart className="w-4 h-4" />}
            active={activeTab === "analysis"}
            onClick={() => setActiveTab("analysis")}
          />
        </div>
      </nav>

      {/* Main Content */}
      <main className="px-4 py-8 mx-auto max-w-7xl md:px-6">
        {activeTab === "overview" && <OverviewSection />}
        {activeTab === "trends" && <TrendsSection />}
        {activeTab === "analysis" && <AnalysisSection />}
      </main>
    </div>
  );
}

function TabButton({ label, icon, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-3 font-medium text-sm md:text-base flex items-center gap-2 border-b-2 transition-colors ${
        active
          ? "border-yellow-400 text-yellow-400 bg-yellow-50"
          : "border-transparent text-gray-500 hover:text-black"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
