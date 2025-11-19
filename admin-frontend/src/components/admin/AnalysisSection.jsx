import React from "react";
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { AlertTriangle, Star, Users, TrendingUp } from "lucide-react";

const productPerformance = [
  { name: "Trending", value: 35, color: "#facc15" },
  { name: "Popular", value: 25, color: "#60a5fa" },
  { name: "Average", value: 25, color: "#a78bfa" },
  { name: "Slow", value: 15, color: "#34d399" },
];

const topProducts = [
  { id: 1, name: "Classic White Tee", sales: 1240, revenue: "$6,200", stock: 45 },
  { id: 2, name: "Black Hoodie Pro", sales: 980, revenue: "$9,800", stock: 12 },
  { id: 3, name: "Blue Denim Jeans", sales: 856, revenue: "$8,560", stock: 8 },
  { id: 4, name: "Leather Jacket", sales: 642, revenue: "$12,840", stock: 3 },
  { id: 5, name: "Gray Sweater", sales: 521, revenue: "$4,168", stock: 28 },
];

const lowStockProducts = [
  { id: 1, name: "Leather Jacket", stock: 3, threshold: 10 },
  { id: 2, name: "Black Hoodie Pro", stock: 12, threshold: 20 },
  { id: 3, name: "Blue Denim Jeans", stock: 8, threshold: 15 },
];

export default function AnalysisSection() {
  return (
    <div className="space-y-6 duration-500 animate-in fade-in">
      <div>
        <h2 className="flex items-center gap-2 mb-2 text-2xl font-bold text-black md:text-3xl">
          <TrendingUp className="w-8 h-8 text-yellow-400" />
          Business Insights & Product Analysis
        </h2>
        <p className="text-gray-500">
          Detailed product performance and inventory status
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
          <h3 className="mb-4 text-lg font-semibold text-black">
            Product Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={productPerformance}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name} ${entry.value}%`}
                outerRadius={100}
                fill="#facc15"
                dataKey="value"
              >
                {productPerformance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: `1px solid #e5e7eb`,
                  borderRadius: "0.875rem",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
          <h3 className="mb-4 text-lg font-semibold text-black">
            Customer Insights
          </h3>
          <div className="space-y-4">
            <InsightItem
              icon={<Users className="w-5 h-5" />}
              label="Total Customers"
              value="2,847"
              subtitle="Active this month"
            />
            <InsightItem
              icon={<Star className="w-5 h-5" />}
              label="Avg. Rating"
              value="4.8/5"
              subtitle="Based on 1,240 reviews"
            />
            <InsightItem
              icon={<TrendingUp className="w-5 h-5" />}
              label="Repeat Rate"
              value="34.5%"
              subtitle="Customers who returned"
            />
          </div>
        </div>
      </div>

      <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
        <h3 className="mb-4 text-lg font-semibold text-black">Top 5 Products</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="px-4 py-3 font-semibold text-left text-gray-500">
                  Product Name
                </th>
                <th className="px-4 py-3 font-semibold text-right text-gray-500">
                  Sales
                </th>
                <th className="px-4 py-3 font-semibold text-right text-gray-500">
                  Revenue
                </th>
                <th className="px-4 py-3 font-semibold text-right text-gray-500">
                  Stock
                </th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product) => (
                <tr
                  key={product.id}
                  className="transition-colors border-b border-gray-200 hover:bg-yellow-50"
                >
                  <td className="px-4 py-3 font-medium text-black">
                    {product.name}
                  </td>
                  <td className="px-4 py-3 text-right text-black">
                    {product.sales.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-semibold text-right text-yellow-400">
                    {product.revenue}
                  </td>
                  <td className="px-4 py-3 text-right text-black">
                    {product.stock} units
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
        <h3 className="flex items-center gap-2 mb-4 text-lg font-semibold text-black">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          Low Stock Alerts
        </h3>
        <div className="space-y-3">
          {lowStockProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between px-4 py-3 text-red-700 rounded-lg bg-red-50"
            >
              <span className="font-medium">{product.name}</span>
              <span className="text-sm font-semibold">
                {product.stock} left (min {product.threshold})
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InsightItem({ icon, label, value, subtitle }) {
  return (
    <div className="flex items-center gap-3 p-4 transition-all border border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100">
      <div className="p-2 text-yellow-400 bg-yellow-100 rounded-lg">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-lg font-bold text-black">{value}</p>
        <p className="text-xs text-gray-400">{subtitle}</p>
      </div>
    </div>
  );
}
