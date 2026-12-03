import Link from "next/link";
import { ShieldCheck, FileText, ChevronRight } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#1A0202] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 text-xs text-stone-400 mb-6">
          <Link href="/" className="hover:text-[#FF8917] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#FF8917] font-semibold">
            Terms &amp; Conditions
          </span>
        </div>

        <div className="bg-[#250606] border border-[#FF8917]/35 rounded-3xl p-7 sm:p-10 shadow-xl space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#1A0202] border border-[#FF8917]/40 text-[#FF8917] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <FileText className="w-3.5 h-3.5" />
              Legal &amp; Community Policy
            </div>
            <h1 className="font-cinzel text-3xl sm:text-4xl font-bold text-white">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-stone-400 mt-1">
              Last Updated: {new Date().getFullYear()} • Aashirwaad Weddings
            </p>
          </div>

          <div className="space-y-5 text-sm text-stone-300 leading-relaxed">
            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">
                1. Eligibility &amp; Genuine Matrimonial Use
              </h2>
              <p>
                Aashirwaad Weddings is strictly intended for individuals and families seeking genuine matrimonial alliances. Users must be of legal marriageable age under applicable Indian law. Commercial solicitation, fake profiles, or unauthorized brokerage is strictly prohibited and will result in immediate account termination.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">
                2. Dowry-Free Zone &amp; Optional Pledge
              </h2>
              <p>
                Aashirwaad Weddings is India&apos;s first matrimonial platform featuring a dedicated Dowry-Free Zone. Taking the Zero-Dowry &amp; Dignity Pledge during registration is optional; however, members who opt into the Dowry-Free Zone commit to zero dowry demands in compliance with the Dowry Prohibition Act, 1961. Any reported violation within the Dowry-Free Zone results in permanent removal.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">
                3. Privacy, Profile Visibility &amp; Subscriptions
              </h2>
              <p>
                To safeguard member privacy, full candidate names, photographs, contact numbers, and sensitive personal details remain blurred/restricted on public match previews and are accessible only to verified, subscribed members under active membership plans.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">
                4. Wedding Venues &amp; Vendors Directory
              </h2>
              <p>
                Our Wedding Venues &amp; Vendors directory is an informational listing of wedding venues, resorts, photographers, decorators, caterers, and related service providers. Inclusion in the directory does not imply exclusivity or direct ownership. All inquiries submitted via the platform are handled through the Aashirwaad Weddings management desk to assist with availability, coordination, and quotes.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-[#FF8917] mb-1.5">
                5. Vendor Partner Accounts
              </h2>
              <p>
                Vendors onboarded via our Vendor Partner Portal are responsible for the accuracy of the business information they submit. Aashirwaad Weddings reserves the right to review, edit, or remove listings that do not meet quality or authenticity standards.
              </p>
            </section>
          </div>

          <div className="pt-4 border-t border-[#FF8917]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <ShieldCheck className="w-4 h-4 text-[#FF8917]" />
              <span>Questions? Email support@aashirwaadweddings.com</span>
            </div>
            <Link
              href="/"
              className="bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-bold px-5 py-2.5 rounded-xl text-xs transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
