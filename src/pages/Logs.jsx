import { motion } from "framer-motion";

const logs = [
  { id: 1, action: "Wipe started", device: "HP EliteDesk", time: "10:02 AM" },
  { id: 2, action: "Verification completed", device: "Samsung Galaxy S21", time: "10:15 AM" },
  { id: 3, action: "Wipe successful", device: "Dell Latitude 7420", time: "10:30 AM" },
];

export default function Logs() {
  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Progress Logs</h1>
      <div className="space-y-4">
        {logs.map((log) => (
          <motion.div
            key={log.id}
            whileHover={{ scale: 1.02 }}
            className="bg-gray-100 dark:bg-gray-700 rounded-lg shadow p-4 flex justify-between"
          >
            <span>{log.action}</span>
            <span className="text-gray-500">{log.device}</span>
            <span className="text-sm text-gray-400">{log.time}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
