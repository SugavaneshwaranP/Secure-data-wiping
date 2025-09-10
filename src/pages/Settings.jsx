
import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

const wipeMethods = [
  "NIST 3-pass",
  "NIST 1-pass",
  "DoD 5220.22-M",
  "Random Overwrite",
];

export default function Settings() {
  const [theme, setTheme] = useState("light");
  const [wipeMethod, setWipeMethod] = useState(wipeMethods[0]);
  const [logRetention, setLogRetention] = useState(30);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    invoke("get_settings").then((s) => {
      setTheme(s.theme || "light");
      setWipeMethod(s.wipe_method_default || wipeMethods[0]);
      setLogRetention(s.log_retention_days || 30);
    });
  }, []);

  const save = async () => {
    setSaving(true);
    await invoke("update_settings", {
      settings: {
        theme,
        wipe_method_default: wipeMethod,
        log_retention_days: Number(logRetention),
      },
    });
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="max-w-xl mx-auto p-8 bg-white dark:bg-gray-900 rounded-xl shadow space-y-8">
      <h2 className="text-2xl font-bold mb-4">App Settings</h2>
      <div className="space-y-6">
        <div>
          <label className="block font-medium mb-2">Theme</label>
          <div className="flex gap-4">
            <button
              className={`px-4 py-2 rounded border ${theme === "light" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
              onClick={() => setTheme("light")}
            >
              Light
            </button>
            <button
              className={`px-4 py-2 rounded border ${theme === "dark" ? "bg-blue-600 text-white" : "bg-gray-100"}`}
              onClick={() => setTheme("dark")}
            >
              Dark
            </button>
          </div>
        </div>
        <div>
          <label className="block font-medium mb-2">Default Wipe Method</label>
          <select
            className="w-full p-2 border rounded"
            value={wipeMethod}
            onChange={(e) => setWipeMethod(e.target.value)}
          >
            {wipeMethods.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-medium mb-2">Log Retention (days)</label>
          <input
            type="number"
            min={1}
            max={365}
            className="w-32 p-2 border rounded"
            value={logRetention}
            onChange={(e) => setLogRetention(e.target.value)}
          />
        </div>
      </div>
      <button
        className="mt-6 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
        onClick={save}
        disabled={saving}
      >
        {saving ? "Saving..." : "Save Settings"}
      </button>
      {saved && <div className="text-green-600 mt-2">Settings saved!</div>}
    </div>
  );
}
