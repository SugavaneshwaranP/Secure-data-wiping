import { motion } from "framer-motion";
import { BarChart, FileCheck, HardDrive, AlertTriangle, PlayCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const stats = [
  { title: "Total Wipes", value: 1243, icon: <HardDrive size={28} />, color: "bg-blue-500" },
  { title: "Certificates Issued", value: 1180, icon: <FileCheck size={28} />, color: "bg-green-500" },
  { title: "Failures", value: 12, icon: <AlertTriangle size={28} />, color: "bg-red-500" },
  { title: "Pending Tasks", value: 51, icon: <BarChart size={28} />, color: "bg-yellow-500" },
];

const chartData = [
  { day: "Mon", wipes: 20 },
  { day: "Tue", wipes: 45 },
  { day: "Wed", wipes: 30 },
  { day: "Thu", wipes: 60 },
  { day: "Fri", wipes: 75 },
  { day: "Sat", wipes: 40 },
  { day: "Sun", wipes: 50 },
];

export default function Overview() {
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
              <div className={`p-3 rounded-xl text-white ${stat.color}`}>{stat.icon}</div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{stat.title}</p>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</h2>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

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
          <li>✅ Device *Dell-Latitude-5410* successfully wiped at 10:32 AM</li>
          <li>📄 Certificate issued for *HP-EliteBook-840* at 09:58 AM</li>
          <li>⚠️ Failed wipe attempt on *Samsung SSD* at 08:45 AM</li>
          <li>✅ Device *ThinkPad T480* successfully wiped at 07:20 AM</li>
        </ul>
      </motion.div>
    </div>
  );
}
