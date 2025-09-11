import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Monitor, Smartphone, Laptop, PlusCircle } from "lucide-react";
import { invoke } from "@tauri-apps/api/core";

const iconMap = {
  Laptop: <Laptop size={48} className="text-blue-600" />,
  Smartphone: <Smartphone size={48} className="text-green-500" />,
  Desktop: <Monitor size={48} className="text-indigo-500" />,
};

export default function Devices() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDevices = async () => {
    try {
      const data = await invoke("list_devices");
      setDevices(data);
    } catch (err) {
      console.error("Failed to fetch devices:", err);
    } finally {
      setLoading(false);
    }
  };

  const addTestDevice = async () => {
    await invoke("add_device", {
      name: "New Test Laptop",
      deviceType: "Laptop"
    });
    fetchDevices();
  };

  const markAsWiped = async (id) => {
  await invoke("update_device_status", { device_id: id, status: "Wiped" });
    fetchDevices();
  };

  useEffect(() => {
    fetchDevices();
    const interval = setInterval(fetchDevices, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return <div className="p-6 text-gray-500 font-semibold">Loading devices...</div>;
  }

  return (
    <motion.div
      className="p-6"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Connected Devices</h1>
        <button
          onClick={addTestDevice}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700"
        >
          <PlusCircle size={18} /> Add Test Device
        </button>
      </div>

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

            {d.status !== "Wiped" && (
              <button
                onClick={() => markAsWiped(d.id)}
                className="mt-4 px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Mark as Wiped
              </button>
            )}


            <button
  onClick={async () => {
    try {
      // Ensure device_id is an integer for the backend and use correct key
      let device_id = d.id;
      if (typeof device_id === "string") {
        device_id = parseInt(device_id, 10);
      }
      const result = await invoke("wipe_device", { device_id });
      alert(result);
      fetchDevices(); // refresh list
    } catch (err) {
      console.error("Wipe failed:", err);
      alert("Failed to wipe device.");
    }
  }}
  className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
>
  One-Click Wipe
</button>




          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
