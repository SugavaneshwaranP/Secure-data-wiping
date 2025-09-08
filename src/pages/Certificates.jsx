import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, FileCheck } from "lucide-react";
import { invoke } from "@tauri-apps/api/tauri";

export default function Certificates() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch certificates from Tauri backend
  const fetchCertificates = async () => {
    try {
      const data = await invoke("get_certificates"); // call Rust command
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
    // In real app, you might use fs APIs or show save dialog
    if (cert.pdf_path) {
      window.open(cert.pdf_path, "_blank");
    } else if (cert.json_path) {
      window.open(cert.json_path, "_blank");
    } else {
      alert("No file path available for this certificate.");
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-64">
        <p className="animate-pulse text-gray-500 text-lg">Loading certificates...</p>
      </div>
    );

  return (
    <motion.div
      className="p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2 text-gray-800 dark:text-white">
        <FileCheck className="text-blue-500" /> Wipe Certificates
      </h1>

      <div
        className="rounded-2xl overflow-hidden shadow-2xl border border-white/20 
        bg-gradient-to-br from-white/80 to-white/40 dark:from-gray-900/80 dark:to-gray-800/60 
        backdrop-blur-xl"
      >
        {certificates.length > 0 ? (
          <div className="overflow-x-auto max-h-[65vh]">
            <table className="w-full text-left text-sm text-gray-700 dark:text-gray-300">
              <thead className="sticky top-0 bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white z-10">
                <tr>
                  <th className="p-4">Device</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Format</th>
                  <th className="p-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {certificates.map((c, idx) => (
                  <motion.tr
                    key={c.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`transition-colors ${
                      idx % 2 === 0
                        ? "bg-white/30 dark:bg-gray-800/40"
                        : "bg-white/20 dark:bg-gray-700/30"
                    } hover:bg-blue-50/60 dark:hover:bg-blue-900/30`}
                  >
                    <td className="p-4 font-medium">{c.device?.model || c.device}</td>
                    <td className="p-4">{new Date(c.timestamp).toLocaleDateString()}</td>
                    <td className="p-4">{c.format || "PDF / JSON"}</td>
                    <td className="p-4 text-center">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDownload(c)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 
                        text-white rounded-xl shadow-md hover:bg-blue-700 
                        transition focus:ring-2 focus:ring-blue-400 focus:outline-none"
                      >
                        <Download size={16} /> Download
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-gray-500 dark:text-gray-400">
            <FileCheck size={48} className="mb-3 text-gray-400" />
            <p className="text-lg">No certificates found yet.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
