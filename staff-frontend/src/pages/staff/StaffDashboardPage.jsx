import React, { useState } from "react";
import DashboardSection from "../../components/staff/DashboardSection";
import InventorySection from "../../components/staff/InventorySection";
import ReservationSection from "../../components/staff/ReservationSection";
import logo from "../../assets/img/drip-n-style.jpg";

export default function StaffDashboardPage() {
  const [currentSection, setCurrentSection] = useState("dashboard");

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation Bar */}
      <nav className="bg-yellow-400 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Left side - Logo + Title */}
          <div className="flex items-center gap-3">
            {/* Logo Image */}
            <img
              src={logo}
              alt="Drip N' Style Logo"
              className="object-cover w-10 h-10 rounded-full shadow-md"
            />
            <span className="text-2xl font-bold tracking-tight text-white">
              Drip N&apos; Style
            </span>
          </div>

          {/* Right side - Search Bar + JD Avatar */}
          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="w-52">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-1.5 text-gray-900 placeholder-gray-500 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>

            {/* Staff Avatar */}
            <div className="flex items-center justify-center bg-gray-300 rounded-full shadow-md w-9 h-9">
              <span className="text-sm font-bold text-gray-700">JD</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Tabs Section */}
      <div className="bg-white border-b border-gray-300">
        <div className="px-6 mx-auto max-w-7xl">
          <div className="flex gap-8 py-4">
            {["dashboard", "inventory", "reservation"].map((section) => (
              <button
                key={section}
                onClick={() => setCurrentSection(section)}
                className={`font-medium pb-2 transition-colors ${
                  currentSection === section
                    ? "text-gray-900 border-b-2 border-yellow-400"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {section === "dashboard"
                  ? "Overview"
                  : section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section Components */}
      {currentSection === "dashboard" && (
        <DashboardSection setCurrentSection={setCurrentSection} />
      )}
      {currentSection === "inventory" && (
        <InventorySection setCurrentSection={setCurrentSection} />
      )}
      {currentSection === "reservation" && (
        <ReservationSection setCurrentSection={setCurrentSection} />
      )}
    </div>
  );
}
