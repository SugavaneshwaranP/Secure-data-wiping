import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCircle, AlertCircle, Trash2, Info } from "lucide-react";
import { invoke } from "@tauri-apps/api/core";

const notificationTypes = {
  success: {
    icon: <CheckCircle className="text-green-400 drop-shadow-glow" size={20} />,
    bg: "bg-gradient-to-r from-green-500/10 to-green-500/5 border-green-400/30",
    text: "text-green-300",
    glow: "shadow-[0_0_12px_rgba(34,197,94,0.6)]",
  },
  warning: {
    icon: <AlertCircle className="text-yellow-400 drop-shadow-glow" size={20} />,
    bg: "bg-gradient-to-r from-yellow-500/10 to-yellow-500/5 border-yellow-400/30",
    text: "text-yellow-300",
    glow: "shadow-[0_0_12px_rgba(250,204,21,0.6)]",
  },
  error: {
    icon: <Trash2 className="text-red-400 drop-shadow-glow" size={20} />,
    bg: "bg-gradient-to-r from-red-500/10 to-red-500/5 border-red-400/30",
    text: "text-red-300",
    glow: "shadow-[0_0_12px_rgba(239,68,68,0.6)]",
  },
  info: {
    icon: <Info className="text-blue-400 drop-shadow-glow" size={20} />,
    bg: "bg-gradient-to-r from-blue-500/10 to-blue-500/5 border-blue-400/30",
    text: "text-blue-300",
    glow: "shadow-[0_0_12px_rgba(59,130,246,0.6)]",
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

    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const filteredNotifications =
    filter === "all"
      ? notifications
      : notifications.filter((n) => n.type === filter);

  const clearAll = async () => {
    setNotifications([]);
  };

  return (
    <motion.div
      className="p-6 rounded-2xl min-h-[80vh] flex flex-col
      bg-gradient-to-br from-white/10 via-white/5 to-white/10 
      backdrop-blur-2xl border border-white/20 shadow-xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-white/90">
          <Bell className="text-indigo-400" /> Notifications
        </h2>
        <button
          onClick={clearAll}
          className="px-4 py-2 text-sm rounded-lg 
          bg-red-500/80 hover:bg-red-600 
          text-white font-medium shadow-lg transition"
        >
          Clear All
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {["all", "success", "warning", "error", "info"].map((tab) => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition
              ${
                filter === tab
                  ? "bg-indigo-500 text-white shadow-md"
                  : "bg-white/10 text-gray-300 hover:bg-white/20"
              }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div
        className="flex-1 overflow-y-auto pr-2 space-y-3 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent"
      >
        <AnimatePresence>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((n) => {
              const style = notificationTypes[n.type];
              return (
                <motion.div
                  key={n.id}
                  className={`flex items-start gap-3 p-4 rounded-xl border ${style.bg} hover:${style.glow} transition`}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="mt-1">{style.icon}</div>
                  <div className="flex-1">
                    <h4 className={`font-semibold ${style.text}`}>{n.title}</h4>
                    <p className="text-sm text-gray-300">{n.message}</p>
                    <span className="text-xs text-gray-400">{n.time}</span>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              className="flex flex-col items-center justify-center py-16 text-gray-400 bg-white/5 border border-white/10 rounded-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <Bell className="w-10 h-10 mb-2 text-indigo-400" />
              <p className="text-lg font-medium">No notifications 🎉</p>
              <span className="text-sm text-gray-500">
                You're all caught up!
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
