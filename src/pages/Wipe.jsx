import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

export default function Wipe() {
  const [method, setMethod] = useState("clear");
  const [passes, setPasses] = useState(1);
  const [loading, setLoading] = useState(false);

  const handleWipe = async () => {
    const confirmed = confirm(
      "Confirm: wipe all data on selected device. This action is irreversible."
    );
    if (!confirmed) return;

    toast.loading("Wipe started...");
    setLoading(true);

    try {
      const payload = { method, passes };
      // Replace with your backend API endpoint
      const res = await axios.post("http://127.0.0.1:8080/api/wipe", payload);

      toast.dismiss();
      if (res.data.success) {
        toast.success("Device wiped securely! Certificate generated.");
      } else {
        toast.error("Wipe failed: " + (res.data.message || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      toast.dismiss();
      toast.error("Wipe failed: " + (err?.message || "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Wipe Control</h1>

      <div className="space-y-4 max-w-md">
        <div>
          <label className="block text-sm text-gray-700 mb-1">Wipe Method</label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="w-full p-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="clear">NIST Clear (fast)</option>
            <option value="purge">NIST Purge (secure)</option>
            <option value="custom">Custom overwrite</option>
          </select>
        </div>

        {method === "custom" && (
          <div>
            <label className="block text-sm text-gray-700 mb-1">Passes</label>
            <input
              type="range"
              min="1"
              max="7"
              value={passes}
              onChange={(e) => setPasses(e.target.value)}
              className="w-full"
            />
            <div className="text-xs text-gray-500 mt-1">
              Selected: {passes} pass{passes > 1 ? "es" : ""}
            </div>
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWipe}
          disabled={loading}
          className="px-6 py-3 bg-red-600 text-white rounded-xl shadow-lg hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? "Wiping..." : "Start Wipe"}
        </motion.button>

        <div className="text-xs text-gray-500">
          Recommended: For SSDs use firmware sanitize (Purge). For HDDs, 3-pass overwrite.
        </div>
      </div>
    </motion.div>
  );
}
