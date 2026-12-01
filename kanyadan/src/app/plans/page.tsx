import Link from "next/link";
import { 
  Check, 
  Sparkles, 
  ShieldCheck, 
  PhoneCall, 
  Video, 
  Calendar, 
  HeartHandshake, 
  Award,
  ArrowRight
} from "lucide-react";
import { SUBSCRIPTION_PLANS, PARTNER_CATEGORIES } from "@/lib/plans-config";

export default function PlansPage() {
  return (
    <div className="min-h-screen bg-[#000000] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header - YouSpot Staggered Rise */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div 
            className="hero-rise inline-flex items-center gap-2 bg-[#140303] border border-[#830000]/60 text-[#FF2E2E] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
            style={{ animationDelay: '0.08s' }}
          >
            <ShieldCheck className="w-4 h-4 text-[#FF0000]" />
            Dignified &amp; Trusted Matchmaking
          </div>
          <h1 
            className="hero-rise-block font-cinzel text-3xl sm:text-5xl font-black text-white tracking-tight"
            style={{ animationDelay: '0.18s' }}
          >
            Membership &amp; Matchmaking Plans
          </h1>
          <p 
            className="hero-rise-block text-sm sm:text-base text-stone-300 mt-3"
            style={{ animationDelay: '0.28s' }}
          >
            Register your profile for free, and choose a verified membership plan to unlock direct connections, contact details, and personalized matchmaking assistance.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {SUBSCRIPTION_PLANS.map((plan, idx) => (
            <div
              key={plan.id}
              className={`hero-card-rise smooth-hover rounded-3xl p-6 flex flex-col justify-between relative ${
                plan.popular
                  ? "bg-gradient-to-b from-[#830000] via-emerald-900 to-[#090101] text-white shadow-xl ring-2 ring-[#FF0000]/50"
                  : "bg-[#0E0303] text-white border border-[#830000]/45 shadow-sm"
              }`}
              style={{ animationDelay: `${0.35 + idx * 0.1}s` }}
            >
              {plan.badge && (
                <span
                  className={`absolute -top-3 left-6 text-[11px] font-extrabold uppercase px-3 py-1 rounded-full shadow-xs ${
                    plan.popular
                      ? "bg-[#BC0202] text-white"
                      : "bg-[#140303] text-[#FF2E2E] border border-[#830000]/60"
                  }`}
                >
                  {plan.badge}
                </span>
              )}

              <div>
                <div className="flex justify-between items-baseline mb-2">
                  <h3 className={`font-cinzel font-bold text-lg ${plan.popular ? "text-white" : "text-white"}`}>
                    {plan.name}
                  </h3>
                  <span className={`text-xs font-semibold ${plan.popular ? "text-[#FF4D4D]" : "text-stone-400"}`}>
                    {plan.duration}
                  </span>
                </div>

                <div className="my-4 pb-4 border-b border-[#830000]/45/30">
                  <div className="flex items-baseline gap-1">
                    <span className={`font-cinzel text-3xl font-black ${plan.popular ? "text-white" : "text-[#FF2E2E]"}`}>
                      {plan.price === 0 ? "FREE" : `₹${plan.price.toLocaleString("en-IN")}`}
                    </span>
                    {plan.price > 0 && <span className="text-xs text-stone-400">/-</span>}
                  </div>
                  <span className={`text-xs block mt-1 font-semibold ${plan.popular ? "text-[#FF3333]" : "text-[#FF2E2E]"}`}>
                    {plan.matches}
                  </span>
                </div>

                {plan.vendorDiscount && (
                  <div className="mb-4 p-2.5 rounded-xl bg-[#BC0202]/20 border border-[#D4AF37]/40 text-[#FF3333] text-xs font-bold">
                    ✨ {plan.vendorDiscount}
                  </div>
                )}

                <ul className="space-y-2.5 text-xs">
                  {plan.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#FF0000] shrink-0 mt-0.5" />
                      <span className={plan.popular ? "text-stone-200" : "text-stone-300"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-[#830000]/45/30">
                <Link
                  href={`/register?plan=${plan.id}`}
                  className={`w-full py-3 rounded-full font-bold text-xs text-center block transition shadow-md ${
                    plan.popular
                      ? "bg-[#0E0303] hover:bg-[#140303] text-white font-black"
                      : "bg-[#BC0202] hover:bg-[#FF0000] text-white"
                  }`}
                >
                  Choose {plan.name}
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 13 PARTNERS SECTION */}
        <div id="partners" className="pt-10 border-t border-[#830000]/45">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#FF2E2E] bg-[#140303] px-3 py-1 rounded-full border border-[#830000]/60">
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
                className="bg-[#0E0303] p-5 rounded-2xl border border-[#830000]/45 shadow-2xs hover:shadow-md hover:border-[#FF0000]/50 transition flex items-center gap-3.5 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#140303] text-2xl flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  {partner.icon}
                </div>
                <div>
                  <h4 className="font-semibold text-white text-xs sm:text-sm group-hover:text-[#FF2E2E] transition">
                    {partner.name}
                  </h4>
                  <Link href={`/vendors?cat=${partner.id}`} className="text-[11px] text-stone-400 group-hover:text-[#FF2E2E] flex items-center gap-1 mt-0.5">
                    <span>Explore listings</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 p-8 bg-gradient-to-r from-[#830000] via-emerald-700 to-teal-800 text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div>
              <h3 className="font-cinzel text-xl font-bold">Are you a wedding service provider?</h3>
              <p className="text-xs text-[#F7EFE5] mt-1">
                List your catering, pandal, banquet hall, photography, or floral decor with Aashirwaad Weddings.
              </p>
            </div>
            <Link
              href="/vendors/join"
              className="bg-[#0E0303] hover:bg-[#140303] text-[#FF3333] font-extrabold text-xs px-6 py-3 rounded-full transition shadow-md whitespace-nowrap"
            >
              Register as Partner
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
