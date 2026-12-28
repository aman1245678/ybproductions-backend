import Link from "next/link";
import { ShieldCheck, Lock, ChevronRight, Mail, Phone } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-[#7A5E54] mb-6">
          <Link href="/" className="hover:text-[#8B1E3F] transition">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#8B1E3F] font-semibold">Privacy Policy &amp; Grievance Redressal</span>
        </div>

        <div className="bg-white border border-[#DFCBB5] rounded-3xl p-7 sm:p-10 shadow-xl space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFFDF9] border border-[#E2CEB8] text-[#8B1E3F] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <Lock className="w-3.5 h-3.5" />
              Privacy-First &amp; DPDP Aligned
            </div>
            <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-[#2B1B17]">
              Privacy Policy &amp; Data Protection
            </h1>
            <p className="text-xs text-[#7A5E54] mt-1">
              Last Updated: {new Date().getFullYear()} • Aashirwaad Matrimony (Yashvi Bagga Productions)
            </p>
          </div>

          <div className="space-y-5 text-sm text-[#5C433B] leading-relaxed">
            <section>
              <h2 className="text-base font-bold text-[#8B1E3F] mb-1.5">1. Information We Collect &amp; Consent</h2>
              <p>
                We collect profile details voluntarily provided during registration (basic details, education, profession, family background, preferences, and photographs). Where a parent or guardian creates a profile on behalf of an adult candidate, explicit confirmation of the candidate&apos;s knowledge and consent is required before publication.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#8B1E3F] mb-1.5">2. Photograph &amp; Contact Privacy</h2>
              <p>
                Candidate photographs, full names, phone numbers, and family details remain blurred or masked on public previews. Direct contact details are shared only after mutual acceptance or verified subscription under controlled privacy rules.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#8B1E3F] mb-1.5">3. Data Retention, Account Deletion &amp; DPDP Rights</h2>
              <p>
                Members have the right to access, correct, withdraw consent, or request permanent deletion of their profile and personal data at any time. Upon verified deletion request, profile data is removed from active listings within 7 business days unless retention is required by applicable Indian law.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#8B1E3F] mb-1.5">4. Safety, Reporting &amp; Fraud Investigation</h2>
              <p>
                Users can report or block any suspicious profile directly from match cards. Reported profiles are immediately reviewed by our moderation desk and suspended if policy violations or impersonation are found.
              </p>
            </section>

            <section className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-5">
              <h2 className="text-base font-bold text-[#8B1E3F] mb-2">5. Dedicated Grievance Officer</h2>
              <p className="text-xs text-[#5C433B] mb-3">
                For privacy concerns, data-deletion requests, fake profile reports, or formal grievances, contact our Grievance Desk (response within 48 business hours):
              </p>
              <div className="space-y-1.5 text-xs text-[#2B1B17]">
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#8B1E3F]" />
                  <span>aashirwadmatrimonial76@gmail.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#8B1E3F]" />
                  <span>via Help & Support Form (Mon–Sat, 10 AM – 7 PM IST)</span>
                </p>
              </div>
            </section>
          </div>

          <div className="pt-4 border-t border-[#E8D7C3] flex flex-wrap items-center justify-between gap-4">
            <Link href="/refund-policy" className="text-xs font-bold text-[#8B1E3F] hover:underline">
              View Refund &amp; Cancellation Policy →
            </Link>
            <Link href="/" className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs transition">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
