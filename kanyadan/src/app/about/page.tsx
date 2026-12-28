import Link from "next/link";
import { ShieldCheck, HeartHandshake, Users, Sparkles, Lock, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Visual Wedding Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8D7C3] shadow-sm">
          <img
            src="/aashirwaad-matrimony/real_indian_couple_hero.jpg"
            alt="Aashirwaad Matrimony — Genuine Indian Matrimonial Unions"
            className="w-full h-56 sm:h-72 object-cover object-[center_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/85 via-[#5E142B]/35 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <span className="inline-flex items-center gap-1.5 w-fit bg-white/95 text-[#8B1E3F] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              About Aashirwaad Matrimony
            </span>
            <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold">
              Not Just a Match. A Relationship That Matters.
            </h1>
            <p className="text-xs sm:text-sm text-white/90 mt-1.5 max-w-2xl leading-relaxed">
              An initiative of <strong>YB Productions</strong>, bringing together genuine prospective brides, grooms, and families through thoughtful matchmaking, consent-first privacy, and complete wedding management.
            </p>
          </div>
        </div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: "Genuine & Screened Profiles",
              desc: "Mobile & email confirmation plus a nominal ₹100/- bank/debit authentication check helps keep the platform focused on serious marriage seekers.",
            },
            {
              icon: Lock,
              title: "Consent-First Privacy",
              desc: "Family photographs, contact information, and direct ChatBox remain locked until both parties explicitly press the consent button.",
            },
            {
              icon: HeartHandshake,
              title: "Complete Wedding Ecosystem",
              desc: "Beyond matchmaking, explore 14 wedding management categories, AstroConnect, Marriage Counselling, and dignified Community Weddings.",
            },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-[#E8D7C3] rounded-2xl p-6 shadow-xs space-y-2.5">
              <div className="w-11 h-11 rounded-xl bg-[#F9F2E8] text-[#8B1E3F] flex items-center justify-center">
                <item.icon className="w-5 h-5" />
              </div>
              <h2 className="font-cinzel font-bold text-lg text-[#2B1B17]">{item.title}</h2>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Background Verification Section */}
        <section id="verification" className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#8B1E3F]">
            <Users className="w-5 h-5" />
            <h2 className="font-cinzel text-2xl font-bold">Background Verification &amp; Screening Desk</h2>
          </div>
          <p className="text-sm text-[#5C433B] leading-relaxed">
            Every profile registered on Aashirwaad Matrimony passes through our structured screening process. In addition to mobile, email, and nominal bank/debit authentication, families can request optional education, employment, and family reference checks through our Matchmaking Experts.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#2B1B17]">
            <div className="bg-white border border-[#E8D7C3] rounded-xl p-4">
              <strong className="text-[#8B1E3F] block mb-1">Admin-Moderated Message Centre</strong>
              Initial messages are supervised by our admin team to maintain respect and zero harassment.
            </div>
            <div className="bg-white border border-[#E8D7C3] rounded-xl p-4">
              <strong className="text-[#8B1E3F] block mb-1">Dedicated Incident &amp; Safety Reporting</strong>
              Members can report any suspicious profile or behavior anytime via our Report Incident desk.
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="bg-gradient-to-r from-[#8B1E3F] to-[#65132C] text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold">Ready to begin your journey?</h3>
            <p className="text-xs sm:text-sm text-white/85 mt-1">
              Register your profile or speak with our matchmaking and wedding experts today.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/register" className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5">
              <span>Register Now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link href="/help-support" className="bg-white/15 hover:bg-white/25 text-white font-bold px-5 py-2.5 rounded-xl text-xs">
              Speak to an Expert
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
