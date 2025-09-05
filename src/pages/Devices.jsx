import { motion } from "framer-motion";
import { Monitor, Smartphone, Laptop } from "lucide-react";

const devices = [
  { id: 1, type: "Laptop", name: "Dell Latitude 7420", status: "Pending", icon: <Laptop /> },
  { id: 2, type: "Smartphone", name: "Samsung Galaxy S21", status: "Wiped", icon: <Smartphone /> },
  { id: 3, type: "Desktop", name: "HP EliteDesk", status: "In Progress", icon: <Monitor /> },
];

export default function Devices() {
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
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-5 flex flex-col items-center text-center"
          >
            <div className="text-blue-600 mb-3 text-4xl">{d.icon}</div>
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
