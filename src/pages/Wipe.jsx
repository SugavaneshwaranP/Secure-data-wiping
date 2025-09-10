import { motion } from "framer-motion";
import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { invoke } from "@tauri-apps/api/core";

export default function WipePage() {
  const [progress, setProgress] = useState(0);
  const [currentPass, setCurrentPass] = useState(1);
  const [status, setStatus] = useState("Idle");
  const [estTime, setEstTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const intervalRef = useRef(null);

  const handleWipe = async () => {
    const confirmed = confirm(
      "Confirm: wipe all data on selected device. This action is irreversible."
    );
    if (!confirmed) return;
    toast.loading("Wipe started...");
    setLoading(true);
    setProgress(0);
    setCurrentPass(1);
    setStatus("Starting");
    setEstTime(null);
    try {
      await invoke("start_wipe", { device_path: "/dev/simulated" });
      toast.dismiss();
      toast.success("Wipe operation running...");
      pollProgress();
    } catch (err) {
      console.error(err);
      toast.dismiss();
      toast.error("Wipe failed: " + (err?.message || "Unknown error"));
      setLoading(false);
    }
  };

  const pollProgress = () => {
    intervalRef.current = setInterval(async () => {
      const res = await invoke("get_progress");
      if (res && typeof res === "object") {
        setProgress(res.progress);
        setCurrentPass(res.current_pass);
        setEstTime(res.estimated_time);
        setStatus(res.status);
      }
      if (res && res.progress >= 100) {
        clearInterval(intervalRef.current);
        setLoading(false);
        toast.success("Device wiped securely! Certificate generated.");
      }
      if (res && res.status === "Cancelled") {
        clearInterval(intervalRef.current);
        setLoading(false);
        toast("Wipe cancelled.");
      }
    }, 500);
  };

  const handleCancel = async () => {
    await invoke("cancel_wipe");
    setStatus("Cancelled");
    setLoading(false);
    clearInterval(intervalRef.current);
  };

  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Wipe Control</h1>
      <div className="space-y-4 max-w-md">
        <div className="mb-2 text-sm">Current Pass: {currentPass} / 3</div>
        <div className="mb-2 text-sm">Estimated Time: {estTime || "Calculating..."}</div>
        <div className="mb-2 text-sm">Status: {status}</div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWipe}
          disabled={loading}
          className="px-6 py-3 bg-red-600 text-white rounded-xl shadow-lg hover:bg-red-700 disabled:opacity-50"
        >
          {loading ? `Wiping... (${progress}%)` : "Start Wipe"}
        </motion.button>
        {loading && (
          <button
            onClick={handleCancel}
            className="ml-4 px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400 disabled:opacity-50"
          >
            Cancel
          </button>
        )}
        <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
          <div
            className="bg-red-600 h-3 rounded-full"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-500">
          Recommended: For SSDs use firmware sanitize (Purge). For HDDs, 3-pass overwrite.
        </div>
      </div>
    </motion.div>
  );
}

