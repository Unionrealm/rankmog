"use client";

import { useRef, useState } from "react";
import { CategoryScores, overallScore } from "@/lib/scoring";
import { getPercentileTier } from "@/lib/percentile";
import RadarChart from "./RadarChart";

type Props = {
  scores: CategoryScores;
  username?: string;
};

const LABELS: Record<keyof CategoryScores, string> = {
  height: "HEIGHT",
  physique: "PHYSIQUE",
  money: "MONEY",
  strength: "STRENGTH",
  status: "STATUS",
};

export default function ShareCard({ scores, username = "Anonymous" }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);

  const overall = overallScore(scores);
  const overallTier = getPercentileTier(overall);

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#0a0a0a",
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement("a");
      link.download = `rankmog-${username.toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Download failed:", err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Card to capture */}
      <div
        ref={cardRef}
        style={{
          width: 400,
          background: "#0a0a0a",
          border: "1px solid #222",
          padding: 24,
          fontFamily: "monospace",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
            borderBottom: "1px solid #1a1a1a",
            paddingBottom: 12,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: "#fff",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              RANKMOG
            </div>
            <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.2em" }}>
              GLOBAL PERCENTILE RANK
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "#888" }}>
              {username}
            </div>
            <div
              style={{
                fontSize: 22,
                fontWeight: 900,
                color: overallTier.color,
              }}
            >
              {overall.toFixed(0)}th
            </div>
            <div
              style={{
                fontSize: 10,
                color: overallTier.color,
                letterSpacing: "0.2em",
                fontWeight: 700,
              }}
            >
              {overallTier.label}
            </div>
          </div>
        </div>

        {/* Radar chart */}
        <div style={{ marginBottom: 16 }}>
          <RadarChart scores={scores} size={352} />
        </div>

        {/* Stats grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 8,
            marginBottom: 16,
          }}
        >
          {(Object.keys(LABELS) as (keyof CategoryScores)[]).map((key) => {
            const val = scores[key];
            if (val === null) return null;
            const tier = getPercentileTier(val);
            return (
              <div
                key={key}
                style={{
                  padding: "8px",
                  background: "#111",
                  border: `1px solid ${tier.color}22`,
                }}
              >
                <div style={{ fontSize: 9, color: "#555", letterSpacing: "0.15em" }}>
                  {LABELS[key]}
                </div>
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 900,
                    color: tier.color,
                  }}
                >
                  {val.toFixed(0)}
                  <span style={{ fontSize: 10, fontWeight: 400, color: "#333" }}>th</span>
                </div>
                <div style={{ fontSize: 9, color: tier.color, fontWeight: 700 }}>
                  {tier.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Watermark */}
        <div
          style={{
            textAlign: "center",
            fontSize: 10,
            color: "#222",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          rankmog.com
        </div>
      </div>

      {/* Download button */}
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="flex items-center gap-2 px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all duration-200 hover:brightness-110 disabled:opacity-50"
        style={{
          background: downloading ? "#222" : "linear-gradient(135deg, #00d4ff, #0099bb)",
          color: downloading ? "#555" : "#000",
        }}
      >
        {downloading ? "GENERATING..." : "⬇ DOWNLOAD SHARE CARD"}
      </button>
    </div>
  );
}
