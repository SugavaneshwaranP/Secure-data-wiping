// src/components/Notifications.jsx
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let interval;

    const fetchNotifications = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8080/api/notifications");
        setNotifications(res.data);
        setError(null);
      } catch (err) {
        setError("Failed to fetch notifications");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();
    interval = setInterval(fetchNotifications, 5000); // poll every 5 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Notifications</h1>

      {loading ? (
        <div className="text-gray-400">Loading notifications...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : notifications.length === 0 ? (
        <div className="text-gray-400">No notifications available.</div>
      ) : (
        <div className="space-y-4">
          {notifications.map((n) => (
            <motion.div
              key={n.id}
              whileHover={{ x: 5 }}
              className={`p-4 rounded-lg shadow ${
                n.type === "success"
                  ? "bg-green-100 text-green-700"
                  : n.type === "warning"
                  ? "bg-yellow-100 text-yellow-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              <div className="font-semibold">{n.title}</div>
              <div>{n.message}</div>
              <div className="text-sm text-gray-500">{n.time}</div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
