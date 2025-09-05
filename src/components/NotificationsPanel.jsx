import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCircle, AlertCircle, Trash2, Info } from "lucide-react";
import { invoke } from "@tauri-apps/api/tauri";

const notificationTypes = {
  success: {
    icon: <CheckCircle className="text-green-500" size={20} />,
    bg: "bg-green-50 border-green-200",
    text: "text-green-800",
  },
  warning: {
    icon: <AlertCircle className="text-yellow-500" size={20} />,
    bg: "bg-yellow-50 border-yellow-200",
    text: "text-yellow-800",
  },
  error: {
    icon: <Trash2 className="text-red-500" size={20} />,
    bg: "bg-red-50 border-red-200",
    text: "text-red-800",
  },
  info: {
    icon: <Info className="text-blue-500" size={20} />,
    bg: "bg-blue-50 border-blue-200",
    text: "text-blue-800",
  },
};

export default function NotificationsPanel() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("all");

  // ✅ Fetch notifications from backend
  useEffect(() => {
    const fetchNotifications = async () => {
      const data = await invoke("get_notifications");
      setNotifications(data);
    };
    fetchNotifications();

    // Poll every 10s (or replace with tauri event streaming later)
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter((n) => n.type === filter);

  const clearAll = async () => {
    setNotifications([]);
    // Optionally tell backend to clear (not implemented yet)
  };

  return (
    <motion.div
      className="p-6 bg-white shadow-xl rounded-2xl border border-gray-200 min-h-[80vh] flex flex-col"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800">
          <Bell className="text-indigo-500" /> Notifications
        </h2>
        <button
          onClick={clearAll}
          className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
        >
          Clear All
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        {["all", "success", "warning", "error", "info"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition ${
              filter === tab
                ? "bg-indigo-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-3">
        <AnimatePresence>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((n) => {
              const style = notificationTypes[n.type];
              return (
                <motion.div
                  key={n.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border ${style.bg}`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="mt-1">{style.icon}</div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${style.text}`}>{n.title}</h4>
                    <p className="text-sm text-gray-600">{n.message}</p>
                    <span className="text-xs text-gray-400">{n.time}</span>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              className="text-gray-500 text-center py-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No notifications 🎉
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
