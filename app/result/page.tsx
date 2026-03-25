"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllInputs } from "@/lib/store";
import { computeScores, overallScore, CategoryScores } from "@/lib/scoring";
import { getPercentileTier } from "@/lib/percentile";
import { CATEGORIES } from "@/lib/categories";
import RadarChart from "@/components/RadarChart";
import ShareCard from "@/components/ShareCard";
import FamousComparisons from "@/components/FamousComparisons";
import PercentileDisplay from "@/components/PercentileDisplay";

const CATEGORY_KEYS: (keyof CategoryScores)[] = [
  "height",
  "physique",
  "money",
  "strength",
  "status",
];

export default function ResultPage() {
  const [scores, setScores] = useState<CategoryScores | null>(null);
  const [overall, setOverall] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"chart" | "share">("chart");

  useEffect(() => {
    const inputs = getAllInputs();
    const computed = computeScores(inputs);
    setScores(computed);
    setOverall(overallScore(computed));
  }, []);

  if (!scores) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-[#00d4ff] font-mono text-sm animate-pulse">COMPUTING RANK...</div>
      </div>
    );
  }

  const hasAnyScore = CATEGORY_KEYS.some((k) => scores[k] !== null);
  const overallTier = getPercentileTier(overall);

  if (!hasAnyScore) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4">
        <p className="text-[#888] font-mono text-sm text-center">
          No stats entered yet. Complete at least one category first.
        </p>
        <Link
          href="/rank/height"
          className="px-8 py-3 font-bold text-sm uppercase tracking-widest text-black"
          style={{ background: "linear-gradient(135deg, #00d4ff, #0099bb)" }}
        >
          START RANKING →
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10">
      {/* Top accent */}
      <div
        className="fixed top-0 left-0 right-0 h-px z-50"
        style={{ background: `linear-gradient(to right, transparent, ${overallTier.color}, transparent)` }}
      />

      <div className="w-full max-w-2xl">
        {/* Back */}
        <Link
          href="/"
          className="text-[#444] hover:text-[#888] text-xs font-mono uppercase tracking-widest transition-colors mb-6 inline-block"
        >
          ← RANKMOG
        </Link>

        {/* Overall score hero */}
        <div
          className="text-center p-8 border mb-8 relative overflow-hidden"
          style={{ background: "#111", borderColor: overallTier.color + "33" }}
        >
          <div
            className="absolute inset-0 opacity-5 blur-3xl pointer-events-none"
            style={{ background: `radial-gradient(circle, ${overallTier.color}, transparent)` }}
          />
          <div className="relative">
            <div
              className="text-xs font-mono uppercase tracking-[0.4em] mb-4"
              style={{ color: overallTier.color }}
            >
              YOUR OVERALL RANK
            </div>
            <div
              className="text-8xl font-black font-mono mb-1"
              style={{ color: overallTier.color }}
            >
              {overall.toFixed(0)}
            </div>
            <div className="text-2xl text-[#555] font-mono mb-4">PERCENTILE</div>
            <div
              className="inline-block px-4 py-1 text-xs font-black uppercase tracking-widest"
              style={{
                background: overallTier.color,
                color: "#000",
              }}
            >
              {overallTier.label}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#222] mb-6">
          {(["chart", "share"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-6 py-3 text-xs font-bold uppercase tracking-widest font-mono transition-colors"
              style={{
                color: activeTab === tab ? "#00d4ff" : "#444",
                borderBottom: activeTab === tab ? "2px solid #00d4ff" : "2px solid transparent",
                marginBottom: -1,
              }}
            >
              {tab === "chart" ? "RADAR CHART" : "SHARE CARD"}
            </button>
          ))}
        </div>

        {activeTab === "chart" && (
          <>
            {/* Radar chart */}
            <div
              className="p-6 border border-[#1a1a1a] mb-8"
              style={{ background: "#0d0d0d" }}
            >
              <RadarChart scores={scores} />
            </div>

            {/* Per-category breakdown */}
            <div className="space-y-6 mb-8">
              {CATEGORIES.map((cat) => {
                const key = cat.slug as keyof CategoryScores;
                const val = scores[key];
                if (val === null) return null;

                return (
                  <div
                    key={cat.slug}
                    className="border border-[#1a1a1a] overflow-hidden"
                    style={{ background: "#0d0d0d" }}
                  >
                    {/* Category header */}
                    <div
                      className="flex items-center gap-3 px-4 py-3 border-b border-[#1a1a1a]"
                      style={{ background: `${cat.color}08` }}
                    >
                      <span className="text-xl">{cat.icon}</span>
                      <span
                        className="text-xs font-black uppercase tracking-widest font-mono"
                        style={{ color: cat.color }}
                      >
                        {cat.label}
                      </span>
                    </div>

                    <div className="p-4">
                      <PercentileDisplay percentile={val} size="md" />

                      {/* Famous comparisons */}
                      <div className="mt-4">
                        <div className="text-[10px] text-[#444] uppercase tracking-widest font-mono mb-2">
                          FAMOUS COMPARISONS
                        </div>
                        <FamousComparisons
                          category={cat.slug as keyof typeof import("@/components/FamousComparisons")}
                          userPercentile={val}
                        />
                      </div>
                    </div>

                    {/* Re-rank link */}
                    <div className="px-4 py-2 border-t border-[#1a1a1a]">
                      <Link
                        href={`/rank/${cat.slug}`}
                        className="text-[10px] text-[#333] hover:text-[#555] font-mono uppercase tracking-widest transition-colors"
                      >
                        Edit {cat.label} stats →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {activeTab === "share" && (
          <div className="flex flex-col items-center py-4">
            <ShareCard scores={scores} />
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-4 mt-6 flex-wrap">
          <Link
            href="/rank/height"
            className="flex-1 text-center py-3 border border-[#222] text-xs font-bold uppercase tracking-widest font-mono text-[#888] hover:text-white hover:border-[#444] transition-all"
          >
            RANK AGAIN
          </Link>
          <Link
            href="/extra/penile"
            className="flex-1 text-center py-3 border border-[#222] text-xs font-bold uppercase tracking-widest font-mono text-[#888] hover:text-white hover:border-[#444] transition-all"
          >
            EXTRA RANKINGS
          </Link>
        </div>
      </div>
    </div>
  );
}
