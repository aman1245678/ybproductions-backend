"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, ShieldCheck, Building2, BookOpen, HeartHandshake } from "lucide-react";
import { WEDDING_MANAGEMENT_CATEGORIES } from "@/lib/plans-config";
import { postMatrimonyApi } from "@/lib/api-client";

type PartnerRole = "Wedding Vendor" | "Pandit / Astrologer" | "Marriage Counsellor";

export default function PartnerRegisterPage() {
  const [role, setRole] = useState<PartnerRole>("Wedding Vendor");
  const [fullName, setFullName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [experience, setExperience] = useState("3–5 Years");
  const [vendorCategory, setVendorCategory] = useState<string>(WEDDING_MANAGEMENT_CATEGORIES[0]);
  const [estimatedCost, setEstimatedCost] = useState("₹1 Lakh – ₹5 Lakhs");
  const [specialization, setSpecialization] = useState("Vedic Astrology & Kundali Milan");
  const [qualification, setQualification] = useState("");
  const [consultationFee, setConsultationFee] = useState("₹1,100 / session");
  const [idType, setIdType] = useState("Aadhaar Card");
  const [idNumber, setIdNumber] = useState("");
  const [bio, setBio] = useState("");
  const [submittedCode, setSubmittedCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `AW-PRT-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      id: code,
      role,
      fullName,
      orgName,
      phone,
      email,
      city,
      experience,
      detail:
        role === "Wedding Vendor"
          ? `${vendorCategory} (${estimatedCost})`
          : role === "Pandit / Astrologer"
          ? `${specialization} (${consultationFee})`
          : `${qualification || "Certified Counsellor"} (${consultationFee})`,
      idType,
      idNumber,
      bio,
      status: "Pending Review",
      createdAt: new Date().toLocaleString("en-IN"),
    };
    try {
      const list = JSON.parse(localStorage.getItem("aashirwaad_partner_registrations") || "[]");
      list.unshift(record);
      localStorage.setItem("aashirwaad_partner_registrations", JSON.stringify(list));
    } catch {}
    void postMatrimonyApi("/inquiries", {
      inquiryType: `Partner Registration - ${role}`,
      fullName,
      phone,
      email,
      city,
      details: { orgName, experience, detail: record.detail, idType, bio },
    });
    setSubmittedCode(code);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            Partner Onboarding Desk
          </span>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#8B1E3F]">
            Register as Vendor, Pandit / Astrologer or Counsellor
          </h1>
          <p className="text-sm text-[#5C433B]">
            Join the Aashirwaad Matrimony ecosystem — dedicated onboarding form for Wedding Vendors, AstroConnect Pandits/Astrologers, and Marriage Counsellors.
          </p>
        </div>

        {/* 3 Role Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {[
            {
              id: "Wedding Vendor" as PartnerRole,
              icon: Building2,
              title: "Wedding Vendor",
              sub: "Venues, Décor, Catering, Mehndi, Makeup, Band & more",
            },
            {
              id: "Pandit / Astrologer" as PartnerRole,
              icon: BookOpen,
              title: "Pandit / Astrologer",
              sub: "AstroConnect, Kundali Milan, Vedic Rituals & Muhurat",
            },
            {
              id: "Marriage Counsellor" as PartnerRole,
              icon: HeartHandshake,
              title: "Marriage Counsellor",
              sub: "Pre-marital, Couple & Family Counselling Specialists",
            },
          ].map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer space-y-1.5 ${
                role === r.id
                  ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-md"
                  : "bg-white text-[#2B1B17] border-[#E8D7C3] hover:border-[#8B1E3F]"
              }`}
            >
              <r.icon className={`w-5 h-5 ${role === r.id ? "text-[#F5D68E]" : "text-[#8B1E3F]"}`} />
              <div className="font-cinzel font-bold text-sm">{r.title}</div>
              <div className={`text-[11px] ${role === r.id ? "text-white/85" : "text-[#5C433B]"}`}>{r.sub}</div>
            </button>
          ))}
        </div>

        {/* Registration Form */}
        <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm">
          {submittedCode ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#8B1E3F] mx-auto" />
              <h2 className="font-cinzel text-2xl font-bold">Partner Application Submitted!</h2>
              <p className="text-sm text-[#5C433B] max-w-md mx-auto">
                Application ID: <strong className="font-mono text-[#8B1E3F]">{submittedCode}</strong> ({role}). Our screening team will review your credentials and contact you within 24–48 working hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedCode("");
                  setFullName("");
                  setOrgName("");
                  setPhone("");
                  setEmail("");
                  setIdNumber("");
                  setBio("");
                }}
                className="bg-[#8B1E3F] text-white font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Register Another Partner
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F] border-b border-[#F0E4D6] pb-3">
                {role} Registration Form
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Full Name *</label>
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">
                    {role === "Wedding Vendor" ? "Business / Brand Name *" : "Practice / Organization Name"}
                  </label>
                  <input type="text" required={role === "Wedding Vendor"} value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. Royal Events / Vedic Jyotish Kendra" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Mobile Number *</label>
                  <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} maxLength={10} placeholder="10-digit mobile" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Email Address *</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">City / Service Area *</label>
                  <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Delhi NCR, Patna, Pan-India" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Years of Experience *</label>
                  <select value={experience} onChange={(e) => setExperience(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                    <option>1–3 Years</option>
                    <option>3–5 Years</option>
                    <option>5–10 Years</option>
                    <option>10+ Years</option>
                  </select>
                </div>
              </div>

              {/* Role-Specific Fields */}
              {role === "Wedding Vendor" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Vendor Category *</label>
                    <select value={vendorCategory} onChange={(e) => setVendorCategory(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                      {WEDDING_MANAGEMENT_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Estimated Cost Range *</label>
                    <select value={estimatedCost} onChange={(e) => setEstimatedCost(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                      <option>Under ₹1 Lakh</option>
                      <option>₹1 Lakh – ₹5 Lakhs</option>
                      <option>₹5 Lakhs – ₹15 Lakhs</option>
                      <option>₹15 Lakhs+</option>
                    </select>
                  </div>
                </div>
              )}

              {role === "Pandit / Astrologer" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Specialization *</label>
                    <select value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                      <option>Vedic Astrology &amp; Kundali Milan</option>
                      <option>Vivah Sanskar &amp; Vedic Rituals (Pandit)</option>
                      <option>Muhurat &amp; Panchang Consultation</option>
                      <option>Numerology &amp; Vastu</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Consultation / Dakshina Fee</label>
                    <input type="text" value={consultationFee} onChange={(e) => setConsultationFee(e.target.value)} placeholder="e.g. ₹1,100 / session" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                </div>
              )}

              {role === "Marriage Counsellor" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Qualification / Certification *</label>
                    <input type="text" required value={qualification} onChange={(e) => setQualification(e.target.value)} placeholder="e.g. M.Sc. Clinical Psychology / RCI Registered" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Session Fee (Online / In-Person)</label>
                    <input type="text" value={consultationFee} onChange={(e) => setConsultationFee(e.target.value)} placeholder="e.g. ₹1,500 / session" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                </div>
              )}

              {/* Identity Verification */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Government ID Type *</label>
                  <select value={idType} onChange={(e) => setIdType(e.target.value)} className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2 text-xs font-semibold text-[#2B1B17]">
                    <option>Aadhaar Card</option>
                    <option>PAN Card</option>
                    <option>GST / Business Registration</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">ID / Registration Number *</label>
                  <input type="text" required value={idNumber} onChange={(e) => setIdNumber(e.target.value)} placeholder="Enter ID number (kept confidential)" className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2 text-xs text-[#2B1B17]" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">About Your Services / Profile Bio *</label>
                <textarea rows={3} required value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Briefly describe your services, past work, or counselling/astrology approach..." className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
              </div>

              <button type="submit" className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm shadow-sm inline-flex items-center justify-center gap-2 cursor-pointer transition">
                <ShieldCheck className="w-4 h-4 text-[#F5D68E]" />
                <span>Submit {role} Registration</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
