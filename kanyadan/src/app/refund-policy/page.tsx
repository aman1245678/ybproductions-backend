import Link from "next/link";
import { ShieldCheck, FileText, ChevronRight } from "lucide-react";

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[#1A0202] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-stone-400 mb-6">
          <Link href="/" className="hover:text-[#FF8917] transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#FF8917] font-semibold">Refund &amp; Cancellation Policy</span>
        </div>

        <div className="bg-[#250606] border border-[#FF8917]/35 rounded-3xl p-7 sm:p-10 shadow-xl space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#1A0202] border border-[#FF8917]/40 text-[#FF8917] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <FileText className="w-3.5 h-3.5" />
              Transparent Membership Terms
            </div>
            <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-white">
              Refund, Cancellation &amp; Service SLA
            </h1>
            <p className="text-xs text-stone-400 mt-1">
              Last Updated: {new Date().getFullYear()} • Aashirwaad Matrimony (Yashvi Bagga Productions)
            </p>
          </div>

          <div className="space-y-5 text-sm text-stone-300 leading-relaxed">
            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">1. Measurable Service Standards</h2>
              <p>
                All paid memberships are activated within <strong>24 business hours</strong> of payment verification. Dedicated Relationship Manager support operates <strong>Monday to Saturday, 10:00 AM – 7:00 PM IST</strong>. Only mutually accepted or contact-unlocked introductions count towards a plan&apos;s match quota — unanswered or declined initial requests do not reduce your quota.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">2. Membership Cancellation &amp; Refunds</h2>
              <p>
                Membership fees cover human verification, matchmaking curation, and platform access. If you request cancellation within <strong>7 days of payment</strong> and before any contact details or personalized introductions have been unlocked, you are eligible for a full refund (minus payment gateway charges, if applicable). Once contact details or relationship-manager introductions have been delivered, membership fees are non-refundable.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">3. Offline Event Pass Policy</h2>
              <p>
                Direct Event Passes (₹10,000 / person / event) may be rescheduled to a future meetup date if requested at least <strong>72 hours prior</strong> to the scheduled event. No-shows or cancellations within 72 hours of the event are non-refundable due to venue and hospitality commitments.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">4. How to Request Support or Refund</h2>
              <p>
                Email <strong>aashirwadmatrimonial76@gmail.com</strong> or call <strong>+91 83685 95223</strong> with your Receipt ID and registered mobile number. Eligible refunds are processed to the original payment source within 7–10 business days.
              </p>
            </section>
          </div>

          <div className="pt-4 border-t border-[#FF8917]/25 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <ShieldCheck className="w-4 h-4 text-[#FF8917]" />
              <span>Transparent billing with zero hidden charges</span>
            </div>
            <Link href="/plans" className="bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-bold px-5 py-2.5 rounded-xl text-xs transition">
              View Membership Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
