import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Colors for statuses
const COLORS = ["#22C55E", "#FACC15", "#EF4444"]; // Green, Yellow, Red

// Custom tooltip
const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg px-4 py-2 shadow-xl">
        <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
          {payload[0].name}:{" "}
          <span className="font-bold text-indigo-600">
            {payload[0].value}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export default function Analytics() {
  const [data, setData] = useState([
    { name: "Wiped", value: 0 },
    { name: "Pending", value: 0 },
    { name: "Failed", value: 0 },
  ]);

  // Fetch logs from backend
  const fetchLogs = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8080/api/logs");
      const logs = await res.json();

      const wiped = logs.filter((log) => log.status === "Completed").length;
      const pending = logs.filter((log) => log.status === "In Progress").length;
      const failed = logs.filter((log) => log.status === "Failed").length;

      setData([
        { name: "Wiped", value: wiped },
        { name: "Pending", value: pending },
        { name: "Failed", value: failed },
      ]);
    } catch (err) {
      console.error("Failed to fetch logs:", err);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="p-6 min-h-[80vh] flex flex-col gap-8
      bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500
      rounded-2xl shadow-2xl text-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-3xl font-extrabold mb-2 drop-shadow-md">
        📊 Wipe Analytics
      </h1>
      <p className="text-white/80 mb-6">
        Real-time insights into device wiping operations.
      </p>

      {/* Chart & Stats Section */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Chart */}
        <motion.div
          className="flex-1 bg-white/10 backdrop-blur-xl rounded-2xl shadow-lg p-6"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-lg font-semibold mb-4">Status Distribution</h2>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius={110}
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {data.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {data.map((d, idx) => (
            <motion.div
              key={d.name}
              className="flex flex-col items-center justify-center rounded-2xl p-6 shadow-lg
              bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-md border border-white/20"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
            >
              <span
                className="inline-block w-4 h-4 rounded-full mb-3"
                style={{ backgroundColor: COLORS[idx] }}
              ></span>
              <span className="text-lg font-medium">{d.name}</span>
              <p className="text-3xl font-extrabold mt-2 drop-shadow">
                {d.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
