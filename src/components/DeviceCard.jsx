import React from "react";
import { useDevices } from "../hooks/useDevices";
import DeviceCard from "./DeviceCard";

export default function DevicesPanel() {
  const { devices, loading } = useDevices();

  if (loading) return <div className="p-4 text-white/70">Loading devices...</div>;
  if (!devices.length) return <div className="p-4 text-white/70">No devices detected.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {devices.map((d, idx) => (
        <DeviceCard key={idx} device={d} />
      ))}
    </div>
  );
}
