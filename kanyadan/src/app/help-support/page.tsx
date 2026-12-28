"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Briefcase, HeartHandshake, CheckCircle2, Mail, Headphones } from "lucide-react";
import { postMatrimonyApi } from "@/lib/api-client";

function HelpSupportContent() {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<"business" | "matchmaking">("matchmaking");

  // Business Query State
  const [bName, setBName] = useState("");
  const [bCompany, setBCompany] = useState("");
  const [bCategory, setBCategory] = useState("Venue / Banquet Hall");
  const [bPhone, setBPhone] = useState("");
  const [bEmail, setBEmail] = useState("");
  const [bCity, setBCity] = useState("");
  const [bBudget, setBBudget] = useState("");
  const [bMessage, setBMessage] = useState("");
  const [bSubmittedId, setBSubmittedId] = useState("");

  // Matchmaking Query State
  const [mName, setMName] = useState("");
  const [mPhone, setMPhone] = useState("");
  const [mEmail, setMEmail] = useState("");
  const [mService, setMService] = useState("Personal Matchmaking Assistance");
  const [mForWhom, setMForWhom] = useState("Myself");
  const [mCity, setMCity] = useState("");
  const [mTime, setMTime] = useState("10 AM – 1 PM");
  const [mMessage, setMMessage] = useState("");
  const [mSubmittedId, setMSubmittedId] = useState("");

  useEffect(() => {
    const qTab = searchParams.get("tab");
    const qService = searchParams.get("service");
    if (qTab === "business") setActiveTab("business");
    if (qTab === "matchmaking") setActiveTab("matchmaking");
    if (qService) setMService(qService);
  }, [searchParams]);

  const handleBusinessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticketId = `AW-BIZ-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      id: ticketId,
      type: "Business Query",
      name: bName,
      company: bCompany,
      category: bCategory,
      phone: bPhone,
      email: bEmail,
      city: bCity,
      budget: bBudget,
      message: bMessage,
      status: "New",
      createdAt: new Date().toLocaleString("en-IN"),
    };
    try {
      const list = JSON.parse(localStorage.getItem("aashirwaad_business_queries") || "[]");
      list.unshift(record);
      localStorage.setItem("aashirwaad_business_queries", JSON.stringify(list));
    } catch {}
    void postMatrimonyApi("/inquiries", {
      inquiryType: `Business Query - ${bCategory}`,
      fullName: bName,
      phone: bPhone,
      email: bEmail,
      city: bCity,
      details: { company: bCompany, budget: bBudget, message: bMessage },
    });
    setBSubmittedId(ticketId);
  };

  const handleMatchmakingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ticketId = `AW-MAT-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      id: ticketId,
      type: "Matchmaking Query",
      name: mName,
      phone: mPhone,
      email: mEmail,
      service: mService,
      forWhom: mForWhom,
      city: mCity,
      preferredTime: mTime,
      message: mMessage,
      status: "New",
      createdAt: new Date().toLocaleString("en-IN"),
    };
    try {
      const list = JSON.parse(localStorage.getItem("aashirwaad_matchmaking_queries") || "[]");
      list.unshift(record);
      localStorage.setItem("aashirwaad_matchmaking_queries", JSON.stringify(list));
    } catch {}
    void postMatrimonyApi("/matchmaker-requests", {
      fullName: mName,
      phone: mPhone,
      email: mEmail,
      city: mCity,
      forWhom: mForWhom,
      preferredTime: mTime,
      notes: `[${mService}] ${mMessage}`,
    });
    setMSubmittedId(ticketId);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full">
            <Headphones className="w-3.5 h-3.5" />
            Help &amp; Support • Speak to an Expert
          </span>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#8B1E3F]">
            How Can We Help You Today?
          </h1>
          <p className="text-sm text-[#5C433B]">
            Choose your desk below — dedicated forms for <strong>Business Queries</strong> and <strong>Matchmaking Queries</strong>.
          </p>
          <p className="text-xs text-[#7A5E54] inline-flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-[#8B1E3F]" />
            <span>Official Email: aashirwadmatrimonial76@gmail.com</span>
          </p>
        </div>

        {/* TWO CLEAR PARTITION LINKS / CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab("business")}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer flex items-start gap-4 ${
              activeTab === "business"
                ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-lg"
                : "bg-white text-[#2B1B17] border-[#E8D7C3] hover:border-[#8B1E3F]"
            }`}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${activeTab === "business" ? "bg-white/15 text-[#F5D68E]" : "bg-[#F9F2E8] text-[#8B1E3F]"}`}>
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel font-bold text-lg">1. Business Query</h2>
              <p className={`text-xs mt-1 ${activeTab === "business" ? "text-white/85" : "text-[#5C433B]"}`}>
                Vendor partnerships, wedding venues, catering, décor, event sponsorships &amp; corporate tie-ups.
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("matchmaking")}
            className={`p-5 rounded-2xl border-2 text-left transition cursor-pointer flex items-start gap-4 ${
              activeTab === "matchmaking"
                ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-lg"
                : "bg-white text-[#2B1B17] border-[#E8D7C3] hover:border-[#8B1E3F]"
            }`}
          >
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${activeTab === "matchmaking" ? "bg-white/15 text-[#F5D68E]" : "bg-[#F9F2E8] text-[#8B1E3F]"}`}>
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-cinzel font-bold text-lg">2. Matchmaking Query</h2>
              <p className={`text-xs mt-1 ${activeTab === "matchmaking" ? "text-white/85" : "text-[#5C433B]"}`}>
                Speak to a Matchmaking Expert, AstroConnect, Marriage Counselling, Background Verification &amp; plans.
              </p>
            </div>
          </button>
        </div>

        {/* FORM 1: BUSINESS QUERY */}
        {activeTab === "business" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm">
            {bSubmittedId ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#8B1E3F] mx-auto" />
                <h3 className="font-cinzel text-2xl font-bold text-[#2B1B17]">Business Query Submitted!</h3>
                <p className="text-sm text-[#5C433B]">
                  Reference ID: <strong className="text-[#8B1E3F] font-mono">{bSubmittedId}</strong>. Our Business &amp; Vendor Desk will connect with you within 24 working hours.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBSubmittedId("");
                    setBName("");
                    setBCompany("");
                    setBPhone("");
                    setBEmail("");
                    setBMessage("");
                  }}
                  className="bg-[#8B1E3F] text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Submit Another Query
                </button>
              </div>
            ) : (
              <form onSubmit={handleBusinessSubmit} className="space-y-4">
                <h3 className="font-cinzel text-xl font-bold text-[#8B1E3F] border-b border-[#F0E4D6] pb-3">
                  Business &amp; Vendor Partnership Enquiry Form
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Full Name *</label>
                    <input type="text" required value={bName} onChange={(e) => setBName(e.target.value)} placeholder="Your name" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Business / Brand Name *</label>
                    <input type="text" required value={bCompany} onChange={(e) => setBCompany(e.target.value)} placeholder="e.g. Royal Palace Banquets" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Business Category *</label>
                    <select value={bCategory} onChange={(e) => setBCategory(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                      <option>Venue / Banquet Hall</option>
                      <option>End to end wedding management</option>
                      <option>Décor &amp; Mandap</option>
                      <option>Catering</option>
                      <option>Music Band and Dhol</option>
                      <option>Skin and Makeup</option>
                      <option>Mehndi / Jewellery / Costumes</option>
                      <option>Dance, Choreography &amp; Performances</option>
                      <option>Travel Management / Furniture</option>
                      <option>Corporate / Event Sponsorship</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Mobile Number *</label>
                    <input type="tel" required value={bPhone} onChange={(e) => setBPhone(e.target.value)} placeholder="10-digit mobile" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Email Address *</label>
                    <input type="email" required value={bEmail} onChange={(e) => setBEmail(e.target.value)} placeholder="you@business.com" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">City / Region *</label>
                    <input type="text" required value={bCity} onChange={(e) => setBCity(e.target.value)} placeholder="e.g. Delhi NCR, Patna" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Estimated Package / Starting Cost (Optional)</label>
                  <input type="text" value={bBudget} onChange={(e) => setBBudget(e.target.value)} placeholder="e.g. ₹1.5 Lakh – ₹5 Lakh" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Query Details *</label>
                  <textarea rows={3} required value={bMessage} onChange={(e) => setBMessage(e.target.value)} placeholder="Describe your services, partnership proposal, or event requirement..." className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <button type="submit" className="w-full sm:w-auto bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-8 py-3 rounded-xl text-sm shadow-sm cursor-pointer transition">
                  Submit Business Query
                </button>
              </form>
            )}
          </div>
        )}

        {/* FORM 2: MATCHMAKING QUERY */}
        {activeTab === "matchmaking" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm">
            {mSubmittedId ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#8B1E3F] mx-auto" />
                <h3 className="font-cinzel text-2xl font-bold text-[#2B1B17]">Matchmaking Query Submitted!</h3>
                <p className="text-sm text-[#5C433B]">
                  Reference ID: <strong className="text-[#8B1E3F] font-mono">{mSubmittedId}</strong>. Our Matchmaking Expert will reach out during your preferred time slot.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMSubmittedId("");
                    setMName("");
                    setMPhone("");
                    setMEmail("");
                    setMMessage("");
                  }}
                  className="bg-[#8B1E3F] text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer"
                >
                  Submit Another Query
                </button>
              </div>
            ) : (
              <form onSubmit={handleMatchmakingSubmit} className="space-y-4">
                <h3 className="font-cinzel text-xl font-bold text-[#8B1E3F] border-b border-[#F0E4D6] pb-3">
                  Matchmaking, AstroConnect &amp; Counselling Enquiry Form
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Full Name *</label>
                    <input type="text" required value={mName} onChange={(e) => setMName(e.target.value)} placeholder="Your full name" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Mobile Number *</label>
                    <input type="tel" required value={mPhone} onChange={(e) => setMPhone(e.target.value)} placeholder="10-digit mobile" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Email Address *</label>
                    <input type="email" required value={mEmail} onChange={(e) => setMEmail(e.target.value)} placeholder="you@email.com" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Service / Topic *</label>
                    <select value={mService} onChange={(e) => setMService(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                      <option>Personal Matchmaking Assistance</option>
                      <option>AstroConnect</option>
                      <option>Marriage Counselling</option>
                      <option>Background Verification</option>
                      <option>Membership Plan / Meetup Ticket</option>
                      <option>Profile / Account Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Enquiring For *</label>
                    <select value={mForWhom} onChange={(e) => setMForWhom(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                      <option>Myself</option>
                      <option>My Son</option>
                      <option>My Daughter</option>
                      <option>Sibling / Family Member</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">City &amp; Preferred Call Slot *</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input type="text" required value={mCity} onChange={(e) => setMCity(e.target.value)} placeholder="City" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                      <select value={mTime} onChange={(e) => setMTime(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-2.5 py-2.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                        <option>10 AM – 1 PM</option>
                        <option>1 PM – 4 PM</option>
                        <option>4 PM – 7 PM</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Your Message / Preferences *</label>
                  <textarea rows={3} required value={mMessage} onChange={(e) => setMMessage(e.target.value)} placeholder="Share how our matchmaking expert can help you..." className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <button type="submit" className="w-full sm:w-auto bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-8 py-3 rounded-xl text-sm shadow-sm cursor-pointer transition">
                  Submit Matchmaking Query
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function HelpSupportPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFFDF9] py-16 text-center text-sm text-[#5C433B]">Loading Help &amp; Support...</div>}>
      <HelpSupportContent />
    </Suspense>
  );
}
