import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Laptop } from "lucide-react";
import axios from "axios";

const iconMap = {
  Laptop: <Laptop size={48} className="text-blue-600" />,
  Smartphone: <Smartphone size={48} className="text-green-500" />,
  Desktop: <Monitor size={48} className="text-indigo-500" />,
};

export default function Devices() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch devices from backend
    const fetchDevices = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8080/api/devices"); // update with actual backend endpoint
        setDevices(res.data);
      } catch (err) {
        console.error("Failed to fetch devices:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDevices();

    // Optionally: Poll every 10s for live status updates
    const interval = setInterval(fetchDevices, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-gray-500 font-semibold">
        Loading devices...
      </div>
    );
  }

  return (
    <motion.div
      className="p-6"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h1 className="text-3xl font-bold mb-6">Connected Devices</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {devices.map((d) => (
          <motion.div
            key={d.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 flex flex-col items-center text-center transition-colors"
          >
            <div className="mb-3">
              {iconMap[d.type] || <Monitor size={48} className="text-gray-400" />}
            </div>
            <h2 className="text-xl font-semibold">{d.name}</h2>
            <p className="text-gray-500">{d.type}</p>
            <span
              className={`mt-3 px-4 py-1 rounded-full text-sm font-medium ${
                d.status === "Wiped"
                  ? "bg-green-100 text-green-600"
                  : d.status === "In Progress"
                  ? "bg-yellow-100 text-yellow-600"
                  : "bg-red-100 text-red-600"
              }`}
            >
              {d.status}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
