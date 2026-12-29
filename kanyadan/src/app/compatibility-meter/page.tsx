"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Gauge,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Lock,
  Eye,
  Sparkles,
  Info,
  HeartHandshake,
} from "lucide-react";
import {
  COMPATIBILITY_DIMENSIONS,
  RESPONSE_OPTIONS,
  computeCompatibilityResult,
  CompatibilityResult,
} from "@/lib/compatibility-data";

export default function CompatibilityMeterPage() {
  const [sectionIdx, setSectionIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [visibility, setVisibility] = useState<"private" | "overall" | "detailed">("private");
  const [started, setStarted] = useState(false);

  // Load saved draft or completed result
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem("aashirwaad_compat_draft");
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed && typeof parsed === "object") setAnswers(parsed);
      }
      const savedResult = localStorage.getItem("aashirwaad_compat_result");
      if (savedResult) {
        const res = JSON.parse(savedResult) as CompatibilityResult;
        setResult(res);
        setVisibility(res.visibility || "private");
      }
    } catch {}
  }, []);

  const totalAnswered = Object.keys(answers).length;
  const currentDimension = COMPATIBILITY_DIMENSIONS[sectionIdx];
  const sectionComplete = currentDimension.questions.every((q) => answers[q.id] !== undefined);

  const handleSelect = (qId: number, val: number) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    try {
      localStorage.setItem("aashirwaad_compat_draft", JSON.stringify(next));
    } catch {}
  };

  const handleFinish = () => {
    const computed = computeCompatibilityResult(answers, visibility);
    setResult(computed);
    try {
      localStorage.setItem("aashirwaad_compat_result", JSON.stringify(computed));
    } catch {}
  };

  const handleVisibilityChange = (v: "private" | "overall" | "detailed") => {
    setVisibility(v);
    if (result) {
      const updated = { ...result, visibility: v };
      setResult(updated);
      try {
        localStorage.setItem("aashirwaad_compat_result", JSON.stringify(updated));
      } catch {}
    }
  };

  const handleRetake = () => {
    setResult(null);
    setAnswers({});
    setSectionIdx(0);
    setStarted(true);
    try {
      localStorage.removeItem("aashirwaad_compat_draft");
      localStorage.removeItem("aashirwaad_compat_result");
    } catch {}
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Visual Hero Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8D7C3] shadow-sm">
          <img
            src="/aashirwaad-matrimony/cat-simple.jpg"
            alt="Aashirwaad Compatibility Meter"
            className="w-full h-52 sm:h-64 object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/92 via-[#5E142B]/55 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <span className="inline-flex items-center gap-1.5 w-fit bg-white/95 text-[#8B1E3F] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
              <Gauge className="w-3.5 h-3.5 text-[#C59B27]" />
              50 Questions • 10 Dimensions • 100 Points
            </span>
            <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold">
              AASHIRWAAD COMPATIBILITY METER
            </h1>
            <p className="text-xs sm:text-sm text-[#F5D68E] font-semibold mt-1">
              Because finding a match begins with understanding yourself.
            </p>
          </div>
        </div>

        {/* RESULTS DASHBOARD */}
        {result ? (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#8B1E3F] to-[#65132C] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F5D68E]">
                  Your Relationship Readiness Score ({result.version})
                </span>
                <h2 className="font-cinzel text-4xl sm:text-5xl font-black">
                  {result.overallScore}
                  <span className="text-xl text-white/75">/100</span>
                </h2>
                <p className="text-sm font-bold text-[#F5D68E]">{result.interpretation}</p>
                <p className="text-[11px] text-white/80">Completed on {result.completedAt}</p>
              </div>
              <button
                type="button"
                onClick={handleRetake}
                className="bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-center"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Assessment
              </button>
            </div>

            {/* 10 Dimensions Breakdown */}
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 space-y-4">
              <h3 className="font-cinzel text-xl font-bold text-[#8B1E3F]">
                10-Dimension Breakdown
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.dimensions.map((d) => (
                  <div key={d.key} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#2B1B17]">{d.title}</span>
                      <span className="font-extrabold text-[#8B1E3F] shrink-0">
                        {d.weightedPoints}/{d.weight} ({d.bandLabel})
                      </span>
                    </div>
                    <div className="h-2 bg-[#F1E2D0] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#8B1E3F] rounded-full"
                        style={{ width: `${d.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3 Public Profile Visibility Choices (PDF Section 8) */}
            <div className="bg-[#F9F2E8] border border-[#C59B27]/50 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#8B1E3F]">
                <Eye className="w-5 h-5" />
                <h3 className="font-cinzel text-lg font-bold">
                  Public Profile Display Preference (Your Choice)
                </h3>
              </div>
              <p className="text-xs text-[#5C433B]">
                Your individual answers are <strong>never</strong> shown publicly. Choose how your score appears on your profile:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: "overall", title: "Option 1: Overall Score Only", desc: "Display only your /100 score." },
                  { id: "detailed", title: "Option 2: Score + Indicators", desc: "Display overall score & dimension bands." },
                  { id: "private", title: "Option 3: Keep Private", desc: "Visible only to you for self-reflection." },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleVisibilityChange(opt.id as any)}
                    className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer ${
                      visibility === opt.id
                        ? "bg-[#8B1E3F] text-white border-[#8B1E3F]"
                        : "bg-white text-[#2B1B17] border-[#E8D7C3] hover:border-[#8B1E3F]"
                    }`}
                  >
                    <div className="text-xs font-extrabold">{opt.title}</div>
                    <div className={`text-[11px] mt-0.5 ${visibility === opt.id ? "text-white/85" : "text-[#5C433B]"}`}>
                      {opt.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Stage 2: Illustrative Couple Compatibility Report Preview */}
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#8B1E3F]">
                <HeartHandshake className="w-5 h-5" />
                <h3 className="font-cinzel text-lg font-bold">
                  Stage 2: Mutual-Consent Couple Compatibility Report
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                When both you and a prospective match complete the Compatibility Meter and independently grant consent, Aashirwaad compares your responses dimension-by-dimension to highlight <strong>Areas of Strong Agreement</strong>, <strong>Complementary Preferences</strong>, and <strong>Topics Worth Discussing Together</strong>.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/account" className="bg-[#8B1E3F] text-white font-bold px-5 py-2.5 rounded-xl text-xs">
                  View on My Account Dashboard
                </Link>
                <Link href="/newsroom" className="border border-[#8B1E3F]/35 text-[#8B1E3F] font-bold px-5 py-2.5 rounded-xl text-xs">
                  Explore Editor&apos;s Specials
                </Link>
              </div>
            </div>
          </div>
        ) : !started ? (
          /* INTRO SCREEN (PDF Section 12) */
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 text-center max-w-2xl mx-auto">
              <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#8B1E3F]">
                A Better Understanding of Yourself. A Better Beginning Together.
              </h2>
              <p className="text-sm text-[#5C433B] leading-relaxed">
                Explore your relationship attitudes, reflect on your expectations, and discover the areas that matter to you in a life partnership. Choose the response that most honestly reflects your current attitude — there are no perfect answers.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center text-xs">
              {COMPATIBILITY_DIMENSIONS.map((d) => (
                <div key={d.key} className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-xl p-2.5">
                  <div className="font-extrabold text-[#8B1E3F]">{d.weight}%</div>
                  <div className="text-[11px] font-semibold text-[#2B1B17] mt-0.5 leading-tight">{d.shortTitle}</div>
                </div>
              ))}
            </div>

            <div className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex items-start gap-2.5 text-xs text-[#5C433B]">
              <Info className="w-4 h-4 text-[#8B1E3F] shrink-0 mt-0.5" />
              <p>
                <strong>Educational Self-Assessment Notice:</strong> This is a structured self-reflection tool — not a clinical psychological test or prediction of marital success. Your progress auto-saves, and your raw answers remain strictly private.
              </p>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold px-8 py-3.5 rounded-full text-sm shadow-md inline-flex items-center gap-2 cursor-pointer transition"
              >
                <Sparkles className="w-4 h-4 text-[#F5D68E]" />
                <span>
                  {totalAnswered > 0
                    ? `Resume Compatibility Test (${totalAnswered}/50 Completed)`
                    : "Start 50-Question Compatibility Test"}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* INTERACTIVE 50-QUESTION STEP-BY-STEP QUESTIONNAIRE */
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
            {/* Progress Header */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="text-[#8B1E3F]">
                  {currentDimension.code} of 10 • {currentDimension.title} ({currentDimension.weight}%)
                </span>
                <span className="text-[#5C433B]">
                  {totalAnswered} / 50 Questions Answered (Auto-Saved)
                </span>
              </div>
              <div className="h-2.5 bg-[#F9F2E8] rounded-full overflow-hidden border border-[#E8D7C3]">
                <div
                  className="h-full bg-[#8B1E3F] transition-all duration-300"
                  style={{ width: `${(totalAnswered / 50) * 100}%` }}
                />
              </div>
            </div>

            {/* 5 Questions in Current Dimension */}
            <div className="space-y-5">
              {currentDimension.questions.map((q) => (
                <div key={q.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 sm:p-5 space-y-3">
                  <p className="text-sm font-bold text-[#2B1B17]">
                    <span className="text-[#8B1E3F] mr-1.5">Q{q.id}.</span>
                    {q.text}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {RESPONSE_OPTIONS.map((opt) => {
                      const active = answers[q.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelect(q.id, opt.value)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                            active
                              ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-xs"
                              : "bg-white text-[#5C433B] border-[#DFCBB5] hover:border-[#8B1E3F]"
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#F0E4D6]">
              <button
                type="button"
                disabled={sectionIdx === 0}
                onClick={() => setSectionIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 border border-[#DFCBB5] disabled:opacity-40 text-[#2B1B17] font-bold px-4 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous Section
              </button>

              {sectionIdx < COMPATIBILITY_DIMENSIONS.length - 1 ? (
                <button
                  type="button"
                  disabled={!sectionComplete}
                  onClick={() => setSectionIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 bg-[#8B1E3F] hover:bg-[#6E1530] disabled:opacity-45 text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer transition"
                >
                  <span>Next Section ({COMPATIBILITY_DIMENSIONS[sectionIdx + 1].code})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={totalAnswered < 50}
                  onClick={handleFinish}
                  className="inline-flex items-center gap-1.5 bg-[#C59B27] hover:bg-[#B2891E] disabled:opacity-45 text-[#2B1B17] font-extrabold px-6 py-2.5 rounded-xl text-xs cursor-pointer transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Calculate My Compatibility Score</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
