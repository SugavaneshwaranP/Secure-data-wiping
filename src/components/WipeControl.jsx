import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { invoke } from '@tauri-apps/api/tauri';

export default function WipeControl({ onWipeComplete }) {
  const [method, setMethod] = useState('purge'); // default
  const [passes, setPasses] = useState(1);

  const start = async () => {
    const ok = confirm('Confirm: wipe all data on selected disk. This action is irreversible.');
    if (!ok) return;

    toast.loading('Starting wipe...');
    try {
      // Call Tauri backend
      const cert = await invoke('start_wipe_backend', { method, passes: Number(passes) });
      toast.success('Wipe finished — certificate generated.');

      // Optionally send certificate to parent component
      if (onWipeComplete) onWipeComplete(cert);
    } catch (e) {
      toast.error('Wipe failed: ' + (e?.message || 'unknown'));
    }
  };

  return (
    <div className="glass p-5 rounded-2xl">
      <label className="text-sm text-white/70">Select Wipe Method</label>
      <select value={method} onChange={e => setMethod(e.target.value)} className="mt-2 block w-full rounded-lg p-2 bg-transparent border border-white/6">
        <option value="clear">NIST Clear (fast)</option>
        <option value="purge">NIST Purge (secure)</option>
        <option value="custom">Custom overwrite</option>
      </select>

      {method === 'custom' && (
        <div className="mt-3">
          <label className="text-sm text-white/70">Passes</label>
          <input type="range" min="1" max="7" value={passes} onChange={e=>setPasses(e.target.value)} className="w-full mt-2" />
          <div className="text-xs text-white/60 mt-1">Selected: {passes} pass{passes>1 ? 'es':''}</div>
        </div>
      )}

      <div className="mt-5 flex gap-3 items-center">
        <button className="btn-gradient text-lg px-8" onClick={start} aria-label="Start secure wipe">One-Click Wipe</button>
        <button className="px-4 py-2 rounded-xl border border-white/6 text-sm hover:bg-white/3" onClick={()=>alert('Advanced options...')}>Advanced</button>
      </div>

      <div className="mt-4 text-xs text-white/60">Recommended: For SSDs use firmware sanitize (Purge). For HDDs 3-pass overwrite.</div>
    </div>
  );
}
