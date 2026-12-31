"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, ArrowLeft, Send } from "lucide-react";
import { postMatrimonyApi } from "@/lib/api-client";

export default function RefundPolicyPage() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [receiptNo, setReceiptNo] = useState("");
  const [requestType, setRequestType] = useState("Refund / Cancellation Request");
  const [details, setDetails] = useState("");
  const [submittedRef, setSubmittedRef] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `AW-SUP-${Math.floor(100000 + Math.random() * 900000)}`;
    const record = {
      id: refId,
      type: requestType,
      name: fullName,
      phone: mobile,
      company: receiptNo || "Membership / Support",
      category: requestType,
      city: "Online Desk",
      message: `Receipt/UTR: ${receiptNo || "N/A"} | ${details}`,
      status: "New",
      createdAt: new Date().toLocaleString("en-IN"),
    };
    try {
      const list = JSON.parse(localStorage.getItem("aashirwaad_business_queries") || "[]");
      list.unshift(record);
      localStorage.setItem("aashirwaad_business_queries", JSON.stringify(list));
    } catch {}
    void postMatrimonyApi("/inquiries", {
      inquiryType: requestType,
      fullName,
      phone: mobile,
      details: { receiptNo, message: details },
    });
    setSubmittedRef(refId);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <Link
            href="/plans"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B1E3F] hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Membership Plans
          </Link>
          <div className="flex items-center gap-2 text-[#8B1E3F] mb-2">
            <ShieldCheck className="w-6 h-6" />
            <span className="text-xs font-extrabold uppercase tracking-widest">
              Transparent Pre-Payment Terms
            </span>
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#8B1E3F]">
            Refund, Cancellation &amp; Service SLA Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#5C433B] mt-2">
            Clear service standards, ₹100 verification adjustment terms, and refund guidelines for Aashirwaad Matrimony (Operated by YB Productions).
          </p>
        </div>

        <div className="space-y-4">
          <section className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-2">
            <h2 className="font-cinzel font-bold text-lg text-[#8B1E3F]">
              1. Activation Timeline &amp; Support Hours (Service SLA)
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
              Membership plans activated via official UPI payment are verified and activated within <strong>24 working hours</strong> of UTR submission. Our support desk operates <strong>Monday to Saturday, 10:00 AM – 7:00 PM IST</strong>.
            </p>
          </section>

          <section className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-2">
            <h2 className="font-cinzel font-bold text-lg text-[#8B1E3F]">
              2. ₹100 Verification Payment Adjustment
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
              The nominal ₹100/- payment collected during registration for UPI/bank-account linkage authentication is <strong>adjusted in full against the candidate&apos;s first paid subscription plan</strong>. It is an advance adjustment and not an extra fee over your first subscription.
            </p>
          </section>

          <section className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-2">
            <h2 className="font-cinzel font-bold text-lg text-[#8B1E3F]">
              3. Membership Cancellation &amp; Refund Eligibility
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
              Members may request cancellation and a refund within <strong>7 days of payment</strong> <strong>strictly only if they have not used even a single platform service</strong> — including profile connections/matchmaking, <strong>AstroConnect</strong>, <strong>Marriage Counselling</strong>, or attending any <strong>Online / Offline Matchmaking Event</strong>. Once any single service has been availed or utilised in any form, subscription fees are strictly non-refundable except in cases of duplicate payment or verified technical billing error.
            </p>
          </section>

          <section className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-2">
            <h2 className="font-cinzel font-bold text-lg text-[#8B1E3F]">
              4. Ticket to Meetup Policy (Subscribed Members Only)
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
              Curated offline Meetup Tickets (<strong>starting at ₹3,000/- per person</strong>, exclusively for subscribed members) may be rescheduled to the next available meetup if requested at least <strong>72 hours prior</strong> to the scheduled event date.
            </p>
          </section>

          {/* Direct Automated Form — NO phone number, NO exposed email ID */}
          <section className="bg-[#F9F2E8] border border-[#C59B27]/50 rounded-3xl p-6 sm:p-8 space-y-4">
            <div>
              <h2 className="font-cinzel font-bold text-xl text-[#8B1E3F]">
                5. How to Request Support or Refund
              </h2>
              <p className="text-xs sm:text-sm text-[#5C433B] mt-1">
                Submit your support or refund request using the form below. Your submission is automatically routed to our official support desk for resolution within 24–48 working hours.
              </p>
            </div>

            {submittedRef ? (
              <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 text-center space-y-3">
                <CheckCircle2 className="w-11 h-11 text-[#8B1E3F] mx-auto" />
                <h3 className="font-cinzel text-xl font-bold text-[#2B1B17]">
                  Support Request Received
                </h3>
                <p className="text-xs sm:text-sm text-[#5C433B]">
                  Reference ID: <strong className="font-mono text-[#8B1E3F]">{submittedRef}</strong>. Your request has been routed automatically to our official desk.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef("");
                    setFullName("");
                    setMobile("");
                    setReceiptNo("");
                    setDetails("");
                  }}
                  className="bg-[#8B1E3F] text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 bg-white border border-[#E8D7C3] rounded-2xl p-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Registered Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                      placeholder="10-digit mobile"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Request Type *</label>
                    <select
                      value={requestType}
                      onChange={(e) => setRequestType(e.target.value)}
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    >
                      <option>Refund / Cancellation Request</option>
                      <option>Membership Activation Support</option>
                      <option>₹100 Verification Adjustment Query</option>
                      <option>Meetup Ticket Reschedule</option>
                      <option>Billing / Duplicate Payment</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Receipt ID / UPI UTR Number</label>
                    <input
                      type="text"
                      value={receiptNo}
                      onChange={(e) => setReceiptNo(e.target.value)}
                      placeholder="e.g. AW-PAY-123456 or UTR"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Details of Your Request *</label>
                  <textarea
                    rows={3}
                    required
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Please explain your request clearly..."
                    className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer transition"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Support / Refund Request</span>
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
