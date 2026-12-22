"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ShieldCheck,
  ArrowRight,
  X,
  CheckCircle2,
  QrCode,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  SUBSCRIPTION_PLANS,
  PARTNER_CATEGORIES,
  SubscriptionPlan,
} from "@/lib/plans-config";
import UpiQrCard from "@/components/UpiQrCard";

export default function PlansPage() {
  const [payPlan, setPayPlan] = useState<SubscriptionPlan | null>(null);
  const [payerName, setPayerName] = useState("");
  const [payerPhone, setPayerPhone] = useState("");
  const [utr, setUtr] = useState("");
  const [paymentReceipt, setPaymentReceipt] = useState<any>(null);

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payPlan) return;

    const receipt = {
      paymentId: `AW-PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      planName: payPlan.name,
      amount: payPlan.price,
      payerName,
      payerPhone,
      utr,
      paidAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("aashirwaad_plan_payments") || "[]"
      );
      existing.unshift(receipt);
      localStorage.setItem("aashirwaad_plan_payments", JSON.stringify(existing));
    } catch {}

    setPaymentReceipt(receipt);
    confetti({ particleCount: 110, spread: 70, origin: { y: 0.6 } });
  };

  const closeModal = () => {
    setPayPlan(null);
    setPaymentReceipt(null);
    setUtr("");
  };

  return (
    <div className="min-h-screen bg-[#1A0202] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div
            className="hero-rise inline-flex items-center gap-2 bg-[#260606] border border-[#FF8917]/35 text-[#FF8917] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
            style={{ animationDelay: "0.08s" }}
          >
            <ShieldCheck className="w-4 h-4 text-[#FF8917]" />
            Dignified &amp; Trusted Matchmaking
          </div>
          <h1
            className="hero-rise-block font-cinzel text-3xl sm:text-5xl font-black text-white tracking-tight"
            style={{ animationDelay: "0.18s" }}
          >
            Choose a Membership Plan
          </h1>
          <p
            className="hero-rise-block text-sm sm:text-base text-stone-300 mt-3"
            style={{ animationDelay: "0.28s" }}
          >
            Register your profile for free, or choose a verified membership plan / direct event pass and pay securely via Yashvi Bagga Productions official UPI QR.
          </p>
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-2 bg-[#250606] border border-[#FF8917]/30 rounded-2xl px-4 py-2.5 text-[11px] sm:text-xs text-stone-300">
            <span>✓ Activation within 24 working hours</span>
            <span>✓ Support: Mon–Sat, 10 AM – 7 PM IST</span>
            <span>✓ Only mutually accepted matches count</span>
            <Link href="/refund-policy" className="text-[#FF8917] font-bold hover:underline">
              Read Refund &amp; Service SLA →
            </Link>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {SUBSCRIPTION_PLANS.map((plan, idx) => (
            <div
              key={plan.id}
              className={`hero-card-rise smooth-hover rounded-3xl p-6 flex flex-col justify-between relative ${
                plan.popular
                  ? "bg-gradient-to-b from-[#3B0808] via-[#280606] to-[#1A0202] text-white shadow-xl ring-2 ring-[#FF8917]/60"
                  : "bg-[#250606] text-white border border-[#FF8917]/25 shadow-sm"
              }`}
              style={{ animationDelay: `${0.35 + idx * 0.08}s` }}
            >
              {plan.badge && (
                <span
                  className={`absolute -top-3 left-6 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-xs ${
                    plan.popular
                      ? "bg-[#FF8917] text-[#1A0202]"
                      : "bg-[#260606] text-[#FF8917] border border-[#FF8917]/40"
                  }`}
                >
                  {plan.badge}
                </span>
              )}

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className="font-cinzel font-bold text-lg text-white">
                    {plan.name}
                  </h3>
                  <span className="text-xs font-semibold text-[#FF8917]">
                    {plan.duration}
                  </span>
                </div>

                <div className="my-4 pb-4 border-b border-[#FF8917]/25">
                  <div className="flex items-baseline gap-1 flex-wrap">
                    <span
                      className={`font-cinzel text-3xl font-black ${
                        plan.popular ? "text-white" : "text-[#FF8917]"
                      }`}
                    >
                      {plan.price === 0
                        ? "FREE"
                        : `₹${plan.price.toLocaleString("en-IN")}`}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-xs text-stone-400">
                        {plan.priceUnit || "/-"}
                      </span>
                    )}
                  </div>
                  <span className="text-xs block mt-1 font-semibold text-[#FF8917]">
                    {plan.matches}
                  </span>
                </div>

                {plan.vendorDiscount && (
                  <div className="mb-4 p-2.5 rounded-xl bg-[#FF8917]/20 border border-[#FF8917]/40 text-[#FF8917] text-xs font-bold">
                    ✨ {plan.vendorDiscount}
                  </div>
                )}

                <ul className="space-y-2.5 text-xs">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#FF8917] shrink-0 mt-0.5" />
                      <span
                        className={
                          plan.popular ? "text-stone-200" : "text-stone-300"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#FF8917]/25">
                {plan.price === 0 ? (
                  <Link
                    href="/register?plan=plan-free"
                    className="w-full py-3 rounded-full font-extrabold text-xs text-center block transition shadow-md bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202]"
                  >
                    Register Free
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setPayPlan(plan);
                      setPaymentReceipt(null);
                    }}
                    className="w-full py-3 rounded-full font-extrabold text-xs text-center flex items-center justify-center gap-1.5 transition shadow-md bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] cursor-pointer"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>
                      {plan.ctaLabel
                        ? `${plan.ctaLabel} — Pay Now`
                        : `Pay Now (₹${plan.price.toLocaleString("en-IN")})`}
                    </span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 13 PARTNERS SECTION */}
        <div id="partners" className="pt-10 border-t border-[#FF8917]/25">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF8917] bg-[#260606] px-3 py-1 rounded-full border border-[#FF8917]/35">
              Wedding Resources &amp; Vendor Ecosystem
            </span>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-white mt-2">
              Our 13 Partner Categories
            </h2>
            <p className="text-xs sm:text-sm text-stone-400 mt-1">
              Connect with verified wedding specialists offering transparent packages without extravagant pressure.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PARTNER_CATEGORIES.map((partner) => (
              <div
                key={partner.id}
                className="bg-[#250606] p-5 rounded-2xl border border-[#FF8917]/25 shadow-2xs hover:shadow-md hover:border-[#FF8917]/50 transition flex items-center gap-3.5 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#260606] text-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  {partner.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-xs sm:text-sm group-hover:text-[#FF8917] transition">
                    {partner.name}
                  </h4>
                  <Link
                    href="/venues"
                    className="text-[11px] text-stone-400 group-hover:text-[#FF8917] flex items-center gap-1 mt-0.5"
                  >
                    <span>Explore listings</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-8 bg-gradient-to-r from-[#3B0808] via-[#2B0606] to-[#1A0202] border border-[#FF8917]/40 text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="font-cinzel text-xl font-bold">
                Are you a wedding service provider?
              </h3>
              <p className="text-xs text-stone-300 mt-1">
                List your catering, pandal, banquet hall, photography, or floral decor with Aashirwaad Weddings.
              </p>
            </div>
            <Link
              href="/vendor-login"
              className="bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold text-xs px-6 py-3 rounded-full transition shadow-md whitespace-nowrap"
            >
              Vendor Partner Portal
            </Link>
          </div>
        </div>
      </div>

      {/* PAY NOW UPI QR MODAL */}
      {payPlan && (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#250606] border border-[#FF8917]/50 rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl relative my-8">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close payment modal"
              className="absolute top-4 right-4 p-1.5 rounded-full bg-[#1A0202] text-stone-300 hover:text-[#FF8917] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentReceipt ? (
              <div className="text-center space-y-4 py-3">
                <div className="w-14 h-14 rounded-full bg-[#FF8917]/20 text-[#FF8917] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-cinzel text-2xl font-bold text-white">
                  Payment Verification Submitted!
                </h3>
                <p className="text-xs sm:text-sm text-stone-300">
                  Thank you, <strong>{paymentReceipt.payerName}</strong>. Our accounts team will verify UTR{" "}
                  <strong className="text-[#FF8917]">{paymentReceipt.utr}</strong> and activate your{" "}
                  <strong>{paymentReceipt.planName}</strong> plan shortly.
                </p>
                <div className="bg-[#1A0202] border border-[#FF8917]/30 rounded-2xl p-4 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-stone-400">Receipt ID:</span>
                    <span className="font-mono font-bold text-[#FF8917]">
                      {paymentReceipt.paymentId}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Plan:</span>
                    <span className="font-semibold text-white">
                      {paymentReceipt.planName}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-400">Amount:</span>
                    <span className="font-bold text-[#FF8917]">
                      ₹{paymentReceipt.amount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold px-6 py-2.5 rounded-full text-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmPayment} className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF8917]">
                    Instant Plan Activation via UPI
                  </span>
                  <h3 className="font-cinzel text-xl font-bold text-white mt-0.5">
                    Pay for {payPlan.name} ({payPlan.duration})
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={payerName}
                      onChange={(e) => setPayerName(e.target.value)}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-300 mb-1">
                      Registered Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10-digit mobile"
                      value={payerPhone}
                      onChange={(e) =>
                        setPayerPhone(e.target.value.replace(/\D/g, ""))
                      }
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    />
                  </div>
                </div>

                <UpiQrCard
                  amount={payPlan.price}
                  purpose={`${payPlan.name} (${payPlan.duration})`}
                  utr={utr}
                  onUtrChange={setUtr}
                />

                <p className="text-[11px] text-stone-400 leading-relaxed bg-[#1A0202] border border-[#FF8917]/20 rounded-xl p-2.5">
                  By confirming payment, you agree to our{" "}
                  <Link href="/refund-policy" className="text-[#FF8917] underline font-semibold">
                    Refund &amp; Cancellation Policy
                  </Link>{" "}
                  (activation within 24 working hours; eligible refund within 7 days before any match unlock or consultation).
                </p>

                <button
                  type="submit"
                  className="smooth-btn w-full bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold py-3 rounded-xl text-sm shadow-md cursor-pointer transition"
                >
                  Confirm Payment (₹{payPlan.price.toLocaleString("en-IN")})
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
