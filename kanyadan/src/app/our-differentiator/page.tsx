import Link from "next/link";
import { Sparkles, ArrowRight, Gauge } from "lucide-react";

const DIFFERENTIATORS = [
  {
    num: "01",
    title: "MULTI-LEVEL VERIFICATION",
    desc: "From OTP-based mobile and email authentication at registration to mandatory identity documents, live-photo capture through video conferencing and final profile approval by our team, we follow multiple verification checkpoints to discourage fake profiles and identity misrepresentation.",
  },
  {
    num: "02",
    title: "PRIVACY THROUGH MUTUAL CONSENT",
    desc: "No unsolicited chatting! Direct communication is enabled only when BOTH prospective candidates independently express their willingness by clicking the CONSENT button.",
  },
  {
    num: "03",
    title: "FINANCIAL AUTHENTICATION",
    desc: "A nominal online payment of ₹100 towards UPI/bank-account linkage authentication adds another layer of accountability to our registration process — and the entire ₹100 is adjusted against your first subscription payment.",
  },
  {
    num: "04",
    title: "KNOW WHO IS SHOWING INTEREST",
    desc: "Receive notifications about how many members have shortlisted your profile, giving you a useful indication of the interest your profile is attracting.",
  },
  {
    num: "05",
    title: "SMART REMINDERS – DON'T MISS A POTENTIAL MATCH",
    desc: "Shortlisted a profile but haven't taken the next step? Our reminder mechanism encourages timely action so that promising matrimonial opportunities are not overlooked.",
  },
  {
    num: "06",
    title: "INSTANT COMPATIBILITY METER",
    desc: "Get an indicative assessment of probable compatibility based on structured questionnaire responses, helping you evaluate prospective matches beyond conventional profile details. Intended as a guidance tool and not as a guarantee of marital compatibility.",
  },
  {
    num: "07",
    title: "WEDDING CATEGORIES & BUDGET FILTERS",
    desc: "Choose from REGULAR, PREMIUM, SIMPLE and COMMUNITY/GROUP WEDDING preferences, with estimated wedding-budget filters to help identify families with similar social preferences, lifestyle expectations and anticipated wedding expenditure.",
  },
  {
    num: "08",
    title: "ASTROLOGY & MARRIAGE COUNSELLING",
    desc: "Access pre-scheduled astrology consultations and professional marriage counselling services to support informed matrimonial decisions.",
  },
  {
    num: "09",
    title: "END-TO-END WEDDING MANAGEMENT",
    desc: "Explore wedding planners, makeup artists, decorators, music bands, photographers, caterers and other wedding professionals through convenient service and estimated-price filters.",
  },
  {
    num: "10",
    title: "VERIFIED WEDDING SERVICE PROVIDERS",
    desc: "Individuals and businesses offering wedding-related services undergo an application and verification process before being approved and showcased on our platform.",
  },
  {
    num: "11",
    title: "RECONNECT WITH OLD ASSOCIATIONS",
    desc: "We encourage candidates to mention the names of their schools, colleges, universities and professional institutions in their profiles. Who knows? Your life partner could be someone from your own alma mater or an old circle of acquaintance!",
  },
];

export default function OurDifferentiatorPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Visual Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8D7C3] shadow-sm">
          <img
            src="/aashirwaad-matrimony/hero_mandap_clean.jpg"
            alt="How Aashirwaad Matrimony is Different"
            className="w-full h-56 sm:h-72 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/90 via-[#5E142B]/50 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <span className="inline-flex items-center gap-1.5 w-fit bg-white/95 text-[#8B1E3F] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              Our Differentiator — How We Are Different
            </span>
            <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold leading-tight">
              Not Just Another Matrimonial Platform – A Smarter, Safer &amp; More Meaningful Way to Find Your Life Partner
            </h1>
          </div>
        </div>

        <p className="text-center max-w-3xl mx-auto text-sm sm:text-base text-[#5C433B] leading-relaxed">
          At Aashirwaad Matrimony, we believe that trust, privacy and genuine participation are the foundations of successful matchmaking. Here is how our intelligent matchmaking and integrated platform stand apart.
        </p>

        {/* Highlight Box: Instant Compatibility Meter */}
        <div className="bg-[#F9F2E8] border border-[#C59B27]/50 rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#8B1E3F] text-[#F5D68E] flex items-center justify-center shrink-0">
            <Gauge className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">
              Intelligent Matchmaking &amp; Instant Compatibility Meter
            </h2>
            <p className="text-xs sm:text-sm text-[#2B1B17] leading-relaxed">
              We understand that compatibility extends beyond personal preferences — social background, family expectations, lifestyle and financial considerations also play an important role. Our <strong>Instant Compatibility Meter</strong> generates an indicative compatibility assessment from structured questionnaire responses as a helpful guidance reference.
            </p>
          </div>
        </div>

        {/* All 11 Points */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DIFFERENTIATORS.map((item) => (
            <div
              key={item.num}
              className="bg-white border border-[#E8D7C3] hover:border-[#8B1E3F] rounded-2xl p-5 shadow-2xs space-y-2.5 transition"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#8B1E3F] text-[#F5D68E] font-cinzel font-black text-xs flex items-center justify-center shrink-0">
                  {item.num}
                </span>
                <h3 className="font-bold text-xs sm:text-sm text-[#8B1E3F] leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* OUR PROMISE */}
        <div className="bg-gradient-to-r from-[#8B1E3F] to-[#65132C] text-white rounded-3xl p-6 sm:p-8 text-center space-y-3 shadow-md">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F5D68E]">
            Our Promise
          </span>
          <p className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto leading-relaxed">
            We are not merely bringing matrimonial profiles together. We are building an integrated ecosystem that combines verified identities, intelligent matchmaking, mutual consent, privacy protection and comprehensive wedding solutions.
          </p>
          <p className="font-cinzel text-sm sm:text-lg font-extrabold text-[#F5D68E]">
            AASHIRWAAD MATRIMONY – WHERE TRUST MEETS COMPATIBILITY, AND RELATIONSHIPS LEAD TO CELEBRATIONS!
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/register"
              className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold px-6 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 transition"
            >
              <span>Create Your Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/plans"
              className="bg-white/15 hover:bg-white/25 text-white font-bold px-6 py-2.5 rounded-xl text-xs transition"
            >
              View Membership Plans
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
