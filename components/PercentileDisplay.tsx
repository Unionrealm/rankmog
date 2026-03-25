"use client";

import { getPercentileTier, formatPercentile } from "@/lib/percentile";

type Props = {
  percentile: number;
  label?: string;
  size?: "sm" | "md" | "lg";
};

export default function PercentileDisplay({ percentile, label, size = "md" }: Props) {
  const tier = getPercentileTier(percentile);
  const rounded = Math.round(percentile * 10) / 10;

  const sizeClasses = {
    sm: { number: "text-2xl", label: "text-[10px]", bar: "h-1" },
    md: { number: "text-4xl", label: "text-xs", bar: "h-1.5" },
    lg: { number: "text-6xl", label: "text-sm", bar: "h-2" },
  };

  const cls = sizeClasses[size];

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <span className="text-[#888] text-[10px] uppercase tracking-widest font-mono">{label}</span>
      )}
      <div className="flex items-baseline gap-2">
        <span
          className={`${cls.number} font-black font-mono`}
          style={{ color: tier.color }}
        >
          {rounded.toFixed(1)}
        </span>
        <span className="text-[#555] text-sm font-mono">%ile</span>
      </div>

      {/* Bar */}
      <div className={`w-full ${cls.bar} bg-[#1a1a1a] rounded-full overflow-hidden`}>
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${rounded}%`,
            background: `linear-gradient(to right, ${tier.color}88, ${tier.color})`,
            boxShadow: `0 0 8px ${tier.color}88`,
          }}
        />
      </div>

      {/* Tier label */}
      <div className="flex items-center justify-between">
        <span
          className={`${cls.label} font-bold uppercase tracking-widest font-mono`}
          style={{ color: tier.color }}
        >
          {tier.label}
        </span>
        <span className="text-[#555] text-[10px] font-mono">
          {formatPercentile(percentile)}
        </span>
      </div>
    </div>
  );
}
