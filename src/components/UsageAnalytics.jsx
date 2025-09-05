import { invoke } from "@tauri-apps/api/tauri";
import React, { useState, useEffect } from "react";
// ... other imports

export default function UsageAnalytics() {
  const [range, setRange] = useState("weekly");
  const [dailyData, setDailyData] = useState([]);
  const [deviceTypes, setDeviceTypes] = useState([]);
  const [insight, setInsight] = useState("");

  // Fetch analytics from backend
  useEffect(() => {
    const fetchData = async () => {
      const daily = await invoke("get_daily_stats", { range });
      const devices = await invoke("get_device_types");
      setDailyData(daily);
      setDeviceTypes(devices);
    };
    fetchData();
  }, [range]);

  // AI insights simulation (keep your original logic)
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

  // ... render charts using dailyData and deviceTypes instead of mocks
}
