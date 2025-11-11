import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DollarSign, ShoppingBag, Users, TrendingUp } from "lucide-react";

const salesData = [
  { day: "Mon", sales: 4200, orders: 24 },
  { day: "Tue", sales: 3800, orders: 21 },
  { day: "Wed", sales: 5200, orders: 29 },
  { day: "Thu", sales: 4800, orders: 27 },
  { day: "Fri", sales: 6200, orders: 35 },
  { day: "Sat", sales: 7100, orders: 40 },
  { day: "Sun", sales: 5900, orders: 33 },
];

export default function OverviewSection() {
  return (
    <div className="space-y-6 duration-500 animate-in fade-in">
      {/* Header */}
      <div>
        <h2 className="flex items-center gap-2 mb-2 text-2xl font-bold text-black md:text-3xl">
          <TrendingUp className="w-8 h-8 text-yellow-400" />
          Dashboard Overview
        </h2>
        <p className="text-gray-500">
          Welcome back! Here's your store performance at a glance
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <MetricCard
          icon={<DollarSign className="w-6 h-6" />}
          label="Total Revenue"
          value="$37,240"
          change="+15.3%"
          trend="up"
        />
        <MetricCard
          icon={<ShoppingBag className="w-6 h-6" />}
          label="Total Orders"
          value="1,209"
          change="+9.2%"
          trend="up"
        />
        <MetricCard
          icon={<Users className="w-6 h-6" />}
          label="Active Customers"
          value="892"
          change="+5.1%"
          trend="up"
        />
        <MetricCard
          icon={<TrendingUp className="w-6 h-6" />}
          label="Conversion Rate"
          value="3.24%"
          change="+0.8%"
          trend="up"
        />
      </div>

      {/* Weekly Performance Chart */}
      <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
        <h3 className="mb-4 text-lg font-semibold text-black">
          Weekly Performance
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis stroke="#9ca3af" dataKey="day" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: `1px solid #e5e7eb`,
                borderRadius: "0.875rem",
              }}
              labelStyle={{ color: "black" }}
            />
            <Bar dataKey="sales" fill="#facc15" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
          <h3 className="mb-4 text-lg font-semibold text-black">Best Day</h3>
          <p className="mb-2 text-2xl font-bold text-yellow-400">Saturday</p>
          <p className="text-sm text-gray-500">Avg. $7,100 in daily revenue</p>
        </div>
        <div className="p-6 transition-all duration-300 bg-white border border-gray-200 shadow-sm rounded-xl hover:shadow-md">
          <h3 className="mb-4 text-lg font-semibold text-black">
            Average Order Value
          </h3>
          <p className="mb-2 text-2xl font-bold text-yellow-400">$30.84</p>
          <p className="text-sm text-gray-500">Up 2.3% from last week</p>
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
