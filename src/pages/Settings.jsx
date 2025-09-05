import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function Settings() {
  const [settings, setSettings] = useState({
    darkMode: false,
    autoCertificate: true,
  });
  const [loading, setLoading] = useState(true);

  // Fetch user settings from backend
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await axios.get("http://127.0.0.1:8080/api/settings"); // Replace with your backend endpoint
        setSettings(res.data);
      } catch (err) {
        console.error(err);
        toast.error("Failed to load settings");
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  // Update a setting
  const handleToggle = async (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    try {
      await axios.post("http://127.0.0.1:8080/api/settings", newSettings);
      toast.success("Settings updated");
    } catch (err) {
      console.error(err);
      toast.error("Failed to save settings");
    }
  };

  if (loading) return <div className="p-6 text-gray-500">Loading settings...</div>;

  return (
    <motion.div className="p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      <div className="space-y-4">
        <label
          className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow cursor-pointer"
        >
          Dark Mode
          <input
            type="checkbox"
            checked={settings.darkMode}
            onChange={() => handleToggle("darkMode")}
            className="toggle-checkbox"
          />
        </label>

        <label
          className="flex items-center justify-between bg-white dark:bg-gray-800 p-4 rounded-lg shadow cursor-pointer"
        >
          Auto-generate Certificates
          <input
            type="checkbox"
            checked={settings.autoCertificate}
            onChange={() => handleToggle("autoCertificate")}
            className="toggle-checkbox"
          />
        </label>
      </div>
    </motion.div>
  );
}
