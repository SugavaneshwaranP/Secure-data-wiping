import { motion } from "framer-motion";
import { FileCheck, Download } from "lucide-react";

const certificates = [
  { id: 1, device: "Dell Latitude 7420", date: "2025-09-05", format: "PDF" },
  { id: 2, device: "Samsung Galaxy S21", date: "2025-09-03", format: "JSON" },
];

export default function Certificates() {
  return (
    <motion.div
      className="p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="text-3xl font-bold mb-6">Wipe Certificates</h1>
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
                <td className="p-3">{c.device}</td>
                <td className="p-3">{c.date}</td>
                <td className="p-3">{c.format}</td>
                <td className="p-3">
                  <button className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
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
