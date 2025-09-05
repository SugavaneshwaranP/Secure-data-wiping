// src/components/ProgressLog.jsx
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, Clock, Search } from "lucide-react";

const statusColors = {
  Completed: "text-green-600 bg-green-100",
  "In Progress": "text-blue-600 bg-blue-100",
  Failed: "text-red-600 bg-red-100",
};

export default function ProgressLog() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Fetch logs from Rust backend
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("http://localhost:8080/api/logs");
        const data = await res.json();
        setLogs(data);
      } catch (err) {
        console.error("Error fetching logs:", err);
      }
    };

    fetchLogs();
    const interval = setInterval(fetchLogs, 5000); // poll every 5s

    return () => clearInterval(interval);
  }, []);

  const filteredLogs = logs.filter(
    (log) =>
      (filter === "All" || log.status === filter) &&
      log.device.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <motion.div
      className="p-6 bg-white shadow-xl rounded-2xl min-h-[80vh] border border-gray-200"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Wipe Progress Logs</h2>

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex gap-2">
          {["All", "Completed", "In Progress", "Failed"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium shadow transition ${
                filter === status
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search device..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg w-full focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Logs */}
      <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
        {filteredLogs.length > 0 ? (
          filteredLogs.map((log) => (
            <motion.div
              key={log.id}
              className="p-4 bg-gray-50 rounded-xl border flex items-start justify-between hover:shadow-lg transition"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-start gap-3">
                {log.status === "Completed" && <CheckCircle className="text-green-500 mt-1" />}
                {log.status === "Failed" && <XCircle className="text-red-500 mt-1" />}
                {log.status === "In Progress" && <Clock className="text-blue-500 mt-1" />}

                <div>
                  <p className="font-semibold text-gray-800">
                    {log.device}{" "}
                    <span
                      className={`ml-2 px-2 py-0.5 text-xs rounded-full font-medium ${statusColors[log.status]}`}
                    >
                      {log.status}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600 mt-1">{log.details}</p>
                </div>
              </div>
              <p className="text-xs text-gray-400">{log.time}</p>
            </motion.div>
          ))
        ) : (
          <p className="text-gray-500 italic">No logs found.</p>
        )}
      </div>
    </motion.div>
  );
}
