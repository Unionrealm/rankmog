"use client";

import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00d4ff 1px, transparent 1px), linear-gradient(90deg, #00d4ff 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
        aria-hidden="true"
      />

      {/* Glow orb */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, #00d4ff, transparent)" }}
        aria-hidden="true"
      />

      {/* Logo */}
      <div className="relative mb-4 text-center">
        <h1
          className="glitch text-7xl sm:text-8xl md:text-9xl font-black uppercase tracking-tighter text-white"
          data-text="RANKMOG"
          style={{ fontFamily: "var(--font-geist-mono)" }}
        >
          RANKMOG
        </h1>
        <div
          className="absolute -bottom-1 left-0 right-0 h-px"
          style={{ background: "linear-gradient(to right, transparent, #00d4ff, transparent)" }}
        />
      </div>

      {/* Tagline */}
      <p
        className="text-[#888] text-sm sm:text-base uppercase tracking-[0.3em] mb-2"
        style={{ fontFamily: "var(--font-geist-mono)" }}
      >
        WHERE DO YOU RANK?
      </p>
      <p className="text-[#555] text-xs uppercase tracking-widest mb-12">
        GLOBAL PERCENTILE RANKING — NO COPE
      </p>

      {/* CTA button */}
      <Link
        href="/rank/height"
        className="group relative inline-flex items-center gap-3 px-10 py-4 mb-16 font-black text-sm uppercase tracking-[0.3em] text-black transition-all duration-200 hover:scale-105"
        style={{
          background: "linear-gradient(135deg, #00d4ff, #0099bb)",
          boxShadow: "0 0 30px rgba(0,212,255,0.4), 0 0 60px rgba(0,212,255,0.1)",
        }}
      >
        <span>RANK ME NOW</span>
        <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
      </Link>

      {/* Category cards */}
      <div className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-3 gap-3 mb-12">
        {CATEGORIES.map((cat, i) => (
          <Link
            key={cat.slug}
            href={`/rank/${cat.slug}`}
            className="group relative p-4 border border-[#222] hover:border-[#333] transition-all duration-200 hover:scale-[1.02]"
            style={{ background: "#111111" }}
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: `linear-gradient(135deg, ${cat.color}08, transparent)`,
              }}
            />
            <div className="relative">
              <span className="text-2xl block mb-2">{cat.icon}</span>
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: cat.color }}
              >
                {cat.label}
              </span>
              <div
                className="mt-2 h-px w-8 group-hover:w-full transition-all duration-500"
                style={{ background: cat.color }}
              />
            </div>
            <div className="absolute top-2 right-2 text-[10px] font-mono text-[#333]">
              0{i + 1}
            </div>
          </Link>
        ))}
      </div>

      {/* Extra link */}
      <div className="text-center mb-8">
        <Link
          href="/extra/penile"
          className="text-[#333] hover:text-[#555] text-xs uppercase tracking-widest transition-colors"
          style={{ fontFamily: "var(--font-geist-mono)" }}
        >
          + Extra Rankings →
        </Link>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 left-0 right-0 text-center">
        <p
          className="text-[#222] text-[10px] uppercase tracking-widest"
          style={{ fontFamily: "var(--font-geist-mono)" }}
        >
          RANKMOG.COM — BASED ON GLOBAL STATISTICS
        </p>
      </footer>
    </main>
  );
}
