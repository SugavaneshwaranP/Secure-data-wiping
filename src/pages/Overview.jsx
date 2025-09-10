import { motion } from "framer-motion";
import { HardDrive, FileCheck, AlertTriangle, BarChart3, PlayCircle, Disc } from "lucide-react";
import { Link } from "react-router-dom";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function Overview() {
  const [stats, setStats] = useState([]);
  const [disks, setDisks] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = async () => {
    try {
      const res = await invoke("get_dashboard_data"); 
      setStats(res.stats || []);
      setChartData(res.weekly_trend || []);
      setRecentActivity(res.recent_activity || []);
      setDisks(res.disks || []);  // ✅ dynamically detected disks
      setError(null);
    } catch (err) {
      console.error("Failed to fetch dashboard data:", err);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 10000); // refresh every 10s
    return () => clearInterval(interval);
  }, []);

  const iconMap = {
    "Total Wipes": <HardDrive size={28} />,
    "Certificates Issued": <FileCheck size={28} />,
    Failures: <AlertTriangle size={28} />,
    "Pending Tasks": <BarChart3 size={28} />,
  };

  if (loading) return <div className="p-6 text-gray-500">Loading dashboard...</div>;
  if (error) return <div className="p-6 text-red-500">{error}</div>;

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between"
      >
        <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-100">Dashboard Overview</h1>
        <Link
          to="/dashboard/wipe"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
        >
          <PlayCircle size={20} /> Start Wipe
        </Link>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl text-white ${stat.color || "bg-blue-500"}`}>
                {iconMap[stat.title] || <BarChart3 size={28} />}
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.title}</p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</h2>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Disks Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow"
      >
        <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Connected Disks</h2>
        {disks.length > 0 ? (
          <ul className="space-y-3">
            {disks.map((disk, idx) => (
              <li
                key={idx}
                className="flex items-center justify-between p-3 border rounded-xl bg-gray-50 dark:bg-gray-700"
              >
                <div className="flex items-center gap-3">
                  <Disc className="text-blue-500" size={22} />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-gray-100">{disk.name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {disk.size} • {disk.type}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    disk.status === "ready"
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {disk.status}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">No disks detected</p>
        )}
      </motion.div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow"
      >
        <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Weekly Wipes Trend</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="wipes" stroke="#3b82f6" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow"
      >
        <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">Recent Activity</h2>
        <ul className="space-y-3 text-sm text-gray-600 dark:text-gray-300">
          {recentActivity.length > 0 ? (
            recentActivity.map((act, idx) => (
              <li key={idx}>
                {act.status === "success" ? "✅" : act.status === "warning" ? "⚠️" : "❌"} {act.message} at {act.time}
              </li>
            ))
          ) : (
            <li>No recent activity</li>
          )}
        </ul>
      </motion.div>
    </div>
  );
}
