"use client";

import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";

type Props = {
  currentSlug: string;
  completedSlugs: string[];
};

export default function NavProgress({ currentSlug, completedSlugs }: Props) {
  return (
    <div className="flex items-center gap-1 justify-center mb-8">
      {CATEGORIES.map((cat, i) => {
        const isCurrent = cat.slug === currentSlug;
        const isCompleted = completedSlugs.includes(cat.slug);
        return (
          <div key={cat.slug} className="flex items-center">
            <Link href={`/rank/${cat.slug}`}>
              <div
                className="relative flex flex-col items-center gap-1 px-2 group"
                title={cat.label}
              >
                <div
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: isCurrent
                      ? cat.color
                      : isCompleted
                      ? "#333"
                      : "#1a1a1a",
                    border: `1px solid ${isCurrent ? cat.color : isCompleted ? "#444" : "#222"}`,
                    boxShadow: isCurrent ? `0 0 8px ${cat.color}` : undefined,
                  }}
                />
                <span
                  className="text-[9px] uppercase font-mono hidden sm:block transition-colors"
                  style={{
                    color: isCurrent ? cat.color : isCompleted ? "#555" : "#333",
                  }}
                >
                  {cat.label}
                </span>
              </div>
            </Link>
            {i < CATEGORIES.length - 1 && (
              <div
                className="w-6 sm:w-10 h-px"
                style={{
                  background: isCompleted ? "#333" : "#1a1a1a",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
