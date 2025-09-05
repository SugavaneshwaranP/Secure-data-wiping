import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Logs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let interval;

    const fetchLogs = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8080/api/logs"); // Update backend endpoint
        setLogs(res.data);
        setError(null);
      } catch (err) {
        setError("Failed to fetch logs");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();
    interval = setInterval(fetchLogs, 5000); // Poll every 5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Progress Logs</h1>

      {loading ? (
        <div className="text-gray-400">Loading logs...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : logs.length === 0 ? (
        <div className="text-gray-400">No logs available.</div>
      ) : (
        <div className="space-y-4">
          {logs.map((log) => (
            <motion.div
              key={log.id}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-100 dark:bg-gray-700 rounded-lg shadow p-4 flex justify-between items-center"
            >
              <span className="font-medium">{log.action}</span>
              <span className="text-gray-500">{log.device}</span>
              <span className="text-sm text-gray-400">{log.time}</span>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
