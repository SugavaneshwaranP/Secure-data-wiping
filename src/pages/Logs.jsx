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
        const res = await axios.get("http://127.0.0.1:8080/api/logs"); 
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
    interval = setInterval(fetchLogs, 5000); // poll every 5s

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
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2"
            >
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{log.device}</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">{log.details}</p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    log.status === "Completed"
                      ? "bg-green-100 text-green-600"
                      : log.status === "In Progress"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {log.status}
                </span>
                <span className="text-sm text-gray-500">{log.time}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
