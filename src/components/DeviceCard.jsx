import React from "react";
import useDevices from "../hooks/useDevices";
import DeviceCard from "./DeviceCard";
import { Loader2, HardDrive, AlertCircle } from "lucide-react";

export default function DevicesPanel() {
  const { devices, loading } = useDevices();

  // 🔹 Advanced loading skeletons
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
        {Array.from({ length: 2 }).map((_, idx) => (
          <div
            key={idx}
            className="h-40 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10"
          />
        ))}
      </div>
    );
  }

  // 🔹 Empty state with better visuals
  if (!devices.length) {
    return (
      <div className="flex flex-col items-center justify-center p-12 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 shadow-lg text-center">
        <AlertCircle className="w-10 h-10 text-gray-400 mb-3" />
        <h3 className="text-lg font-semibold text-white/80">
          No devices detected
        </h3>
        <p className="text-sm text-gray-400 mt-1">
          Connect a device to view details and certificates.
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* 🔹 Section heading */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white/90 flex items-center gap-2">
          <HardDrive className="w-6 h-6 text-blue-400" />
          Connected Devices
        </h2>
        <div className="h-px flex-1 ml-4 bg-gradient-to-r from-white/20 to-transparent" />
      </div>

      {/* 🔹 Device cards grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {devices.map((d, idx) => (
          <div
            key={idx}
            className="transform transition hover:-translate-y-1 hover:shadow-2xl rounded-2xl"
          >
            <DeviceCard device={d} />
          </div>
        ))}
      </div>
    </div>
  );
}
