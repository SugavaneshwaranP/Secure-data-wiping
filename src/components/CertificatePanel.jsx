  import React, { useState } from "react";
  import { invoke } from "@tauri-apps/api/core";
  import { CheckCircle, FileText, ShieldCheck } from "lucide-react";

  export default function CertificatePanel({ cert }) {
    const [verificationStatus, setVerificationStatus] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!cert)
      return (
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl text-sm text-gray-300 text-center shadow-md">
          <span className="italic">No certificate yet.</span>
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
      <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg border border-white/20 p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <div className="text-xs uppercase tracking-wide text-gray-400">
              Certificate ID
            </div>
            <div className="font-semibold text-lg text-white mt-1">
              {cert.id}
            </div>
            <div className="text-xs text-gray-400 mt-2">
              Signed by <span className="text-gray-200">{cert.signer}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href={cert.pdfPath}
              download
              className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition"
            >
              <FileText size={16} /> PDF
            </a>
            <a
              href={cert.jsonPath}
              download
              className="inline-flex items-center gap-2 border border-white/20 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 text-sm transition"
            >
              <FileText size={16} /> JSON
            </a>
          </div>
        </div>

        {/* Details */}
        <div className="mt-6 text-sm text-gray-300 space-y-2">
          <div>
            <span className="font-medium text-gray-400">Device:</span>{" "}
            <span className="text-gray-100">
              {cert.device.model} • {cert.device.serial}
            </span>
          </div>
          <div>
            <span className="font-medium text-gray-400">Method:</span>{" "}
            <span className="text-gray-100">{cert.method}</span>
          </div>
          <div>
            <span className="font-medium text-gray-400">Timestamp:</span>{" "}
            <span className="text-gray-100">
              {new Date(cert.timestamp).toLocaleString()}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <div className="text-xs uppercase tracking-wide text-gray-400">
            Verification
          </div>
          <div className="mt-3 flex gap-3">
            <button
              onClick={handleVerify}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-green-600/80 hover:bg-green-500/90 text-white text-sm font-medium shadow-md hover:shadow-lg transition"
            >
              {loading ? "Verifying..." : "Verify Signature"}
            </button>
            <button
              onClick={handleOpenLog}
              className="px-4 py-2 rounded-xl bg-blue-600/80 hover:bg-blue-500/90 text-white text-sm font-medium shadow-md hover:shadow-lg transition"
            >
              Open Transparency Log
            </button>
          </div>

          {/* Verification Status */}
          {verificationStatus && (
            <div className="mt-4">
              {verificationStatus === "valid" && (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-sm font-medium">
                  <CheckCircle size={16} /> Signature Valid
                </span>
              )}
              {verificationStatus === "invalid" && (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-sm font-medium">
                  ❌ Invalid Signature
                </span>
              )}
              {verificationStatus === "error" && (
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-sm font-medium">
                  ⚠ Verification Failed
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }
