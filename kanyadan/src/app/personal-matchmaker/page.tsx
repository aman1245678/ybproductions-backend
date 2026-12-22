"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PhoneCall,
  ShieldCheck,
  Users,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Clock,
  HeartHandshake,
  Send,
} from "lucide-react";
import confetti from "canvas-confetti";

const HUMAN_WORKFLOW_STEPS = [
  { num: "01", title: "Profile Registration", desc: "Create a complete self or family-assisted profile with preferences." },
  { num: "02", title: "Screening & Verification", desc: "Our verification desk checks mobile, identity, and authenticity." },
  { num: "03", title: "Compatibility Shortlist", desc: "Technology + human matchmakers identify genuinely aligned profiles." },
  { num: "04", title: "Permission-Based Contact", desc: "Families are contacted only with prior consent — zero spam." },
  { num: "05", title: "Mutual Introductions", desc: "Contact details or video/in-person meetings are arranged after mutual agreement." },
  { num: "06", title: "Ongoing Follow-Up", desc: "Your dedicated relationship manager supports both families through decisions." },
];

export default function PersonalMatchmakerPage() {
  const [formData, setFormData] = useState({
    callerRole: "Parent / Guardian",
    fullName: "",
    phone: "",
    city: "Delhi NCR",
    preferredTime: "Morning (10 AM – 1 PM)",
    lookingFor: "Bride",
    expectations: "",
  });
  const [receipt, setReceipt] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const record = {
      consultId: `AM-EXP-${Math.floor(100000 + Math.random() * 900000)}`,
      ...formData,
      createdAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };
    try {
      const existing = JSON.parse(localStorage.getItem("aashirwaad_matchmaker_requests") || "[]");
      existing.unshift(record);
      localStorage.setItem("aashirwaad_matchmaker_requests", JSON.stringify(existing));
    } catch {}
    setReceipt(record);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="min-h-screen bg-[#1A0202] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-stone-400 mb-6">
          <Link href="/" className="hover:text-[#FF8917] transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#FF8917] font-semibold">Aashirwaad Personal Matchmaker</span>
        </div>

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-[#250606] border border-[#FF8917]/40 text-[#FF8917] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <HeartHandshake className="w-4 h-4" />
            <span>Human-Assisted Matchmaking Desk</span>
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Speak to a Matchmaking Expert
          </h1>
          <p className="text-stone-300 text-sm sm:text-base mt-3 leading-relaxed">
            Prefer talking to a real person before registering? Request a confidential consultation with an Aashirwaad Relationship Manager who understands your family&apos;s values and manually shortlists compatible matches.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Consultation Form */}
          <div className="lg:col-span-7">
            {receipt ? (
              <div className="bg-[#250606] border border-[#FF8917]/50 rounded-3xl p-8 text-center shadow-2xl space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FF8917]/20 text-[#FF8917] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="font-cinzel text-2xl font-bold text-white">
                  Consultation Request Confirmed
                </h2>
                <p className="text-sm text-stone-300">
                  Thank you, <strong>{receipt.fullName}</strong>. Our Senior Matchmaking Executive will call you on{" "}
                  <strong className="text-[#FF8917]">{receipt.phone}</strong> during{" "}
                  <strong>{receipt.preferredTime}</strong>.
                </p>
                <div className="bg-[#1A0202] border border-[#FF8917]/30 rounded-2xl p-4 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Reference ID:</span>
                    <span className="font-mono font-bold text-[#FF8917]">{receipt.consultId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">City:</span>
                    <span className="font-semibold text-white">{receipt.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Response SLA:</span>
                    <span className="font-semibold text-white">Within 24 Business Hours</span>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Link href="/plans" className="bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold px-6 py-2.5 rounded-full text-xs transition">
                    Explore Membership Plans
                  </Link>
                  <Link href="/matches" className="border border-[#FF8917]/40 text-stone-200 hover:text-white px-6 py-2.5 rounded-full text-xs font-semibold transition">
                    Browse Matches
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#250606] border border-[#FF8917]/35 rounded-3xl p-6 sm:p-8 shadow-xl space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#FF8917]/20 pb-3">
                  <h2 className="text-base font-bold text-white flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-[#FF8917]" />
                    <span>Request a Private Callback</span>
                  </h2>
                  <span className="text-[11px] text-[#FF8917] font-semibold">100% Confidential</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">I am inquiring as *</label>
                    <select
                      value={formData.callerRole}
                      onChange={(e) => setFormData({ ...formData, callerRole: e.target.value })}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    >
                      <option value="Parent / Guardian">Parent / Guardian</option>
                      <option value="Bride (Self)">Bride (Self)</option>
                      <option value="Groom (Self)">Groom (Self)</option>
                      <option value="Sibling / Family Member">Sibling / Family Member</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">Seeking a Match For *</label>
                    <select
                      value={formData.lookingFor}
                      onChange={(e) => setFormData({ ...formData, lookingFor: e.target.value })}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    >
                      <option value="Bride">Looking for a Bride</option>
                      <option value="Groom">Looking for a Groom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">Mobile Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">City / Region</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">Preferred Callback Slot</label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    >
                      <option value="Morning (10 AM – 1 PM)">Morning (10 AM – 1 PM)</option>
                      <option value="Afternoon (2 PM – 5 PM)">Afternoon (2 PM – 5 PM)</option>
                      <option value="Evening (5 PM – 8 PM)">Evening (5 PM – 8 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-200 mb-1">
                    Brief Expectations (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share preferred age range, education, profession, city, or family values..."
                    value={formData.expectations}
                    onChange={(e) => setFormData({ ...formData, expectations: e.target.value })}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                  />
                </div>

                <button
                  type="submit"
                  className="smooth-btn w-full bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Schedule Matchmaking Expert Call</span>
                </button>

                <div className="flex items-center justify-between text-[11px] text-stone-400 pt-1">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#FF8917]" />
                    Support Hours: Mon–Sat, 10 AM – 7 PM IST
                  </span>
                  <a href="tel:+918368595223" className="text-[#FF8917] font-bold hover:underline">
                    Or Call +91 83685 95223
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: How Our Human Matchmaking Process Works */}
          <div className="lg:col-span-5 bg-[#250606] border border-[#FF8917]/30 rounded-3xl p-6 sm:p-7 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF8917] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our 6-Step Assisted Process</span>
              </div>
              <h3 className="font-cinzel text-xl font-bold text-white">
                Technology + Human Care
              </h3>
            </div>

            <div className="space-y-3.5">
              {HUMAN_WORKFLOW_STEPS.map((st) => (
                <div key={st.num} className="flex items-start gap-3 bg-[#1A0202]/70 border border-[#FF8917]/20 rounded-2xl p-3.5">
                  <span className="font-cinzel text-sm font-black text-[#FF8917] shrink-0 mt-0.5">
                    {st.num}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-white">{st.title}</div>
                    <p className="text-[11px] text-stone-400 mt-0.5 leading-relaxed">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
