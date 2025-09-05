import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FileCheck, Download } from "lucide-react";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch certificates from backend
  const fetchCertificates = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8080/api/certificates"); // replace with your API endpoint
      const data = await res.json();
      setCertificates(data);
    } catch (err) {
      console.error("Failed to fetch certificates:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertificates();
  }, []);

  const handleDownload = (cert) => {
    // Example: open PDF or JSON in new tab
    window.open(cert.pdf_path || cert.json_path, "_blank");
  };

  if (loading) return <p className="p-6 text-gray-500">Loading certificates...</p>;

  return (
    <motion.div
      className="p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-bold mb-6">📄 Wipe Certificates</h1>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-5">
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="p-3">Device</th>
              <th className="p-3">Date</th>
              <th className="p-3">Format</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map((c) => (
              <motion.tr
                key={c.id}
                whileHover={{ backgroundColor: "rgba(0,0,0,0.05)" }}
              >
                <td className="p-3">{c.device.model || c.device}</td>
                <td className="p-3">{new Date(c.timestamp).toLocaleDateString()}</td>
                <td className="p-3">{c.format || "PDF/JSON"}</td>
                <td className="p-3">
                  <button
                    onClick={() => handleDownload(c)}
                    className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    <Download size={16} /> Download
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
