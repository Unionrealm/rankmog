"use client";

import {
  RadarChart as RechartsRadar,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { CategoryScores } from "@/lib/scoring";

type Props = {
  scores: CategoryScores;
  size?: number;
};

const AXES = [
  { key: "height", label: "HEIGHT" },
  { key: "physique", label: "PHYSIQUE" },
  { key: "money", label: "MONEY" },
  { key: "strength", label: "STRENGTH" },
  { key: "status", label: "STATUS" },
] as const;

export default function RadarChart({ scores, size }: Props) {
  const data = AXES.map((axis) => ({
    subject: axis.label,
    value: Math.round(scores[axis.key] ?? 0),
    fullMark: 100,
  }));

  const containerStyle = size
    ? { width: size, height: size }
    : { width: "100%", height: 300 };

  return (
    <div style={containerStyle}>
      <ResponsiveContainer width="100%" height="100%">
        <RechartsRadar
          data={data}
          cx="50%"
          cy="50%"
          outerRadius="70%"
        >
          <PolarGrid
            stroke="#1a1a1a"
            strokeWidth={1}
            gridType="polygon"
          />
          <PolarAngleAxis
            dataKey="subject"
            tick={{
              fill: "#555",
              fontSize: 10,
              fontFamily: "var(--font-geist-mono)",
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          />
          <Radar
            name="You"
            dataKey="value"
            stroke="#00d4ff"
            fill="#00d4ff"
            fillOpacity={0.15}
            strokeWidth={2}
            dot={{ r: 3, fill: "#00d4ff", stroke: "#00d4ff", strokeWidth: 1 }}
          />
        </RechartsRadar>
      </ResponsiveContainer>
    </div>
  );
}
