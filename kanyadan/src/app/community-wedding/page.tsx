"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Users,
  Heart,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Send,
  Calendar,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function CommunityWeddingPage() {
  const [formData, setFormData] = useState({
    applicantType: "COUPLE_READY",
    fullName: "",
    partnerName: "",
    parentName: "",
    phone: "",
    city: "Delhi NCR",
    preferredMonth: "February 2027",
    familyGuestCount: "4 - 10 Close Family Members",
    sharedBudgetComfort: "₹50,000 – ₹1,00,000 (Shared Cost)",
    notes: "",
  });

  const [submitted, setSubmitted] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const receipt = {
      regId: `AW-CW-${Math.floor(100000 + Math.random() * 900000)}`,
      ...formData,
      createdAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("aashirwaad_community_weddings") || "[]"
      );
      existing.unshift(receipt);
      localStorage.setItem(
        "aashirwaad_community_weddings",
        JSON.stringify(existing)
      );
    } catch {}

    setSubmitted(receipt);
    confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="min-h-screen bg-[#1A0202] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-stone-400 mb-6">
          <Link href="/" className="hover:text-[#FF8917] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            href="/matches?zone=community-wedding"
            className="hover:text-[#FF8917] transition"
          >
            Community Wedding Zone
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#FF8917] font-semibold">
            Register for Community Wedding
          </span>
        </div>

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#250606] border border-[#FF8917]/40 text-[#FF8917] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Users className="w-4 h-4" />
            <span>Community Wedding (Samuhik Vivah) Initiative</span>
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Register for Community Wedding
          </h1>
          <p className="text-stone-300 text-sm sm:text-base mt-2.5 leading-relaxed">
            A dignified, budget-friendly group wedding celebration for <strong>15–20 couples</strong> along with their parents and close family members. Venue, catering, Vedic pandit, decor, and hospitality are arranged together by Aashirwaad Weddings and costs are shared transparently among participating families.
          </p>
        </div>

        {/* 3 Key Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="bg-[#250606] border border-[#FF8917]/30 rounded-2xl p-5">
            <Heart className="w-6 h-6 text-[#FF8917] mb-2.5" />
            <h3 className="text-sm font-bold text-white">
              Intimate &amp; Dignified
            </h3>
            <p className="text-xs text-stone-300 mt-1 leading-relaxed">
              Ideal for brides, grooms, parents, and close relatives who prefer a graceful ceremony without unnecessary financial burden.
            </p>
          </div>
          <div className="bg-[#250606] border border-[#FF8917]/30 rounded-2xl p-5">
            <Users className="w-6 h-6 text-[#FF8917] mb-2.5" />
            <h3 className="text-sm font-bold text-white">
              15–20 Couples Shared Cost
            </h3>
            <p className="text-xs text-stone-300 mt-1 leading-relaxed">
              By organizing 15–20 weddings together, premium banquet hall, pure catering, decor, and rituals become affordable for everyone.
            </p>
          </div>
          <div className="bg-[#250606] border border-[#FF8917]/30 rounded-2xl p-5">
            <ShieldCheck className="w-6 h-6 text-[#FF8917] mb-2.5" />
            <h3 className="text-sm font-bold text-white">
              Complete End-to-End Setup
            </h3>
            <p className="text-xs text-stone-300 mt-1 leading-relaxed">
              We arrange the venue, pure veg catering, individual mandaps, pandit/priests, photography highlights, and family seating.
            </p>
          </div>
        </div>

        {submitted ? (
          <div className="bg-[#250606] border border-[#FF8917]/50 rounded-3xl p-8 max-w-2xl mx-auto text-center shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#FF8917]/20 text-[#FF8917] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-white">
              Community Wedding Registration Received!
            </h2>
            <p className="text-sm text-stone-300 mt-2 mb-6">
              Thank you, <strong>{submitted.fullName}</strong>. Our Community Wedding coordinator will call you on{" "}
              <strong>{submitted.phone}</strong> with the upcoming group ceremony date and shared-cost breakdown.
            </p>
            <div className="bg-[#1A0202] border border-[#FF8917]/25 rounded-2xl p-4 text-left text-xs space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="text-stone-400">Registration ID:</span>
                <span className="font-mono font-bold text-[#FF8917]">
                  {submitted.regId}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">City &amp; Preferred Month:</span>
                <span className="font-semibold text-white">
                  {submitted.city} • {submitted.preferredMonth}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Close Family Guests:</span>
                <span className="font-semibold text-white">
                  {submitted.familyGuestCount}
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/matches?zone=community-wedding"
                className="bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold px-6 py-2.5 rounded-full text-xs transition"
              >
                Explore Community Wedding Zone Matches
              </Link>
              <Link
                href="/"
                className="border border-[#FF8917]/40 text-stone-200 hover:text-white px-6 py-2.5 rounded-full text-xs font-semibold transition"
              >
                Return Home
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#250606] border border-[#FF8917]/35 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5 max-w-3xl mx-auto"
          >
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#FF8917] mb-2">
                1. Registration Type *
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    id: "COUPLE_READY",
                    label: "We are a Couple (Match Already Finalized)",
                    desc: "Want to join the next Community Wedding ceremony",
                  },
                  {
                    id: "SEEKING_MATCH_CW",
                    label: "Seeking a Match for Community Wedding",
                    desc: "Join Community Wedding Zone & find a compatible partner",
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                      formData.applicantType === opt.id
                        ? "bg-[#FF8917]/15 border-[#FF8917] text-white"
                        : "bg-[#1A0202] border-[#FF8917]/25 text-stone-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="applicantType"
                      value={opt.id}
                      checked={formData.applicantType === opt.id}
                      onChange={(e) =>
                        setFormData({ ...formData, applicantType: e.target.value })
                      }
                      className="mt-1 accent-[#FF8917]"
                    />
                    <div>
                      <div className="text-xs font-bold">{opt.label}</div>
                      <div className="text-[11px] text-stone-400">{opt.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Bride / Groom Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Partner Name (if already finalized)
                </label>
                <input
                  type="text"
                  placeholder="Optional"
                  value={formData.partnerName}
                  onChange={(e) =>
                    setFormData({ ...formData, partnerName: e.target.value })
                  }
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Parent / Guardian Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Father / Mother name"
                  value={formData.parentName}
                  onChange={(e) =>
                    setFormData({ ...formData, parentName: e.target.value })
                  }
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Mobile Number (WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  City / Region
                </label>
                <select
                  value={formData.city}
                  onChange={(e) =>
                    setFormData({ ...formData, city: e.target.value })
                  }
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                >
                  <option value="Delhi NCR">Delhi NCR</option>
                  <option value="Patna / Bihar">Patna / Bihar</option>
                  <option value="Lucknow / UP">Lucknow / UP</option>
                  <option value="Jaipur / Rajasthan">Jaipur / Rajasthan</option>
                  <option value="Chandigarh / Punjab">Chandigarh / Punjab</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Preferred Month
                </label>
                <select
                  value={formData.preferredMonth}
                  onChange={(e) =>
                    setFormData({ ...formData, preferredMonth: e.target.value })
                  }
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                >
                  <option value="January 2027">January 2027</option>
                  <option value="February 2027">February 2027</option>
                  <option value="April 2027">April 2027</option>
                  <option value="May 2027">May 2027</option>
                  <option value="November 2027">November 2027</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Close Family Guests
                </label>
                <select
                  value={formData.familyGuestCount}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      familyGuestCount: e.target.value,
                    })
                  }
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                >
                  <option value="Couple + Parents Only (4-6)">
                    Couple + Parents Only (4–6)
                  </option>
                  <option value="4 - 10 Close Family Members">
                    4 – 10 Close Family Members
                  </option>
                  <option value="10 - 20 Close Relatives">
                    10 – 20 Close Relatives
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-200 mb-1">
                Additional Notes (Ritual preferences / community requirements)
              </label>
              <textarea
                rows={3}
                placeholder="Share any specific ceremony or dietary requirements..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              />
            </div>

            <button
              type="submit"
              className="smooth-btn w-full bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition"
            >
              <Send className="w-4 h-4" />
              <span>Register for Community Wedding</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
