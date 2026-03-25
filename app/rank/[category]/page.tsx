"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategoryBySlug, getNextCategory, CATEGORY_ORDER } from "@/lib/categories";
import { saveCategory, loadCategory, getCompletedCategories } from "@/lib/store";
import { calcPercentile, calcPercentileInverted } from "@/lib/percentile";
import { SEED_DATA } from "@/lib/seedData";
import PercentileDisplay from "@/components/PercentileDisplay";
import NavProgress from "@/components/NavProgress";

// Field-level percentile for live preview
function getFieldPercentile(key: string, value: number): number | null {
  const seedMap: Record<string, { mean: number; sd: number; inverted?: boolean }> = {
    height: SEED_DATA.height,
    weight: SEED_DATA.weight,
    bodyFat: { ...SEED_DATA.bodyFat, inverted: true },
    salary: SEED_DATA.salary,
    netWorth: SEED_DATA.netWorth,
    bench: SEED_DATA.bench,
    squat: SEED_DATA.squat,
    deadlift: SEED_DATA.deadlift,
    pullups: SEED_DATA.pullups,
    igFollowers: SEED_DATA.igFollowers,
    tiktokFollowers: SEED_DATA.tiktokFollowers,
    xFollowers: SEED_DATA.xFollowers,
  };
  const seed = seedMap[key];
  if (!seed || isNaN(value)) return null;
  if (seed.inverted) return calcPercentileInverted(value, seed.mean, seed.sd);
  return calcPercentile(value, seed.mean, seed.sd);
}

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.category as string;
  const category = getCategoryBySlug(slug);

  const [values, setValues] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!category) return;
    const saved = loadCategory(slug);
    if (saved) {
      const asStrings: Record<string, string> = {};
      for (const [k, v] of Object.entries(saved)) {
        asStrings[k] = String(v);
      }
      setValues(asStrings);
    }
    setCompleted(getCompletedCategories());
  }, [slug, category]);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#ff2d2d] font-mono text-lg mb-4">Category not found.</p>
          <Link href="/" className="text-[#00d4ff] text-sm font-mono hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    );
  }

  const nextSlug = getNextCategory(slug);
  const isLast = !nextSlug;

  const handleChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed: Record<string, number> = {};
    for (const field of category.fields) {
      const val = parseFloat(values[field.key] ?? "");
      if (!isNaN(val)) parsed[field.key] = val;
    }
    saveCategory(slug, parsed);
    setSubmitted(true);
    const newCompleted = getCompletedCategories();
    setCompleted(newCompleted);

    setTimeout(() => {
      if (isLast) {
        router.push("/result");
      } else {
        router.push(`/rank/${nextSlug}`);
      }
    }, 400);
  };

  const categoryIndex = CATEGORY_ORDER.indexOf(slug);

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10 relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: `linear-gradient(to right, transparent, ${category.color}, transparent)` }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full opacity-5 blur-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle, ${category.color}, transparent)` }}
        aria-hidden="true"
      />

      <div className="w-full max-w-lg">
        {/* Back link */}
        <Link
          href="/"
          className="text-[#444] hover:text-[#888] text-xs font-mono uppercase tracking-widest transition-colors mb-6 inline-block"
        >
          ← RANKMOG
        </Link>

        {/* Progress */}
        <NavProgress currentSlug={slug} completedSlugs={completed} />

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">{category.icon}</span>
            <div>
              <div
                className="text-[10px] font-mono uppercase tracking-widest mb-1"
                style={{ color: category.color }}
              >
                CATEGORY {categoryIndex + 1} / {CATEGORY_ORDER.length}
              </div>
              <h1
                className="text-3xl font-black uppercase tracking-tight"
                style={{ fontFamily: "var(--font-geist-mono)" }}
              >
                {category.label}
              </h1>
            </div>
          </div>
          <p className="text-[#555] text-sm">{category.description}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {category.fields.map((field) => {
            const val = parseFloat(values[field.key] ?? "");
            const percentile = !isNaN(val) ? getFieldPercentile(field.key, val) : null;

            return (
              <div key={field.key} className="flex flex-col gap-3">
                <label className="text-xs font-bold uppercase tracking-widest text-[#888] font-mono">
                  {field.label}
                  <span className="ml-2 text-[#333]">({field.unit})</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={values[field.key] ?? ""}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    min={field.min}
                    max={field.max}
                    step={field.step ?? 1}
                    className="w-full px-4 py-3 text-lg font-mono text-white border outline-none transition-all duration-200 focus:border-opacity-100"
                    style={{
                      background: "#1a1a1a",
                      border: `1px solid ${percentile !== null ? category.color + "66" : "#222"}`,
                      boxShadow: percentile !== null ? `0 0 12px ${category.color}22` : undefined,
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = category.color;
                    }}
                    onBlur={(e) => {
                      const v = parseFloat(e.target.value);
                      e.target.style.borderColor =
                        !isNaN(v) ? category.color + "66" : "#222";
                    }}
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#333] text-xs font-mono pointer-events-none">
                    {field.unit}
                  </span>
                </div>

                {/* Live percentile */}
                {percentile !== null && (
                  <div
                    className="px-4 py-3 border border-[#1a1a1a]"
                    style={{ background: "#0d0d0d" }}
                  >
                    <PercentileDisplay percentile={percentile} label={`Your ${field.label} Percentile`} size="sm" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitted}
            className="w-full py-4 font-black text-sm uppercase tracking-[0.3em] text-black transition-all duration-200 hover:brightness-110 disabled:opacity-50 mt-2"
            style={{
              background: submitted
                ? "#333"
                : `linear-gradient(135deg, ${category.color}, ${category.color}aa)`,
              boxShadow: submitted ? undefined : `0 0 20px ${category.color}44`,
            }}
          >
            {submitted ? "SAVED ✓" : isLast ? "SEE RESULTS →" : `NEXT: ${getNextLabel(nextSlug)} →`}
          </button>
        </form>

        {/* Skip / results link */}
        <div className="flex items-center justify-between mt-6">
          {nextSlug && (
            <button
              onClick={() => router.push(`/rank/${nextSlug}`)}
              className="text-[#333] hover:text-[#555] text-xs font-mono uppercase tracking-widest transition-colors"
            >
              Skip →
            </button>
          )}
          <Link
            href="/result"
            className="text-[#333] hover:text-[#555] text-xs font-mono uppercase tracking-widest transition-colors ml-auto"
          >
            View Results →
          </Link>
        </div>
      </div>
    </div>
  );
}

function getNextLabel(nextSlug: string | null): string {
  if (!nextSlug) return "";
  const cat = getCategoryBySlug(nextSlug);
  return cat?.label ?? nextSlug;
}
