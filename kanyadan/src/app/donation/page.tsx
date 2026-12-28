"use client";

import { useState } from "react";
import { HeartHandshake, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import UpiQrCard from "@/components/UpiQrCard";
import { postMatrimonyApi } from "@/lib/api-client";

const TIERS = [501, 1100, 2100, 5100, 11000];

export default function DonationPage() {
  const [amount, setAmount] = useState<number>(1100);
  const [customAmount, setCustomAmount] = useState<string>("");
  const [donorName, setDonorName] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [utr, setUtr] = useState("");
  const [receipt, setReceipt] = useState<any>(null);

  const effectiveAmount = customAmount ? Math.max(100, Number(customAmount) || 0) : amount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rec = {
      receiptId: `AW-DON-${Math.floor(100000 + Math.random() * 900000)}`,
      donorName,
      donorPhone,
      donorEmail,
      city,
      amount: effectiveAmount,
      utr,
      message,
      status: "Pending Confirmation",
      donatedAt: new Date().toLocaleString("en-IN"),
    };
    try {
      const existing = JSON.parse(localStorage.getItem("aashirwaad_donations") || "[]");
      existing.unshift(rec);
      localStorage.setItem("aashirwaad_donations", JSON.stringify(existing));
    } catch {}
    void postMatrimonyApi("/payments", {
      planId: "community-donation",
      planName: "Community Wedding Donation",
      amount: effectiveAmount,
      payerName: donorName,
      payerPhone: donorPhone,
      utr,
    });
    setReceipt(rec);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full">
            <HeartHandshake className="w-3.5 h-3.5 text-[#C59B27]" />
            Samuhik Vivah Seva • Community Wedding Support
          </span>
          <h1 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-[#8B1E3F]">
            Contribute to Community Weddings
          </h1>
          <p className="text-sm sm:text-base text-[#5C433B] leading-relaxed">
            Your voluntary contribution helps organize dignified Group / Community Weddings (Samuhik Vivah) — supporting ceremonial arrangements, hospitality, and essential household blessings for families in need.
          </p>
        </div>

        {/* Impact Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
          {[
            { title: "Ceremonial Mandap & Rituals", desc: "Supporting Vedic & community wedding setups with full grace." },
            { title: "Family Hospitality", desc: "Nutritious meals and welcoming arrangements for guests." },
            { title: "100% Transparent Receipt", desc: "Every UPI contribution receives an official tracking receipt." },
          ].map((c) => (
            <div key={c.title} className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-4">
              <Sparkles className="w-5 h-5 text-[#C59B27] mx-auto mb-1.5" />
              <h3 className="font-bold text-sm text-[#8B1E3F]">{c.title}</h3>
              <p className="text-xs text-[#5C433B] mt-1">{c.desc}</p>
            </div>
          ))}
        </div>

        {/* Donation Form Card */}
        <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm">
          {receipt ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#8B1E3F] mx-auto" />
              <h2 className="font-cinzel text-2xl font-bold text-[#2B1B17]">
                Thank You for Your Generous Blessing!
              </h2>
              <p className="text-sm text-[#5C433B] max-w-md mx-auto">
                We have recorded your contribution of{" "}
                <strong className="text-[#8B1E3F]">₹{receipt.amount.toLocaleString("en-IN")}</strong>{" "}
                towards Aashirwaad Community Weddings.
              </p>
              <div className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-4 max-w-md mx-auto text-left text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#6E544B]">Receipt ID:</span>
                  <span className="font-mono font-bold text-[#8B1E3F]">{receipt.receiptId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E544B]">Donor:</span>
                  <span className="font-semibold">{receipt.donorName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E544B]">UTR:</span>
                  <span className="font-mono">{receipt.utr}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setReceipt(null);
                  setUtr("");
                }}
                className="bg-[#8B1E3F] text-white font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Make Another Contribution
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#8B1E3F] mb-2">
                  Select Contribution Amount
                </label>
                <div className="flex flex-wrap gap-2">
                  {TIERS.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setAmount(t);
                        setCustomAmount("");
                      }}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
                        !customAmount && amount === t
                          ? "bg-[#8B1E3F] text-white border-[#8B1E3F]"
                          : "bg-[#F9F2E8] text-[#2B1B17] border-[#DFCBB5] hover:border-[#8B1E3F]"
                      }`}
                    >
                      ₹{t.toLocaleString("en-IN")}
                    </button>
                  ))}
                  <input
                    type="number"
                    min={100}
                    placeholder="Custom ₹"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-32 bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Donor Full Name *</label>
                  <input type="text" required value={donorName} onChange={(e) => setDonorName(e.target.value)} placeholder="Your name" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Mobile Number *</label>
                  <input type="tel" required value={donorPhone} onChange={(e) => setDonorPhone(e.target.value)} placeholder="10-digit mobile" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Email Address</label>
                  <input type="email" value={donorEmail} onChange={(e) => setDonorEmail(e.target.value)} placeholder="you@email.com" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">City</label>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. New Delhi, Patna" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Blessing / Dedication Note (Optional)</label>
                <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="e.g. In loving memory of / Wishing happiness to the couples" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
              </div>

              <UpiQrCard
                amount={effectiveAmount}
                purpose="Community Wedding (Samuhik Vivah) Contribution"
                utr={utr}
                onUtrChange={setUtr}
              />

              <button
                type="submit"
                className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm shadow-md cursor-pointer transition inline-flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4 text-[#F5D68E]" />
                <span>Confirm Community Wedding Contribution (₹{effectiveAmount.toLocaleString("en-IN")})</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
