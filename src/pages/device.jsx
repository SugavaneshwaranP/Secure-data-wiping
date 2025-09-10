import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

const typeColor = {
  HDD: "bg-blue-100 text-blue-800",
  SSD: "bg-green-100 text-green-800",
  USB: "bg-yellow-100 text-yellow-800",
  Unknown: "bg-gray-100 text-gray-800",
};

function formatBytes(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB", "PB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

export default function DeviceList() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    invoke("list_devices").then(setDevices).finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Storage Devices</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {devices.map((d) => (
            <div
              key={d.name + d.mount_point}
              className="bg-white rounded-xl shadow p-5 flex flex-col gap-3 border hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${typeColor[d.disk_type] || typeColor.Unknown}`}>{d.disk_type}</span>
                <button
                  className={`px-3 py-1 rounded bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition ${selected === d.name ? "ring-2 ring-indigo-400" : ""}`}
                  onClick={() => setSelected(d.name)}
                >
                  {selected === d.name ? "Selected" : "Select"}
                </button>
              </div>
              <div className="font-semibold text-lg">{d.name}</div>
              <div className="text-gray-500 text-sm">{d.mount_point}</div>
              <div className="flex gap-2 text-sm">
                <span>Total: {formatBytes(d.total_space)}</span>
                <span>Free: {formatBytes(d.available_space)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
