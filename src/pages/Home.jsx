import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#061126] via-[#071826] to-[#07182b] text-white">
      <header className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center">
            <svg className="w-6 h-6" /* icon */>...</svg>
          </div>
          <div>
            <h1 className="text-lg font-semibold">Wiper</h1>
            <p className="text-xs text-white/60">Secure Data Wiping · Trusted Recycling</p>
          </div>
        </div>
        <nav className="flex gap-4 items-center text-sm">
          <a href="#how" className="text-white/80 hover:text-white">How it works</a>
          <Link to="/dashboard" className="btn-gradient">Open App</Link>
        </nav>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-4xl font-extrabold leading-tight">Securely erase devices — get a tamper-proof certificate instantly.</h2>
          <p className="mt-4 text-white/80 max-w-xl">Wiper follows NIST SP 800-88 policies and provides a digitally signed JSON + PDF certificate you can verify offline or via QR. Perfect for homes, offices and ITADs.</p>
          <div className="mt-8 flex gap-4 items-center">
            <Link to="/dashboard" className="btn-gradient text-lg" aria-label="Start wiping">Start Wipe</Link>
            <a href="#how" className="text-sm text-white/70 hover:text-white">Learn how it works →</a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-xl">
              <div className="text-xs text-white/70">Trusted</div>
              <div className="mt-1 font-semibold">Ed25519-signed certificate</div>
            </div>
            <div className="glass p-4 rounded-xl">
              <div className="text-xs text-white/70">Offline</div>
              <div className="mt-1 font-semibold">Bootable ISO & local verification</div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="p-8 glass rounded-2xl shadow-neumorph animate-float">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-white/70">Connected device</div>
                <div className="text-xl font-semibold mt-1">Lenovo ThinkPad · NVMe 512GB</div>
                <div className="text-sm text-white/70 mt-2">Serial: S1234-ABCDE · Model: PM981a</div>
              </div>

              <div className="text-right">
                <div className="text-xs text-white/70">Wipe status</div>
                <div className="mt-1">
                  <span className="inline-flex items-center gap-2 bg-white/6 px-3 py-1 rounded-full text-sm">
                    <svg className="w-4 h-4 text-green-400">...</svg>
                    Ready
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <Link to="/dashboard" className="btn-gradient">Open App</Link>
              <button className="px-4 py-2 rounded-xl border border-white/6 text-sm hover:bg-white/3">Download ISO</button>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-6 opacity-20">
            <svg width="180" height="160">/* decorative blob */</svg>
          </div>
        </div>
      </section>

      <section id="how" className="max-w-4xl mx-auto px-6 py-10 text-white/80">
        <h3 className="text-xl font-semibold">How it works</h3>
        <ol className="mt-4 space-y-3 list-decimal list-inside">
          <li>Detect device & firmware features (NVMe, ATA, HPA/DCO, eMMC).</li>
          <li>Choose wipe policy (NIST Clear/Purge/Custom) and run secure erase.</li>
          <li>Post-wipe verification & generate signed certificate (JSON + PDF).</li>
        </ol>
      </section>
    </main>
  );
}
