import { invoke } from "@tauri-apps/api/tauri";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function UsageAnalytics() {
  const [range, setRange] = useState("weekly");
  const [dailyData, setDailyData] = useState([]);
  const [deviceTypes, setDeviceTypes] = useState([]);
  const [insight, setInsight] = useState("");

  // Fetch usage data from backend
  useEffect(() => {
    const fetchData = async () => {
      try {
        const daily = await invoke("get_daily_stats", { range });
        const devices = await invoke("get_device_types");
        setDailyData(daily);
        setDeviceTypes(devices);
      } catch (err) {
        console.error("Failed to fetch usage data:", err);
      }
    };
    fetchData();
  }, [range]);

  // Rotate insights for dashboard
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
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Usage Analytics</h1>
      <p className="mb-4 text-gray-600">{insight}</p>

      {/* Range Selector */}
      <div className="mb-6">
        <label className="mr-2 font-medium">Range:</label>
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="p-2 border rounded-lg dark:bg-gray-700 dark:text-white dark:border-gray-600"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      {/* Daily Stats */}
      <h2 className="text-xl font-semibold mb-2">Daily Stats</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {dailyData.map((d) => (
          <motion.div
            key={d.day}
            className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow"
            whileHover={{ scale: 1.03 }}
          >
            <p className="font-semibold">{d.day}</p>
            <p>Devices Wiped: {d.wipes}</p>
            <p>Active Devices: {d.devices}</p>
          </motion.div>
        ))}
        {dailyData.length === 0 && (
          <p className="text-gray-400 col-span-full">No data available.</p>
        )}
      </div>

      {/* Device Types */}
      <h2 className="text-xl font-semibold mb-2">Device Types</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {deviceTypes.map((d) => (
          <motion.div
            key={d.name}
            className="p-4 bg-gray-100 dark:bg-gray-800 rounded-lg shadow"
            whileHover={{ scale: 1.03 }}
          >
            <p className="font-semibold">{d.name}</p>
            <p>Count: {d.count}</p>
          </motion.div>
        ))}
        {deviceTypes.length === 0 && (
          <p className="text-gray-400 col-span-full">No devices recorded.</p>
        )}
      </div>
    </div>
  );
}
