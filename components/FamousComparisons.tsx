"use client";

import { getPercentileTier } from "@/lib/percentile";

type FamousPerson = {
  name: string;
  percentile: number;
  detail?: string;
};

const FAMOUS: Record<string, FamousPerson[]> = {
  height: [
    { name: "Dwayne Johnson", percentile: 96.2, detail: "196cm" },
    { name: "Cristiano Ronaldo", percentile: 87.1, detail: "187cm" },
    { name: "Brad Pitt", percentile: 71.6, detail: "180cm" },
    { name: "Tom Cruise", percentile: 29.6, detail: "170cm" },
    { name: "Kevin Hart", percentile: 8.4, detail: "163cm" },
  ],
  physique: [
    { name: "Ronnie Coleman (peak)", percentile: 99.9, detail: "3% body fat" },
    { name: "Chris Hemsworth (Thor)", percentile: 99.5, detail: "~8% body fat" },
    { name: "Zac Efron (Baywatch)", percentile: 99.2, detail: "~5% body fat" },
    { name: "Average Gym Bro", percentile: 65, detail: "~18% body fat" },
  ],
  money: [
    { name: "Elon Musk", percentile: 99.9999, detail: "$200B+ net worth" },
    { name: "Andrew Tate", percentile: 99.99, detail: "$700M+ net worth" },
    { name: "Average US Millionaire", percentile: 99, detail: "$1M+ net worth" },
    { name: "US Median Worker", percentile: 55, detail: "$56k/yr salary" },
    { name: "Global Average Worker", percentile: 50, detail: "$35k net worth" },
  ],
  strength: [
    { name: "Eddie Hall (World Record)", percentile: 99.999, detail: "500kg deadlift" },
    { name: "Ronnie Coleman", percentile: 99.99, detail: "800lb squat" },
    { name: "Powerlifting Competitor", percentile: 95, detail: "300kg total" },
    { name: "Regular Gym Goer", percentile: 60, detail: "BW bench" },
  ],
  status: [
    { name: "MrBeast", percentile: 99.9999, detail: "300M+ IG followers" },
    { name: "Kylie Jenner", percentile: 99.9999, detail: "395M+ IG followers" },
    { name: "Micro-influencer", percentile: 99.9, detail: "100k followers" },
    { name: "Average Person", percentile: 50, detail: "500 IG followers" },
  ],
};

type Props = {
  category: keyof typeof FAMOUS;
  userPercentile: number | null;
};

export default function FamousComparisons({ category, userPercentile }: Props) {
  const people = FAMOUS[category];
  if (!people) return null;

  return (
    <div className="mt-4">
      <div className="space-y-2">
        {people.map((person) => {
          const tier = getPercentileTier(person.percentile);
          const isAboveUser =
            userPercentile !== null && person.percentile > userPercentile;
          const isBelowUser =
            userPercentile !== null && person.percentile <= userPercentile;

          return (
            <div
              key={person.name}
              className="relative flex items-center gap-3 px-3 py-2 border border-[#1a1a1a]"
              style={{
                background: isBelowUser ? "#0d0d0d" : "#111",
                borderColor: isBelowUser ? "#222" : "#1a1a1a",
              }}
            >
              {/* Bar behind */}
              <div
                className="absolute left-0 top-0 bottom-0 opacity-10"
                style={{
                  width: `${Math.min(person.percentile, 100)}%`,
                  background: tier.color,
                }}
              />

              <div className="relative flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-white truncate">{person.name}</span>
                  {person.detail && (
                    <span className="text-[10px] text-[#444] font-mono truncate">
                      {person.detail}
                    </span>
                  )}
                </div>
              </div>

              <div className="relative flex flex-col items-end">
                <span
                  className="text-xs font-black font-mono"
                  style={{ color: tier.color }}
                >
                  {person.percentile >= 99.99
                    ? "Top 0.01%"
                    : person.percentile >= 99.9
                    ? "Top 0.1%"
                    : person.percentile >= 99
                    ? "Top 1%"
                    : `${person.percentile.toFixed(0)}th`}
                </span>
              </div>

              {/* You are here indicator */}
              {userPercentile !== null &&
                Math.abs(person.percentile - userPercentile) < 5 && (
                  <div
                    className="absolute -right-1 top-1/2 -translate-y-1/2 text-[8px] font-mono font-bold px-1 py-0.5"
                    style={{ background: "#00d4ff", color: "#000" }}
                  >
                    YOU
                  </div>
                )}
            </div>
          );
        })}

        {/* User row */}
        {userPercentile !== null && (
          <div
            className="relative flex items-center gap-3 px-3 py-2 border"
            style={{
              background: "rgba(0,212,255,0.05)",
              borderColor: "#00d4ff33",
            }}
          >
            <div
              className="absolute left-0 top-0 bottom-0 opacity-20"
              style={{
                width: `${Math.min(userPercentile, 100)}%`,
                background: "#00d4ff",
              }}
            />
            <div className="relative flex-1">
              <span className="text-xs font-bold text-[#00d4ff]">YOU</span>
            </div>
            <span
              className="relative text-xs font-black font-mono"
              style={{ color: "#00d4ff" }}
            >
              {userPercentile.toFixed(1)}th
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
