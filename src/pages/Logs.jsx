import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function LogsPage() {
  const statusColors = {
    Success: "bg-green-100 text-green-800",
    Failed: "bg-red-100 text-red-800",
    Completed: "bg-blue-100 text-blue-800",
    InProgress: "bg-yellow-100 text-yellow-800",
  };

  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState("");
  const [device, setDevice] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    fetchLogs();
    // eslint-disable-next-line
  }, []);

  const fetchLogs = async () => {
    const data = await invoke("get_logs");
    setLogs(data);
  };

  // Unique device names for filter dropdown
  const deviceNames = Array.from(new Set(logs.map((l) => l.device_name)));

  // Filtered logs
  const filtered = logs.filter((l) => {
    let ok = true;
    if (status && l.status !== status) ok = false;
    if (device && l.device_name !== device) ok = false;
    if (date && !l.timestamp.startsWith(date)) ok = false;
    return ok;
  });

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Wipe Logs</h2>
      <div className="flex gap-4 mb-4 flex-wrap">
        <select
          className="p-2 border rounded"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Success">Success</option>
          <option value="Failed">Failed</option>
          <option value="Completed">Completed</option>
          <option value="InProgress">In Progress</option>
        </select>
        <select
          className="p-2 border rounded"
          value={device}
          onChange={(e) => setDevice(e.target.value)}
        >
          <option value="">All Devices</option>
          {deviceNames.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <input
          type="date"
          className="p-2 border rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button
          className="p-2 bg-blue-600 text-white rounded"
          onClick={fetchLogs}
        >
          Refresh
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="px-4 py-2">ID</th>
              <th className="px-4 py-2">Device</th>
              <th className="px-4 py-2">Method</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  No logs found.
                </td>
              </tr>
            )}
            {filtered.map((l) => (
              <tr key={l.id} className="border-b last:border-0">
                <td className="px-4 py-2">{l.id}</td>
                <td className="px-4 py-2">{l.device_name}</td>
                <td className="px-4 py-2">{l.method}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded text-xs font-semibold ${statusColors[l.status] || "bg-gray-100 text-gray-800"}`}>{l.status}</span>
                </td>
                <td className="px-4 py-2">{l.timestamp.replace("T", " ").replace(":00Z", "")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

