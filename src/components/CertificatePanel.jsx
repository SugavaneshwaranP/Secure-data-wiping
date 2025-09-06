import React, { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { CheckCircle, FileText, ShieldCheck } from "lucide-react";

export default function CertificatePanel({ cert }) {
  // Your component code...


  const [verificationStatus, setVerificationStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!cert)
    return (
      <div className="glass p-4 rounded-2xl text-sm text-white/60">
        No certificate yet.
      </div>
    );

  const handleVerify = async () => {
    setLoading(true);
    try {
      const result = await invoke("verify_signature", { certId: cert.id });
      setVerificationStatus(result ? "valid" : "invalid");
    } catch (err) {
      setVerificationStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenLog = async () => {
    try {
      const logUrl = await invoke("open_transparency_log", { certId: cert.id });
      window.open(logUrl, "_blank");
    } catch (err) {
      console.error("Failed to open log:", err);
    }
  };

  return (
    <div className="glass p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
      <div className="flex justify-between items-start">
        <div>
          <div className="text-xs text-white/60">Certificate ID</div>
          <div className="font-semibold mt-1">{cert.id}</div>
          <div className="text-xs text-white/60 mt-2">Signed by {cert.signer}</div>
        </div>
        <div className="text-right">
          <a
            href={cert.pdfPath}
            download
            className="inline-flex items-center gap-2 border px-3 py-2 rounded-xl hover:bg-white/10"
          >
            <FileText size={16} /> PDF
          </a>
          <a
            href={cert.jsonPath}
            download
            className="inline-flex items-center gap-2 border px-3 py-2 rounded-xl ml-2 hover:bg-white/10"
          >
            <FileText size={16} /> JSON
          </a>
        </div>
      </div>

      <div className="mt-4 text-sm text-white/70">
        <div>
          <strong>Device:</strong> {cert.device.model} • {cert.device.serial}
        </div>
        <div className="mt-1">
          <strong>Method:</strong> {cert.method}
        </div>
        <div className="mt-1">
          <strong>Timestamp:</strong>{" "}
          {new Date(cert.timestamp).toLocaleString()}
        </div>
      </div>

      <div className="mt-5">
        <div className="text-xs text-white/60">Verification</div>
        <div className="mt-3 flex gap-3">
          <button
            onClick={handleVerify}
            disabled={loading}
            className="px-4 py-2 rounded-xl bg-green-600/80 text-white hover:bg-green-500 transition"
          >
            {loading ? "Verifying..." : "Verify Signature"}
          </button>
          <button
            onClick={handleOpenLog}
            className="px-4 py-2 rounded-xl bg-blue-600/80 text-white hover:bg-blue-500 transition"
          >
            Open Transparency Log
          </button>
        </div>

        {verificationStatus && (
          <div className="mt-3 flex items-center gap-2 text-sm">
            {verificationStatus === "valid" && (
              <span className="flex items-center gap-1 text-green-400">
                <CheckCircle size={16} /> Signature Valid
              </span>
            )}
            {verificationStatus === "invalid" && (
              <span className="text-red-400">❌ Invalid Signature</span>
            )}
            {verificationStatus === "error" && (
              <span className="text-yellow-400">⚠ Verification Failed</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
