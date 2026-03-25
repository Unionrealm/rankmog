"use client";

import { useState } from "react";
import Link from "next/link";
import { calcPercentile } from "@/lib/percentile";
import { SEED_DATA } from "@/lib/seedData";
import PercentileDisplay from "@/components/PercentileDisplay";

export default function PenilePage() {
  const [value, setValue] = useState<string>("");

  const parsed = parseFloat(value);
  const percentile =
    !isNaN(parsed) && parsed > 0
      ? calcPercentile(parsed, SEED_DATA.penileLength.mean, SEED_DATA.penileLength.sd)
      : null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(#ff2d2d 1px, transparent 1px), linear-gradient(90deg, #ff2d2d 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
        aria-hidden="true"
      />

      <div className="w-full max-w-sm relative">
        {/* Back link */}
        <Link
          href="/"
          className="text-[#444] hover:text-[#888] text-xs font-mono uppercase tracking-widest transition-colors mb-8 inline-block"
        >
          ← RANKMOG
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div
            className="text-[10px] font-mono uppercase tracking-[0.4em] mb-2"
            style={{ color: "#ff2d2d" }}
          >
            EXTRA RANKING — CONFIDENTIAL
          </div>
          <h1
            className="text-3xl font-black uppercase tracking-tight mb-2"
            style={{ fontFamily: "var(--font-geist-mono)" }}
          >
            PENILE LENGTH
          </h1>
          <p className="text-[#444] text-sm">
            Global male average: {SEED_DATA.penileLength.mean}cm (σ={SEED_DATA.penileLength.sd})
          </p>
        </div>

        {/* Input */}
        <div className="flex flex-col gap-3 mb-8">
          <label className="text-xs font-bold uppercase tracking-widest text-[#888] font-mono">
            Length (cm)
          </label>
          <div className="relative">
            <input
              type="number"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="e.g. 15"
              min={1}
              max={40}
              step={0.5}
              className="w-full px-4 py-4 text-2xl font-mono text-white border outline-none transition-all duration-200"
              style={{
                background: "#1a1a1a",
                border: `1px solid ${percentile !== null ? "#ff2d2d66" : "#222"}`,
                boxShadow:
                  percentile !== null ? "0 0 12px rgba(255,45,45,0.15)" : undefined,
              }}
              onFocus={(e) => (e.target.style.borderColor = "#ff2d2d")}
              onBlur={(e) => {
                e.target.style.borderColor =
                  percentile !== null ? "#ff2d2d66" : "#222";
              }}
              autoFocus
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#333] font-mono pointer-events-none">
              cm
            </span>
          </div>
        </div>

        {/* Result */}
        {percentile !== null && (
          <div
            className="p-6 border mb-8"
            style={{
              background: "#0d0d0d",
              borderColor: "#ff2d2d22",
            }}
          >
            <PercentileDisplay percentile={percentile} label="YOUR PERCENTILE" size="lg" />

            {/* Reference points */}
            <div className="mt-6 pt-4 border-t border-[#1a1a1a] space-y-2">
              <div className="text-[10px] text-[#333] uppercase tracking-widest font-mono mb-3">
                REFERENCE POINTS
              </div>
              {[
                { label: "Global Average", value: 13.5, percentile: 50 },
                { label: "10th Percentile", value: 10.9, percentile: 10 },
                { label: "25th Percentile", value: 12.2, percentile: 25 },
                { label: "75th Percentile", value: 14.9, percentile: 75 },
                { label: "90th Percentile", value: 16.1, percentile: 90 },
              ].map((ref) => (
                <div
                  key={ref.label}
                  className="flex items-center justify-between text-xs font-mono"
                  style={{
                    color:
                      parsed >= ref.value ? "#444" : "#2a2a2a",
                  }}
                >
                  <span>{ref.label}</span>
                  <span>
                    {ref.value}cm / {ref.percentile}th
                  </span>
                </div>
              ))}
            </div>

            <p className="text-[#222] text-[10px] font-mono mt-4 text-center uppercase tracking-widest">
              Based on global academic studies (BJUI, 2015)
            </p>
          </div>
        )}

        {/* Links */}
        <div className="flex flex-col gap-3 text-center">
          <Link
            href="/result"
            className="text-[#444] hover:text-[#888] text-xs font-mono uppercase tracking-widest transition-colors"
          >
            View Full Rankings →
          </Link>
          <Link
            href="/"
            className="text-[#333] hover:text-[#555] text-xs font-mono uppercase tracking-widest transition-colors"
          >
            ← Home
          </Link>
        </div>
      </div>
    </div>
  );
}
