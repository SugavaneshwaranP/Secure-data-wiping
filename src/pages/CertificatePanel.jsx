import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function CertificatePanel() {
  const [logs, setLogs] = useState([]);
  const [downloading, setDownloading] = useState(null);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    const data = await invoke("get_logs");
    setLogs(data.filter((l) => l.status === "Completed" || l.status === "Success"));
  };

  const downloadCert = async (log) => {
    setDownloading(log.id);
    try {
      // Returns { path: string, bytes: base64 }
      const res = await invoke("generate_certificate", {
        deviceName: log.device_name,
        method: log.method,
        timestamp: log.timestamp,
        hash: log.hash || "-"
      });
      // Download the PDF
      const link = document.createElement("a");
      link.href = `data:application/pdf;base64,${res.bytes}`;
      link.download = `certificate_${log.device_name}_${log.id}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Wipe Certificates</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded shadow">
          <thead>
            <tr>
              <th className="px-4 py-2">Device</th>
              <th className="px-4 py-2">Method</th>
              <th className="px-4 py-2">Timestamp</th>
              <th className="px-4 py-2">Hash</th>
              <th className="px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">
                  No completed wipes found.
                </td>
              </tr>
            )}
            {logs.map((log) => (
              <tr key={log.id} className="border-b last:border-0">
                <td className="px-4 py-2">{log.device_name}</td>
                <td className="px-4 py-2">{log.method}</td>
                <td className="px-4 py-2">{log.timestamp.replace("T", " ").replace(":00Z", "")}</td>
                <td className="px-4 py-2">{log.hash || "-"}</td>
                <td className="px-4 py-2">
                  <button
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                    onClick={() => downloadCert(log)}
                    disabled={downloading === log.id}
                  >
                    {downloading === log.id ? "Generating..." : "Download Certificate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
