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
  Sparkles,
  Info,
} from "lucide-react";
import confetti from "canvas-confetti";
import {
  AUTHENTICATION_FEE_NOTICE,
  SUBSCRIPTION_PLANS,
  SubscriptionPlan,
} from "@/lib/plans-config";
import UpiQrCard from "@/components/UpiQrCard";
import { postMatrimonyApi } from "@/lib/api-client";

export default function PlansPage() {
  const [payPlan, setPayPlan] = useState<SubscriptionPlan | null>(null);
  const [payerName, setPayerName] = useState("");
  const [payerPhone, setPayerPhone] = useState("");
  const [utr, setUtr] = useState("");
  const [paymentScreenshot, setPaymentScreenshot] = useState("");
  const [paymentScreenshotName, setPaymentScreenshotName] = useState("");
  const [policyAgreed, setPolicyAgreed] = useState(false);
  const [paymentReceipt, setPaymentReceipt] = useState<any>(null);

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPaymentScreenshotName(file.name);
    const reader = new FileReader();
    reader.onload = () => setPaymentScreenshot(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const handleConfirmPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!payPlan || !policyAgreed) return;

    const receipt = {
      paymentId: `AW-PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      planName: payPlan.name,
      amount: payPlan.price === 0 ? 100 : payPlan.price,
      payerName,
      payerPhone,
      utr,
      paymentScreenshot,
      paymentScreenshotName,
      status: "Pending Verification",
      paidAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("aashirwaad_plan_payments") || "[]"
      );
      existing.unshift(receipt);
      localStorage.setItem("aashirwaad_plan_payments", JSON.stringify(existing));
    } catch {}
    void postMatrimonyApi("/payments", {
      planId: payPlan.id,
      planName: payPlan.name,
      amount: receipt.amount,
      payerName,
      payerPhone,
      utr,
    });

    setPaymentReceipt(receipt);
    confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
  };

  const closeModal = () => {
    setPayPlan(null);
    setPaymentReceipt(null);
    setUtr("");
    setPaymentScreenshot("");
    setPaymentScreenshotName("");
    setPolicyAgreed(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans text-[#2B1B17]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-[#8B1E3F]" />
            Transparent Membership Plans
          </div>
          <h1 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-[#2B1B17] tracking-tight">
            Choose a Membership Plan
          </h1>
          <p className="text-sm sm:text-base text-[#5C433B] mt-3">
            Start with Free Profile Registration or upgrade to Silver, Gold, Diamond, or Curated Meetup Tickets — with clear terms and UPI QR activation.
          </p>

          {/* Mandatory ₹100 Nominal Authentication Notice */}
          <div className="mt-5 bg-[#8B1E3F]/5 border border-[#8B1E3F]/25 rounded-2xl p-4 text-left flex items-start gap-3">
            <Info className="w-5 h-5 text-[#8B1E3F] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[#2B1B17] leading-relaxed">
              <strong className="text-[#8B1E3F]">Authentication Notice:</strong>{" "}
              {AUTHENTICATION_FEE_NOTICE}
            </div>
          </div>

          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl px-4 py-2.5 text-[11px] sm:text-xs text-[#5C433B]">
            <span>✓ Activation within 24 working hours</span>
            <span>✓ Support: Mon–Sat, 10 AM – 7 PM IST</span>
            <Link href="/refund-policy" className="text-[#8B1E3F] font-bold hover:underline">
              Read Refund &amp; Service SLA →
            </Link>
          </div>
        </div>

        {/* Plans Grid — Distinct Royal Color Theme for Every Tier */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-12">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isGold = plan.id === "plan-gold";
            const isSilver = plan.id === "plan-silver";
            const isDiamond = plan.id === "plan-diamond";
            const isMeetup = plan.id === "plan-meetup-ticket";
            const isDarkCard = isGold || isDiamond || isMeetup;

            const cardStyle = isGold
              ? "bg-gradient-to-b from-[#8B1E3F] to-[#65132C] text-white shadow-xl ring-2 ring-[#C59B27]"
              : isDiamond
              ? "bg-gradient-to-b from-[#1B365D] via-[#13294B] to-[#0D1B33] text-white shadow-xl ring-2 ring-[#7DD3FC]/70"
              : isMeetup
              ? "bg-gradient-to-b from-[#115E59] to-[#0B3B38] text-white shadow-xl ring-2 ring-[#C59B27]/70"
              : isSilver
              ? "bg-gradient-to-b from-[#F4F6F9] via-[#E5E9F0] to-[#D5DDE8] text-[#1E293B] border-2 border-[#94A3B8] shadow-md"
              : "bg-gradient-to-b from-[#FFFDF9] to-[#F7EAE2] text-[#2B1B17] border-2 border-[#DFC2B0] shadow-xs";

            const badgeStyle = isGold
              ? "bg-[#C59B27] text-[#2B1B17]"
              : isDiamond
              ? "bg-[#7DD3FC] text-[#0D1B33]"
              : isMeetup
              ? "bg-[#F5D68E] text-[#0B3B38]"
              : isSilver
              ? "bg-[#334155] text-white"
              : "bg-[#8B1E3F] text-white";

            const headingColor = isGold
              ? "text-[#F5D68E]"
              : isDiamond
              ? "text-[#7DD3FC]"
              : isMeetup
              ? "text-[#F5D68E]"
              : isSilver
              ? "text-[#334155]"
              : "text-[#8B1E3F]";

            const subAccent = isGold
              ? "text-[#F5D68E]"
              : isDiamond
              ? "text-[#BAE6FD]"
              : isMeetup
              ? "text-[#F5D68E]"
              : isSilver
              ? "text-[#334155]"
              : "text-[#8B1E3F]";

            const btnStyle = isGold
              ? "bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17]"
              : isDiamond
              ? "bg-[#7DD3FC] hover:bg-[#38BDF8] text-[#0D1B33]"
              : isMeetup
              ? "bg-[#F5D68E] hover:bg-[#E5C26B] text-[#0B3B38]"
              : isSilver
              ? "bg-[#334155] hover:bg-[#1E293B] text-white"
              : "bg-[#8B1E3F] hover:bg-[#6E1530] text-white";

            return (
            <div
              key={plan.id}
              className={`rounded-3xl p-5 sm:p-6 flex flex-col justify-between relative transition hover:shadow-xl ${cardStyle}`}
            >
              {plan.badge && (
                <span
                  className={`absolute -top-3 left-5 text-[10px] font-extrabold uppercase px-3 py-1 rounded-full shadow-xs ${badgeStyle}`}
                >
                  {plan.badge}
                </span>
              )}

              <div>
                <div className="flex justify-between items-baseline gap-2 mb-2 mt-1">
                  <h3 className={`font-cinzel font-bold text-base ${headingColor}`}>
                    {plan.name}
                  </h3>
                  <span className={`text-[11px] font-semibold ${isDarkCard ? "text-white/80" : "text-[#5C433B]"}`}>
                    {plan.duration}
                  </span>
                </div>

                <div className={`my-3 pb-3 border-b ${isDarkCard ? "border-white/20" : "border-black/10"}`}>
                  {plan.pricePrefix && (
                    <span className={`block text-[10px] font-extrabold uppercase tracking-wider mb-0.5 ${subAccent}`}>
                      {plan.pricePrefix}
                    </span>
                  )}
                  <div className="flex items-baseline gap-1 flex-wrap">
                    <span className={`font-cinzel text-2xl sm:text-3xl font-black ${isDarkCard ? "text-white" : "text-[#1E1B18]"}`}>
                      {plan.price === 0 ? "FREE" : `₹${plan.price.toLocaleString("en-IN")}`}
                    </span>
                    {plan.price > 0 && (
                      <span className={`text-[11px] ${isDarkCard ? "text-white/80" : "text-[#475569]"}`}>
                        {plan.priceUnit || "/-"}
                      </span>
                    )}
                  </div>
                  <span className={`text-[11px] block mt-1 font-bold ${subAccent}`}>
                    {plan.matches}
                  </span>
                </div>

                {plan.vendorDiscount && (
                  <div
                    className={`mb-3 p-2.5 rounded-xl text-[11px] font-bold ${
                      isDarkCard
                        ? "bg-white/15 border border-white/25 text-white"
                        : "bg-white/80 border border-[#C59B27]/40 text-[#8B1E3F]"
                    }`}
                  >
                    ✨ {plan.vendorDiscount}
                  </div>
                )}

                <ul className="space-y-2 text-xs">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${subAccent}`} />
                      <span className={isDarkCard ? "text-white/90" : "text-[#334155]"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={`pt-5 mt-5 border-t ${isDarkCard ? "border-white/20" : "border-black/10"}`}>
                {plan.price === 0 ? (
                  <Link
                    href="/register?plan=plan-free"
                    className={`w-full py-2.5 rounded-full font-extrabold text-xs text-center block transition ${btnStyle}`}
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
                    className={`w-full py-2.5 rounded-full font-extrabold text-xs text-center flex items-center justify-center gap-1.5 transition cursor-pointer ${btnStyle}`}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>
                      {plan.ctaLabel || `Choose ${plan.name}`}
                    </span>
                  </button>
                )}
              </div>
            </div>
            );
          })}
        </div>

        {/* Individual AstroConnect & Marriage Counselling Note */}
        <div className="mb-16 bg-[#F9F2E8] border border-[#C59B27]/45 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#8B1E3F] text-[#F5D68E] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-cinzel text-lg sm:text-xl font-bold text-[#2B1B17]">
                Individual Packages for AstroConnect &amp; Marriage Counselling
              </h3>
              <p className="text-xs sm:text-sm text-[#5C433B] mt-1">
                Individual packages for AstroConnect consultations and pre-marital / family Marriage Counselling are also available on request.
              </p>
            </div>
          </div>
          <Link
            href="/help-support?tab=matchmaking&service=AstroConnect"
            className="shrink-0 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5 transition"
          >
            <span>Enquire for Individual Package</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* PAY NOW UPI QR MODAL */}
      {payPlan && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white border border-[#E8D7C3] rounded-3xl max-w-xl w-full p-5 sm:p-7 shadow-2xl relative my-8">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close payment modal"
              className="absolute top-4 right-4 p-1.5 rounded-full bg-[#F9F2E8] text-[#5C433B] hover:text-[#8B1E3F] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentReceipt ? (
              <div className="text-center space-y-4 py-3">
                <div className="w-14 h-14 rounded-full bg-[#F9F2E8] text-[#8B1E3F] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-cinzel text-2xl font-bold text-[#2B1B17]">
                  Payment Submitted for Confirmation
                </h3>
                <p className="text-xs sm:text-sm text-[#5C433B]">
                  Thank you, <strong>{paymentReceipt.payerName}</strong>. Our accounts desk will confirm UTR{" "}
                  <strong className="text-[#8B1E3F]">{paymentReceipt.utr}</strong> and activate your{" "}
                  <strong>{paymentReceipt.planName}</strong> plan within 24 working hours.
                </p>
                <div className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-4 text-left text-xs space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-[#6E544B]">Receipt ID:</span>
                    <span className="font-mono font-bold text-[#8B1E3F]">{paymentReceipt.paymentId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E544B]">Plan:</span>
                    <span className="font-semibold text-[#2B1B17]">{paymentReceipt.planName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E544B]">Amount:</span>
                    <span className="font-bold text-[#8B1E3F]">₹{paymentReceipt.amount.toLocaleString("en-IN")}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-2.5 rounded-full text-xs cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmPayment} className="space-y-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C59B27]">
                    Official UPI Payment
                  </span>
                  <h3 className="font-cinzel text-xl font-bold text-[#2B1B17] mt-0.5">
                    Pay for {payPlan.name} ({payPlan.duration})
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#2B1B17] mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={payerName}
                      onChange={(e) => setPayerName(e.target.value)}
                      className="w-full bg-[#FFFDF9] border border-[#D8C3AE] rounded-xl px-3 py-2 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#2B1B17] mb-1">Registered Mobile *</label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      placeholder="10-digit mobile"
                      value={payerPhone}
                      onChange={(e) => setPayerPhone(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-[#FFFDF9] border border-[#D8C3AE] rounded-xl px-3 py-2 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                </div>

                <UpiQrCard
                  amount={payPlan.price}
                  purpose={`${payPlan.name} (${payPlan.duration})`}
                  utr={utr}
                  onUtrChange={setUtr}
                />

                {/* Upload Screenshot of Payment */}
                <div className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl p-3 space-y-2">
                  <label className="block text-[11px] font-bold text-[#2B1B17]">
                    Upload Screenshot of Payment *
                  </label>
                  <input
                    type="file"
                    required
                    accept="image/*,.pdf"
                    onChange={handleScreenshotUpload}
                    className="block w-full text-xs text-[#5C433B] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#8B1E3F] file:text-white hover:file:bg-[#6E1530] cursor-pointer"
                  />
                  {paymentScreenshotName && (
                    <div className="flex items-center gap-2 pt-1">
                      {paymentScreenshot.startsWith("data:image") && (
                        <img
                          src={paymentScreenshot}
                          alt="Payment Screenshot Preview"
                          className="w-12 h-12 object-cover rounded-lg border border-[#E8D7C3]"
                        />
                      )}
                      <span className="text-[11px] font-semibold text-emerald-800 truncate">
                        Uploaded: {paymentScreenshotName}
                      </span>
                    </div>
                  )}
                </div>

                {/* Mandatory Policy Agreement Checkbox */}
                <label className="flex items-start gap-2.5 text-[11px] text-[#5C433B] leading-relaxed bg-[#F9F2E8] border border-[#E8D7C3] rounded-xl p-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={policyAgreed}
                    onChange={(e) => setPolicyAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#8B1E3F] rounded shrink-0 cursor-pointer"
                  />
                  <span>
                    By confirming payment, I agree to the{" "}
                    <Link href="/refund-policy" className="text-[#8B1E3F] underline font-semibold">
                      Refund &amp; Cancellation Policy
                    </Link>{" "}
                    (no refund once any platform service is utilised).
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={!policyAgreed}
                  className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3 rounded-xl text-sm shadow-sm cursor-pointer transition disabled:opacity-45 disabled:cursor-not-allowed"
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
