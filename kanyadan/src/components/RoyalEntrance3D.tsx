"use client";

import { useEffect, useState } from "react";

const SPARKS = [
  { left: "12%", top: "74%", delay: "0.0s", size: 4 },
  { left: "22%", top: "62%", delay: "0.25s", size: 3 },
  { left: "31%", top: "80%", delay: "0.4s", size: 5 },
  { left: "40%", top: "68%", delay: "0.15s", size: 3 },
  { left: "48%", top: "78%", delay: "0.55s", size: 4 },
  { left: "56%", top: "66%", delay: "0.1s", size: 5 },
  { left: "65%", top: "76%", delay: "0.35s", size: 3 },
  { left: "74%", top: "64%", delay: "0.5s", size: 4 },
  { left: "83%", top: "78%", delay: "0.2s", size: 4 },
  { left: "89%", top: "60%", delay: "0.45s", size: 3 },
  { left: "18%", top: "42%", delay: "0.3s", size: 3 },
  { left: "78%", top: "38%", delay: "0.2s", size: 4 },
];

export default function RoyalEntrance3D() {
  const [phase, setPhase] = useState<"enter" | "opening" | "done">("enter");

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("done");
      return;
    }

    const openTimer = setTimeout(() => {
      setPhase("opening");
    }, 1150);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 2350);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isOpening = phase === "opening";

  return (
    <div
      className={`royal-3d-stage fixed inset-0 z-[9999] overflow-hidden select-none ${
        isOpening ? "pointer-events-none" : ""
      }`}
      aria-hidden="true"
    >
      {/* LEFT 3D ROYAL IVORY & GOLD PALACE DOOR */}
      <div
        className={`royal-3d-door-left absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-[#FFFDF9] via-[#FAF1E4] to-[#F3E4D1] border-r border-[#C59B27]/60 shadow-[inset_-24px_0_50px_rgba(139,30,63,0.12)] ${
          isOpening ? "is-open" : ""
        }`}
      >
        <div className="absolute inset-4 sm:inset-7 md:inset-10 border border-[#C59B27]/45 rounded-l-3xl pointer-events-none">
          <div className="absolute inset-2.5 border border-[#8B1E3F]/20 rounded-l-2xl" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-24 sm:w-40 h-48 sm:h-72 border-y border-l border-[#C59B27]/40 rounded-l-full bg-gradient-to-l from-[#C59B27]/10 to-transparent" />
        </div>
        <div className="absolute top-8 left-8 w-2.5 h-2.5 rotate-45 bg-[#8B1E3F]/65 hidden sm:block" />
        <div className="absolute bottom-8 left-8 w-2.5 h-2.5 rotate-45 bg-[#8B1E3F]/65 hidden sm:block" />
      </div>

      {/* RIGHT 3D ROYAL IVORY & GOLD PALACE DOOR */}
      <div
        className={`royal-3d-door-right absolute inset-y-0 right-0 w-1/2 bg-gradient-to-bl from-[#FFFDF9] via-[#FAF1E4] to-[#F3E4D1] border-l border-[#C59B27]/60 shadow-[inset_24px_0_50px_rgba(139,30,63,0.12)] ${
          isOpening ? "is-open" : ""
        }`}
      >
        <div className="absolute inset-4 sm:inset-7 md:inset-10 border border-[#C59B27]/45 rounded-r-3xl pointer-events-none">
          <div className="absolute inset-2.5 border border-[#8B1E3F]/20 rounded-r-2xl" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-24 sm:w-40 h-48 sm:h-72 border-y border-r border-[#C59B27]/40 rounded-r-full bg-gradient-to-r from-[#C59B27]/10 to-transparent" />
        </div>
        <div className="absolute top-8 right-8 w-2.5 h-2.5 rotate-45 bg-[#8B1E3F]/65 hidden sm:block" />
        <div className="absolute bottom-8 right-8 w-2.5 h-2.5 rotate-45 bg-[#8B1E3F]/65 hidden sm:block" />
      </div>

      {/* CENTER CHAMPAGNE GOLD SEAM LIGHT BEAM WHEN DOORS SPLIT */}
      {isOpening && (
        <div className="royal-seam-beam absolute inset-y-0 left-1/2 -translate-x-1/2 w-1.5 bg-gradient-to-b from-transparent via-[#C59B27] to-transparent shadow-[0_0_40px_12px_rgba(197,155,39,0.55)] pointer-events-none" />
      )}

      {/* FLOATING 3D CHAMPAGNE GOLD SPARKS */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isOpening ? "opacity-0" : "opacity-100"
        }`}
      >
        {SPARKS.map((s, idx) => (
          <span
            key={idx}
            className="royal-spark absolute rounded-full bg-[#C59B27] shadow-[0_0_10px_2px_rgba(197,155,39,0.6)]"
            style={{
              left: s.left,
              top: s.top,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>

      {/* CENTER 3D ORBITING MEDALLION & LIGHT ROYAL LOGO */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 transition-all duration-700 ease-out ${
          isOpening ? "opacity-0 scale-125" : "opacity-100 scale-100"
        }`}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="royal-emblem-enter relative flex flex-col items-center justify-center">
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#C59B27]/15 blur-3xl pointer-events-none" />

          <div className="relative w-56 h-56 sm:w-72 sm:h-72 flex items-center justify-center">
            <div className="royal-orbit-ring-1 absolute inset-0 rounded-full border-2 border-[#8B1E3F]/45 shadow-[0_0_24px_rgba(139,30,63,0.18)]" />
            <div className="royal-orbit-ring-2 absolute inset-4 rounded-full border border-dashed border-[#C59B27]/65" />

            <div className="relative z-10 w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-[#FFFDF9] border-2 border-[#C59B27]/70 shadow-[0_12px_40px_rgba(139,30,63,0.18)] flex items-center justify-center p-4 overflow-hidden">
              <img
                src="/aashirwaad-matrimony/logo-royal.svg?v=2"
                alt="AASHIRWAAD Matrimony"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="mt-6 text-center">
            <p className="font-cinzel text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#8B1E3F] font-extrabold">
              Not Just a Match • A Relationship That Matters
            </p>
            <div className="mt-3 mx-auto w-40 sm:w-52 h-[2px] bg-[#8B1E3F]/15 rounded-full overflow-hidden">
              <div className="royal-progress h-full w-full bg-gradient-to-r from-[#8B1E3F] via-[#C59B27] to-[#8B1E3F]" />
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Skip Button */}
      {!isOpening && (
        <button
          type="button"
          onClick={() => setPhase("opening")}
          className="absolute bottom-6 right-6 z-20 text-[11px] font-bold tracking-wider uppercase text-[#8B1E3F] hover:text-white border border-[#8B1E3F]/40 hover:bg-[#8B1E3F] bg-[#FFFDF9]/90 px-3.5 py-1.5 rounded-full transition cursor-pointer shadow-xs"
        >
          Skip →
        </button>
      )}
    </div>
  );
}
