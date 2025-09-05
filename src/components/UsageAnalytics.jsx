// src/components/UsageAnalytics.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Calendar, TrendingUp, AlertTriangle } from "lucide-react";

const COLORS = ["#6366f1", "#22c55e", "#f97316", "#ef4444"];

const mockDailyData = [
  { day: "Mon", devices: 12, wipes: 30 },
  { day: "Tue", devices: 18, wipes: 42 },
  { day: "Wed", devices: 10, wipes: 28 },
  { day: "Thu", devices: 20, wipes: 50 },
  { day: "Fri", devices: 25, wipes: 65 },
  { day: "Sat", devices: 15, wipes: 38 },
  { day: "Sun", devices: 8, wipes: 20 },
];

const mockDeviceTypes = [
  { name: "Laptop", value: 40 },
  { name: "PC", value: 25 },
  { name: "Server", value: 20 },
  { name: "Tablet", value: 15 },
];

export default function UsageAnalytics() {
  const [range, setRange] = useState("weekly");
  const [insight, setInsight] = useState("");

  // Simulated AI Insights
  useEffect(() => {
    const insights = [
      "💡 Peak device wipes happen on Fridays. Consider scheduling automation.",
      "⚡ Servers show the highest wipe success rate this week.",
      "📉 Tablet wipe attempts have dropped by 15% compared to last week.",
      "🚨 Error spikes detected on Wednesday – likely storage issues.",
    ];
    let index = 0;
    const interval = setInterval(() => {
      setInsight(insights[index]);
      index = (index + 1) % insights.length;
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="p-6 bg-white shadow-xl rounded-2xl min-h-[80vh] border border-gray-200"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          📈 Usage Analytics
        </h2>
        <div className="flex gap-2">
          {["daily", "weekly", "monthly"].map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                range === r
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Line Chart */}
        <motion.div
          className="bg-gray-50 p-4 rounded-xl shadow-md"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <TrendingUp size={18} className="text-indigo-500" /> Daily Wipes
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={mockDailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="wipes" stroke="#6366f1" strokeWidth={3} />
              <Line type="monotone" dataKey="devices" stroke="#22c55e" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Bar Chart */}
        <motion.div
          className="bg-gray-50 p-4 rounded-xl shadow-md"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
            <Calendar size={18} className="text-green-500" /> Device vs Wipes
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockDailyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="devices" fill="#22c55e" />
              <Bar dataKey="wipes" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Device Type Pie Chart */}
      <motion.div
        className="bg-gray-50 p-6 rounded-xl shadow-md mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-lg font-semibold text-gray-700 mb-6 flex items-center gap-2">
          <AlertTriangle size={18} className="text-orange-500" /> Device Type Distribution
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={mockDeviceTypes}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={120}
              dataKey="value"
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {mockDeviceTypes.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </motion.div>

      {/* AI Insight Box */}
      <motion.div
        className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl text-indigo-800 font-medium shadow-inner"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        🔮 Insight: {insight}
      </motion.div>
    </motion.div>
  );
}
