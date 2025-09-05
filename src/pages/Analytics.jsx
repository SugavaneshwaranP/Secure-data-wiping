import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

// Colors for statuses
const COLORS = ["#10B981", "#F59E0B", "#EF4444"]; // Wiped, Pending, Failed

export default function Analytics() {
  const [data, setData] = useState([
    { name: "Wiped", value: 0 },
    { name: "Pending", value: 0 },
    { name: "Failed", value: 0 },
  ]);

  // Fetch logs from backend API
  const fetchLogs = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8080/api/logs");
      const logs = await res.json();

      const wiped = logs.filter(log => log.status === "Completed").length;
      const pending = logs.filter(log => log.status === "In Progress").length;
      const failed = logs.filter(log => log.status === "Failed").length;

      setData([
        { name: "Wiped", value: wiped },
        { name: "Pending", value: pending },
        { name: "Failed", value: failed },
      ]);
    } catch (err) {
      console.error("Failed to fetch logs:", err);
    }
  };

  // Fetch on mount and every 5 seconds for live updates
  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="p-6 bg-white shadow-xl rounded-2xl min-h-[80vh] border border-gray-200"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-3xl font-bold mb-6">📊 Wipe Analytics</h1>
      <div className="h-72">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
