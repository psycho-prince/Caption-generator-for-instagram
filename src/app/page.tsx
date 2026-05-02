"use client";

import { useState, useEffect } from "react";
import { generateBrainrot } from "@/lib/generator";
import { Copy, RefreshCw, Zap } from "lucide-react";

export default function Home() {
  const [caption, setCaption] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCaption(generateBrainrot());
  }, []);

  const handleGenerate = () => {
    setCaption(generateBrainrot());
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(caption);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 crt-overlay relative overflow-hidden">
      <div className="scanline" />
      
      {/* Background Noise/Chaos */}
      <div className="absolute top-10 left-10 opacity-20 pointer-events-none select-none text-xs">
        {Array(20).fill(0).map((_, i) => (
          <div key={i}>SKIBIDI_LOG_00{i}: CRITICAL_RIZZ_OVERFLOW</div>
        ))}
      </div>

      <div className="z-10 w-full max-w-2xl bg-black border-4 border-green-500 p-8 shadow-[0_0_50px_rgba(0,255,0,0.3)]">
        <header className="mb-8 border-b-2 border-green-500 pb-4 flex justify-between items-center">
          <h1 className="text-3xl font-black italic glitch-text tracking-tighter">
            BRAINROT.GEN
          </h1>
          <div className="flex gap-2">
            <Zap className="text-pink-500 animate-pulse" />
            <span className="text-xs self-end font-bold">V1.0.0_ALPHA</span>
          </div>
        </header>

        <div className="min-h-[200px] flex items-center justify-center bg-zinc-900 border-2 border-dashed border-green-500/50 p-6 relative">
          <p className="text-2xl md:text-3xl font-bold text-center leading-tight selection:bg-pink-500 selection:text-white">
            {caption}
          </p>
          <div className="absolute top-2 right-2 text-[10px] text-green-500/30 font-mono">
            RAW_OUTPUT_BUFFER
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={handleGenerate}
            className="brainrot-button flex items-center justify-center gap-2 group"
          >
            <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
            RE-ROLL RIZZ
          </button>
          
          <button
            onClick={handleCopy}
            className={`brainrot-button flex items-center justify-center gap-2 ${
              copied ? "border-pink-500 text-pink-500" : ""
            }`}
          >
            <Copy className="w-5 h-5" />
            {copied ? "COPIED TO GULAG" : "COPY CAPTION"}
          </button>
        </div>

        <footer className="mt-8 text-[10px] text-green-500/50 font-mono flex flex-wrap gap-x-4 gap-y-1">
          <span>STATUS: GENERATING_CHAOS</span>
          <span>AURA: +∞</span>
          <span>SIGMA_LEVEL: 999</span>
          <span>REGION: OHIO_BACKROOMS</span>
        </footer>
      </div>

      {/* Decorative Floating Text */}
      <div className="absolute bottom-10 right-10 opacity-10 pointer-events-none select-none text-right">
        <div className="text-4xl font-black italic">GYATT</div>
        <div className="text-2xl font-bold">FANUM TAX</div>
        <div className="text-xl">MEWING_STREAK: 🔥 542</div>
      </div>
    </main>
  );
}
