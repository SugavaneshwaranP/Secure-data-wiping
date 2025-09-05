import { motion } from "framer-motion";

export default function Support() {
  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Support</h1>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-3">Need Help?</h2>
        <p className="mb-4 text-gray-600">
          Reach out to our support team for assistance with secure wiping, certificate verification,
          or troubleshooting.
        </p>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          Contact Support
        </button>
      </div>
    </motion.div>
  );
}
