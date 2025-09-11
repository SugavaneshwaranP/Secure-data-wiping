import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { invoke } from "@tauri-apps/api/core";
import { motion } from "framer-motion";
import { HardDrive, CheckCircle2, Loader2, XCircle } from "lucide-react";

export default function Home() {
  const [device, setDevice] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDevice = async () => {
      try {
        const devices = await invoke("list_devices");
        setDevice(Array.isArray(devices) && devices.length > 0 ? devices[devices.length - 1] : null);
      } catch (err) {
        console.error("Failed to fetch device:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDevice();
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-b from-indigo-950 via-slate-900 to-black text-white">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
            <HardDrive className="w-6 h-6 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Wiper</h1>
            <p className="text-xs text-white/60">
              Secure Data Wiping · Trusted Recycling
            </p>
          </div>
        </div>
        <nav className="flex gap-4 items-center text-sm">
          <a href="#how" className="text-white/80 hover:text-white">
            How it works
          </a>
          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all shadow-lg"
          >
            Open App
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-14 grid lg:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-5xl font-extrabold leading-tight bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
            Securely erase devices — get a tamper-proof certificate instantly.
          </h2>
          <p className="mt-5 text-white/80 max-w-xl">
            Wiper follows <span className="text-indigo-400">NIST SP 800-88</span>{" "}
            policies and provides a digitally signed JSON + PDF certificate you
            can verify offline or via QR. Perfect for homes, offices, and ITADs.
          </p>
          <div className="mt-8 flex gap-4 items-center">
            <Link
              to="/dashboard"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-90 transition-all shadow-xl text-lg"
            >
              Start Wipe
            </Link>
            <a
              href="#how"
              className="text-sm text-white/70 hover:text-white underline"
            >
              Learn how it works →
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl border border-white/10">
              <div className="text-xs text-white/70">Trusted</div>
              <div className="mt-1 font-semibold">
                Ed25519-signed certificate
              </div>
            </div>
            <div className="glass p-4 rounded-xl border border-white/10">
              <div className="text-xs text-white/70">Offline</div>
              <div className="mt-1 font-semibold">
                Bootable ISO & local verification
              </div>
            </div>
          </div>
        </motion.div>

        {/* Device Card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="p-8 bg-white/5 backdrop-blur-md rounded-2xl shadow-xl border border-white/10">
            {loading ? (
              <div className="flex items-center gap-2 text-white/60 font-semibold">
                <Loader2 className="w-5 h-5 animate-spin" /> Loading device info...
              </div>
            ) : device ? (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-white/70">Connected device</div>
                    <div className="text-xl font-semibold mt-1 flex items-center gap-2">
                      <HardDrive className="w-5 h-5 text-indigo-400" />
                      {device.name} · {device.storage}
                    </div>
                    <div className="text-sm text-white/70 mt-2">
                      Serial: {device.serial} · Model: {device.model}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs text-white/70">Wipe status</div>
                    <div className="mt-1">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                          device.status === "Wiped"
                            ? "bg-green-100 text-green-700"
                            : device.status === "In Progress"
                            ? "bg-yellow-100 text-yellow-700 animate-pulse"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {device.status === "Wiped" && (
                          <CheckCircle2 className="w-4 h-4" />
                        )}
                        {device.status === "In Progress" && (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        )}
                        {device.status !== "Wiped" &&
                          device.status !== "In Progress" && (
                            <XCircle className="w-4 h-4" />
                          )}
                        {device.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <Link
                    to="/dashboard"
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition-all"
                  >
                    Open App
                  </Link>
                  <button
                    className="px-4 py-2 rounded-xl border border-white/20 hover:bg-white/10 text-sm"
                    onClick={() =>
                      window.open(
                        `http://127.0.0.1:8080/api/download-iso/${device.id}`,
                        "_blank"
                      )
                    }
                  >
                    Download ISO
                  </button>
                </div>
              </>
            ) : (
              <div className="text-white/60 font-semibold">
                No device connected
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {/* How it works */}
      <section
        id="how"
        className="max-w-5xl mx-auto px-6 py-12 text-white/90"
      >
        <h3 className="text-2xl font-bold mb-6">How it works</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h4 className="font-semibold mb-2">🔍 Detect</h4>
            <p className="text-sm">
              Detect device & firmware features (NVMe, ATA, HPA/DCO, eMMC).
            </p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h4 className="font-semibold mb-2">⚡ Wipe</h4>
            <p className="text-sm">
              Choose wipe policy (NIST Clear/Purge/Custom) and run secure erase.
            </p>
          </div>
          <div className="p-6 bg-white/5 border border-white/10 rounded-xl">
            <h4 className="font-semibold mb-2">📜 Verify</h4>
            <p className="text-sm">
              Post-wipe verification & generate signed certificate (JSON + PDF).
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
