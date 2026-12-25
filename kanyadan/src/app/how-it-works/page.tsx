import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Register with Mobile & Email Confirmation",
    desc: "Create your profile for yourself or as a parent/guardian (with candidate consent). A nominal ₹100/- bank/debit authentication check applies to all registrations to keep the community genuine.",
  },
  {
    num: "02",
    title: "Upload Consent-Protected Family Photo",
    desc: "Inside your My Account page, upload your family photo. It stays private by default and is shown to another member ONLY after you press the Consent button.",
  },
  {
    num: "03",
    title: "Explore Classifications & Shortlist Matches",
    desc: "Browse Regular Zone, Premium Zone, Simple Weddings, or Group/Community Weddings. Save profiles to your Wishlist and track how many members have shortlisted your profile.",
  },
  {
    num: "04",
    title: "Accept or Decline Connection Requests",
    desc: "Review incoming interest requests in your Account Dashboard. When you Accept or Decline, a clear notification is sent to the respective member.",
  },
  {
    num: "05",
    title: "Admin-Moderated Message Centre & Consent ChatBox",
    desc: "Communicate safely through our admin-controlled Message Centre. Direct ChatBox unlocks only after both parties confirm consent.",
  },
  {
    num: "06",
    title: "Meetups, AstroConnect & Wedding Management",
    desc: "Attend curated offline meetups (Ticket to Meetup ₹3,000/- for subscribed members), consult AstroConnect or Marriage Counselling, and book from 14 wedding vendor categories.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            Step-by-Step Guide
          </span>
          <h1 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-[#8B1E3F]">
            How Aashirwaad Matrimony Works
          </h1>
          <p className="text-sm sm:text-base text-[#5C433B]">
            A transparent, consent-driven journey from profile creation to meaningful family introductions and wedding planning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {STEPS.map((s) => (
            <div key={s.num} className="bg-white border border-[#E8D7C3] rounded-2xl p-6 shadow-xs flex gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#8B1E3F] text-[#F5D68E] font-cinzel font-black text-lg flex items-center justify-center shrink-0">
                {s.num}
              </div>
              <div className="space-y-1.5">
                <h2 className="font-bold text-base text-[#2B1B17]">{s.title}</h2>
                <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#8B1E3F] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-cinzel text-xl font-bold text-[#2B1B17]">
                Already Registered? Open Your Account Dashboard
              </h3>
              <p className="text-xs sm:text-sm text-[#5C433B] mt-0.5">
                Manage your profile, family photo consent, shortlisted wishlist, requests, and ChatBox in one place.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/register" className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5">
              <span>Register Free</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/account" className="border border-[#8B1E3F] text-[#8B1E3F] font-bold px-5 py-2.5 rounded-xl text-xs">
              My Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
