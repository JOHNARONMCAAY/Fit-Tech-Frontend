import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, DollarSign, ShoppingBag, Zap } from "lucide-react";

const salesData = [
  { month: "Jan", sales: 4000, revenue: 2400 },
  { month: "Feb", sales: 3000, revenue: 1398 },
  { month: "Mar", sales: 2000, revenue: 9800 },
  { month: "Apr", sales: 2780, revenue: 3908 },
  { month: "May", sales: 1890, revenue: 4800 },
  { month: "Jun", sales: 2390, revenue: 3800 },
];

const categoryData = [
  { name: "T-Shirts", value: 2400 },
  { name: "Hoodies", value: 1398 },
  { name: "Jeans", value: 9800 },
  { name: "Jackets", value: 3908 },
  { name: "Accessories", value: 4800 },
];

export default function TrendsSection() {
  return (
    <div className="space-y-6 duration-500 animate-in fade-in">
      <div>
        <h2 className="flex items-center gap-2 mb-2 text-2xl font-bold text-black md:text-3xl">
          <TrendingUp className="w-8 h-8 text-yellow-400" />
          Store Trends Overview
        </h2>
        <p className="text-gray-500">
          Monitor your sales performance and category performance
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <MetricCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Total Sales"
          value="$48,250"
          change="+12.5%"
          trend="up"
        />
        <MetricCard
          icon={<Zap className="w-6 h-6" />}
          label="Daily Revenue"
          value="$3,420"
          change="+8.2%"
          trend="up"
        />
        <MetricCard
          icon={<ShoppingBag className="w-6 h-6" />}
          label="Best Category"
          value="Jeans"
          change="$9,800"
          trend="neutral"
        />
        <MetricCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Growth Rate"
          value="23.5%"
          change="Q1 2024"
          trend="up"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
          <h3 className="mb-4 text-lg font-semibold text-black">
            Sales & Revenue Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis stroke="#9ca3af" dataKey="month" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: `1px solid #e5e7eb`,
                  borderRadius: "0.875rem",
                }}
                labelStyle={{ color: "black" }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="sales"
                stroke="#facc15"
                strokeWidth={2}
                dot={{ fill: "#facc15", r: 5 }}
                activeDot={{ r: 7 }}
              />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#60a5fa"
                strokeWidth={2}
                dot={{ fill: "#60a5fa", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
          <h3 className="mb-4 text-lg font-semibold text-black">
            Best-Selling Categories
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: `1px solid #e5e7eb`,
                  borderRadius: "0.875rem",
                }}
                labelStyle={{ color: "black" }}
              />
              <Bar dataKey="value" fill="#facc15" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ icon, label, value, change, trend }) {
  return (
    <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md group">
      <div className="flex items-start justify-between mb-3">
        <div className="p-2 text-yellow-400 transition-colors bg-yellow-100 rounded-lg group-hover:bg-yellow-200">
          {icon}
        </div>
      </div>
      <p className="mb-1 text-sm text-gray-500">{label}</p>
      <p className="mb-2 text-2xl font-bold text-black">{value}</p>
      <p
        className={`text-xs font-medium ${
          trend === "up"
            ? "text-green-600"
            : trend === "down"
            ? "text-red-600"
            : "text-gray-500"
        }`}
      >
        {trend === "up" ? "↑" : trend === "down" ? "↓" : "→"} {change}
      </p>
    </div>
  );
}
