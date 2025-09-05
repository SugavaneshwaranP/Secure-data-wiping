import { motion } from "framer-motion";

export default function Settings() {
  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <div className="space-y-4">
        <label className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          Dark Mode
          <input type="checkbox" className="toggle-checkbox" />
        </label>
        <label className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          Auto-generate Certificates
          <input type="checkbox" className="toggle-checkbox" />
        </label>
      </div>
    </motion.div>
  );
}
