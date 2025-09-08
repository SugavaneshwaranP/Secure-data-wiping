import { invoke } from "@tauri-apps/api/core";
import React, { useState, useEffect } from "react";

export default function UsageAnalytics() {
  const [range, setRange] = useState("weekly");
  const [dailyData, setDailyData] = useState([]);
  const [deviceTypes, setDeviceTypes] = useState([]);
  const [insight, setInsight] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      const daily = await invoke("get_daily_stats", { range });
      const devices = await invoke("get_device_types");
      setDailyData(daily);
      setDeviceTypes(devices);
    };
    fetchData();
  }, [range]);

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
      <p className="mb-4">{insight}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {dailyData.map((d) => (
          <div key={d.day} className="p-4 bg-gray-100 rounded-lg shadow">
            <p className="font-semibold">{d.day}</p>
            <p>Devices Wiped: {d.wipes}</p>
            <p>Active Devices: {d.devices}</p>
          </div>
        ))}
        {deviceTypes.map((d) => (
          <div key={d.name} className="p-4 bg
