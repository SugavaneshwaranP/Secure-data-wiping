import { motion } from "framer-motion";

const notifications = [
  { id: 1, message: "Wipe completed for Samsung Galaxy S21", type: "success" },
  { id: 2, message: "Dell Latitude wipe pending", type: "warning" },
  { id: 3, message: "HP EliteDesk wipe failed", type: "error" },
];

export default function Notifications() {
  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Notifications</h1>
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
            {n.message}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
