import React, { useState } from "react";

const INITIAL_INVENTORY = [
  { id: 1, name: "Classic T-Shirt", category: "Tops", stock: 45, price: 24.99 },
  { id: 2, name: "Denim Jeans", category: "Bottoms", stock: 28, price: 69.99 },
  { id: 3, name: "Leather Jacket", category: "Outerwear", stock: 12, price: 149.99 },
  { id: 4, name: "Summer Dress", category: "Dresses", stock: 35, price: 54.99 },
  { id: 5, name: "Cargo Pants", category: "Bottoms", stock: 22, price: 59.99 },
];

const INITIAL_RESERVATIONS = [
  { id: 1, customer: "Sarah Johnson", date: "2024-01-15", time: "10:00 AM", status: "confirmed" },
  { id: 2, customer: "Michael Chen", date: "2024-01-15", time: "02:00 PM", status: "confirmed" },
  { id: 3, customer: "Jessica Lee", date: "2024-01-16", time: "11:30 AM", status: "pending" },
  { id: 4, customer: "David Smith", date: "2024-01-17", time: "03:00 PM", status: "pending" },
  { id: 5, customer: "Amanda Brown", date: "2024-01-12", time: "01:00 PM", status: "cancelled" },
];

export default function DashboardSection({ setCurrentSection }) {
  const [inventory] = useState(INITIAL_INVENTORY);
  const [reservations] = useState(INITIAL_RESERVATIONS);

  const totalValue = inventory.reduce((sum, item) => sum + item.stock * item.price, 0);
  const totalCustomers = 9999;
  const totalProfit = 55000;

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="px-6 py-8 mx-auto max-w-7xl">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900">Staff Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">Tuesday, Nov 11, 2025</p>
          </div>

          {/* Top Metrics */}
          <div className="grid grid-cols-4 gap-4">
            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-gray-600">Today</p>
              <p className="mt-2 text-3xl font-bold text-yellow-600">₱1,800</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-sm font-medium text-green-600">↑ 12%</span>
              </div>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-gray-600">Yesterday</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">₱1,700</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-sm font-medium text-gray-500">↓ 5%</span>
              </div>
            </div>

            <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">₱22,500.50</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-sm font-medium text-green-600">↑ 8%</span>
              </div>
            </div>

            <div className="p-6 border border-yellow-500 rounded-lg shadow-sm bg-gradient-to-br from-yellow-400 to-yellow-300">
              <p className="text-sm font-medium text-gray-700">Total customers</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">{totalCustomers.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-2">
                <span className="text-sm font-medium text-green-700">↑ 75%</span>
              </div>
            </div>
          </div>

          {/* Chart and Stats */}
          <div className="grid grid-cols-3 gap-8">
            {/* Left Column - Chart */}
            <div className="col-span-2">
              <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
                <h3 className="mb-4 font-bold text-gray-900">Dashboard</h3>
                <p className="mb-4 text-sm text-gray-600">From 06/5/2023 to {new Date().toLocaleDateString()}</p>

                {/* Simple Bar Chart */}
                <div className="flex items-end justify-center h-64 gap-2">
                  {[
                    400, 600, 800, 1000, 900, 1100, 1200, 1150, 1300, 1400, 1350, 1500, 1600, 1550, 1700, 1800, 1750,
                    1900, 2000, 1950, 2100, 2200, 2300,
                  ].map((value, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-1">
                      <div
                        className="transition-colors bg-yellow-400 rounded-t-sm hover:bg-yellow-500"
                        style={{ height: `${(value / 2500) * 200}px`, width: "12px" }}
                      ></div>
                      {idx % 4 === 0 && <span className="text-xs text-gray-600">{idx + 1}</span>}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Stats */}
            <div className="space-y-4">
              <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
                <p className="text-sm font-medium text-gray-600">Total Profit</p>
                <p className="mt-2 text-3xl font-bold text-yellow-600">₱{(totalProfit / 1000).toFixed(1)}k</p>
                <div className="flex items-center gap-1 mt-2">
                  <span className="text-sm font-medium text-green-600">↑ 65%</span>
                </div>
              </div>

              <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
                <p className="mb-4 text-sm font-medium text-gray-600">Inventory Status</p>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">40% Ready T-shirts</span>
                    <span className="font-semibold text-gray-900">40%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-yellow-400 rounded-full" style={{ width: "40%" }}></div>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">35% Resale Hoodies</span>
                    <span className="font-semibold text-gray-900">35%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-yellow-400 rounded-full" style={{ width: "35%" }}></div>
                  </div>
                </div>

                <div className="mt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">25% Resale Jackets</span>
                    <span className="font-semibold text-gray-900">25%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-yellow-400 rounded-full" style={{ width: "25%" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Orders Table */}
          <div className="p-6 bg-white border border-gray-200 rounded-lg shadow-sm">
            <h3 className="mb-4 font-bold text-gray-900">Recent Order</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="pb-3 font-semibold text-left text-gray-700">Number</th>
                    <th className="pb-3 font-semibold text-left text-gray-700">Customer ID</th>
                    <th className="pb-3 font-semibold text-left text-gray-700">Product</th>
                    <th className="pb-3 font-semibold text-left text-gray-700">Quantity</th>
                    <th className="pb-3 font-semibold text-left text-gray-700">Product ID</th>
                    <th className="pb-3 font-semibold text-left text-gray-700">Status</th>
                    <th className="pb-3 font-semibold text-left text-gray-700">Ratings</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { num: "5,999", customerId: "758FSD", product: "DM Jeans", qty: 2, prodId: "878352670", status: "Pending", rating: "0/5" },
                    { num: "5,997", customerId: "387MGY", product: "Sweaters", qty: 1, prodId: "768354231", status: "Completed", rating: "4.5/5" },
                    { num: "5,995", customerId: "9269AGD", product: "Hoodies", qty: 4, prodId: "886478873", status: "Completed", rating: "4.9/5" },
                  ].map((row, idx) => (
                    <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 text-gray-900">{row.num}</td>
                      <td className="py-3 text-gray-600">{row.customerId}</td>
                      <td className="py-3 text-gray-900">{row.product}</td>
                      <td className="py-3 text-gray-900">{row.qty}</td>
                      <td className="py-3 text-gray-600">{row.prodId}</td>
                      <td className="py-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            row.status === "Pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : row.status === "Shipping"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 text-gray-600">{row.rating}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="mt-4 text-sm font-medium text-yellow-600 hover:text-yellow-700">More...</button>
          </div>
        </div>
      </main>
    </div>
  );
}
