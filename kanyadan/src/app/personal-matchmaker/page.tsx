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
    <div className="min-h-screen bg-[#FFFDF9] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-[#7A5E54] mb-6">
          <Link href="/" className="hover:text-[#8B1E3F] transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#8B1E3F] font-semibold">Aashirwaad Personal Matchmaker</span>
        </div>

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-white border border-[#E2CEB8] text-[#8B1E3F] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <HeartHandshake className="w-4 h-4" />
            <span>Human-Assisted Matchmaking Desk</span>
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#2B1B17] tracking-tight">
            Speak to a Matchmaking Expert
          </h1>
          <p className="text-[#5C433B] text-sm sm:text-base mt-3 leading-relaxed">
            Prefer talking to a real person before registering? Request a confidential consultation with an Aashirwaad Relationship Manager who understands your family&apos;s values and manually shortlists compatible matches.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Consultation Form */}
          <div className="lg:col-span-7">
            {receipt ? (
              <div className="bg-white border border-[#8B1E3F]/40 rounded-3xl p-8 text-center shadow-2xl space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#8B1E3F]/10 text-[#8B1E3F] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h2 className="font-cinzel text-2xl font-bold text-[#2B1B17]">
                  Consultation Request Confirmed
                </h2>
                <p className="text-sm text-[#5C433B]">
                  Thank you, <strong>{receipt.fullName}</strong>. Our Senior Matchmaking Executive will call you on{" "}
                  <strong className="text-[#8B1E3F]">{receipt.phone}</strong> during{" "}
                  <strong>{receipt.preferredTime}</strong>.
                </p>
                <div className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#7A5E54]">Reference ID:</span>
                    <span className="font-mono font-bold text-[#8B1E3F]">{receipt.consultId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A5E54]">City:</span>
                    <span className="font-semibold text-white">{receipt.city}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#7A5E54]">Response SLA:</span>
                    <span className="font-semibold text-white">Within 24 Business Hours</span>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <Link href="/plans" className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold px-6 py-2.5 rounded-full text-xs transition">
                    Explore Membership Plans
                  </Link>
                  <Link href="/matches" className="border border-[#E2CEB8] text-[#2B1B17] hover:text-white px-6 py-2.5 rounded-full text-xs font-semibold transition">
                    Browse Matches
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-[#DFCBB5] rounded-3xl p-6 sm:p-8 shadow-xl space-y-5"
              >
                <div className="flex items-center justify-between border-b border-[#E8D7C3] pb-3">
                  <h2 className="text-base font-bold text-[#2B1B17] flex items-center gap-2">
                    <PhoneCall className="w-4 h-4 text-[#8B1E3F]" />
                    <span>Request a Private Callback</span>
                  </h2>
                  <span className="text-[11px] text-[#8B1E3F] font-semibold">100% Confidential</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#2B1B17] mb-1">I am inquiring as *</label>
                    <select
                      value={formData.callerRole}
                      onChange={(e) => setFormData({ ...formData, callerRole: e.target.value })}
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    >
                      <option value="Parent / Guardian">Parent / Guardian</option>
                      <option value="Bride (Self)">Bride (Self)</option>
                      <option value="Groom (Self)">Groom (Self)</option>
                      <option value="Sibling / Family Member">Sibling / Family Member</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2B1B17] mb-1">Seeking a Match For *</label>
                    <select
                      value={formData.lookingFor}
                      onChange={(e) => setFormData({ ...formData, lookingFor: e.target.value })}
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    >
                      <option value="Bride">Looking for a Bride</option>
                      <option value="Groom">Looking for a Groom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2B1B17] mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2B1B17] mb-1">Mobile Number (WhatsApp) *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, "") })}
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2B1B17] mb-1">City / Region</label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#2B1B17] mb-1">Preferred Callback Slot</label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    >
                      <option value="Morning (10 AM – 1 PM)">Morning (10 AM – 1 PM)</option>
                      <option value="Afternoon (2 PM – 5 PM)">Afternoon (2 PM – 5 PM)</option>
                      <option value="Evening (5 PM – 8 PM)">Evening (5 PM – 8 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    Brief Expectations (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Share preferred age range, education, profession, city, or family values..."
                    value={formData.expectations}
                    onChange={(e) => setFormData({ ...formData, expectations: e.target.value })}
                    className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                  />
                </div>

                <button
                  type="submit"
                  className="smooth-btn w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition"
                >
                  <Send className="w-4 h-4" />
                  <span>Schedule Matchmaking Expert Call</span>
                </button>

                <div className="flex items-center justify-between text-[11px] text-[#7A5E54] pt-1">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#8B1E3F]" />
                    Support Hours: Mon–Sat, 10 AM – 7 PM IST
                  </span>
                  <a href="tel:+918368595223" className="text-[#8B1E3F] font-bold hover:underline">
                    Or Call +91 83685 95223
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right: How Our Human Matchmaking Process Works */}
          <div className="lg:col-span-5 bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-7 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8B1E3F] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our 6-Step Assisted Process</span>
              </div>
              <h3 className="font-cinzel text-xl font-bold text-[#2B1B17]">
                Technology + Human Care
              </h3>
            </div>

            <div className="space-y-3.5">
              {HUMAN_WORKFLOW_STEPS.map((st) => (
                <div key={st.num} className="flex items-start gap-3 bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-3.5">
                  <span className="font-cinzel text-sm font-black text-[#8B1E3F] shrink-0 mt-0.5">
                    {st.num}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-white">{st.title}</div>
                    <p className="text-[11px] text-[#7A5E54] mt-0.5 leading-relaxed">{st.desc}</p>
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
