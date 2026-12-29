"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronRight,
  ChevronDown,
  ShieldCheck,
  Lock,
  Users,
  Award,
  PhoneCall,
  Sparkles,
  Calendar,
  Flag,
  HeartHandshake,
  Compass,
  BookOpen,
  Star,
} from "lucide-react";

export default function HomePage() {
  const router = useRouter();

  const [lookingFor, setLookingFor] = useState("Bride");
  const [ageFrom, setAgeFrom] = useState("22");
  const [ageTo, setAgeTo] = useState("30");
  const [religion, setReligion] = useState("Hindu");
  const [motherTongue, setMotherTongue] = useState("Hindi");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      lookingFor,
      ageFrom,
      ageTo,
      religion,
      motherTongue,
    });
    router.push(`/matches?${params.toString()}`);
  };

  const classifications = [
    {
      title: "1. REGULAR WEDDING",
      subtitle: "Traditional & Conventional Celebrations",
      desc: "A traditional wedding celebration with customary ceremonies, rituals and a comfortable gathering of family members, relatives and friends. Ideal for those who prefer a conventional wedding with all the usual celebrations and arrangements.",
      cta: "Read About Regular Wedding",
      href: "/categories?type=regular",
      badge: "Regular",
      image: "/aashirwaad-matrimony/cat-regular.jpg",
    },
    {
      title: "2. PREMIUM WEDDING",
      subtitle: "Exclusive, Lavish & Sophisticated",
      desc: "An exclusive, lavish and sophisticated wedding experience for families who aspire to celebrate in an elaborate style. Suitable for those who prefer VIP or elite arrangements, premium venues, luxurious hospitality and grand celebrations.",
      cta: "Read About Premium Wedding",
      href: "/categories?type=premium",
      badge: "Premium / VIP",
      image: "/aashirwaad-matrimony/cat-premium.jpg",
    },
    {
      title: "3. SIMPLE WEDDING",
      subtitle: "Modest & Dignified Union",
      desc: "A modest and dignified wedding focused on the sacred bond of marriage rather than extravagant expenditure. Particularly suitable for individuals and families who believe in keeping wedding expenses to an absolute minimum, firmly without any expectation of dowry or extravagant gifts.",
      cta: "Read About Simple Wedding",
      href: "/categories?type=simple",
      badge: "Simple & Dignified",
      image: "/aashirwaad-matrimony/cat-simple.jpg",
    },
    {
      title: "4. COMMUNITY / GROUP WEDDING",
      subtitle: "Inclusive & Economical Samuhik Vivah",
      desc: "An inclusive and economical wedding concept for like-minded couples and families who prefer an intimate celebration with only immediate family members and close relatives. Participating couples may mutually agree to solemnise their marriages on the same day and at the same venue, sharing the overall arrangements while retaining their individual wedding ceremonies. An ideal choice for those who value simplicity, togetherness and sensible expenditure.",
      cta: "Read About Community Wedding",
      href: "/categories?type=community",
      badge: "Community / Group",
      image: "/aashirwaad-matrimony/cat-community.jpg",
    },
  ];

  const howWeAreDifferent = [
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
      desc: "A nominal online payment of ₹100 towards UPI/bank-account linkage authentication adds another layer of accountability to our registration process (and is adjusted against your first subscription).",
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
      desc: "Get an indicative assessment of probable compatibility based on questionnaire responses, helping you evaluate prospective matches beyond conventional profile details.",
    },
    {
      num: "07",
      title: "WEDDING CATEGORIES & BUDGET FILTERS",
      desc: "Choose from REGULAR, PREMIUM, SIMPLE and COMMUNITY/GROUP WEDDING preferences, with estimated wedding-budget filters to help identify families with similar expectations.",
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

  const services = [
    {
      title: "Matrimonial Services",
      desc: "Structured matchmaking across Regular, Premium, Simple, and Community zones with privacy-first controls.",
      href: "/services?type=matrimonial",
    },
    {
      title: "Background Verification",
      desc: "Multi-step screening including mobile & email confirmation, ID review, and video conference live photo authentication.",
      href: "/services?type=verification",
    },
    {
      title: "AstroConnect",
      desc: "Connect with experienced astrologers for horoscope guidance and compatibility insights — included in Gold & Diamond or standalone.",
      href: "/services?type=astroconnect",
    },
    {
      title: "Wedding Management",
      desc: "14 specialized wedding categories — from venues, décor, and catering to music band, mehndi, jewellery, and travel.",
      href: "/venues",
    },
    {
      title: "Marriage Counselling",
      desc: "Confidential pre-marital and family counselling sessions to help couples build strong communication and alignment.",
      href: "/services?type=counselling",
    },
  ];

  const faqs = [
    {
      q: "How do I register and access my personal account page?",
      a: "Complete our quick registration with mobile & email confirmation. Once registered, you get your own My Account Dashboard where you can edit your profile, upload a consent-protected family photo, manage your wishlist, accept/decline requests, and unlock the ChatBox upon mutual consent.",
    },
    {
      q: "Why is there a ₹100/- nominal authentication charge?",
      a: "A nominal charge of ₹100/- towards first bank details / debit card verification solely for the purpose of authentication applies to all registrations to deter fake profiles and ensure serious match seekers.",
    },
    {
      q: "How does the Consent-Gated Family Photo & ChatBox work?",
      a: "Your family photo and direct chat remain locked by default. They become visible and active only after you explicitly press the Consent button for a specific match, while our Message Centre remains moderated by our admin team.",
    },
    {
      q: "Can I book AstroConnect or Marriage Counselling individually?",
      a: "Yes! While Gold and Diamond plans include complimentary AstroConnect sessions, individual packages for both AstroConnect and Marriage Counselling are available via our Help & Support page.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFDF9] text-[#2B1B17] font-sans">
      {/* =====================================================================
          1. HERO SECTION (Clean Full-Bleed Couple Image)
      ====================================================================== */}
      <section className="relative w-full min-h-[440px] sm:min-h-[560px] lg:min-h-[620px] overflow-hidden">
        <img
          src="/aashirwaad-matrimony/herosection.jpg?v=3"
          alt="Aashirwaad Matrimony Royal Indian Wedding Couple"
          className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/70 via-transparent to-transparent" />
      </section>

      {/* =====================================================================
          1B. SEARCH BAR & CTA STRIP (Cleanly Anchored at Bottom Line)
      ====================================================================== */}
      <section className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-6 lg:px-8 pb-6 bg-gradient-to-b from-transparent via-[#F9F2E8]/60 to-[#F9F2E8]">
        <div className="w-full max-w-5xl mx-auto text-center space-y-4">
          {/* Search Form Widget (Light Ivory Card) */}
          <form
            onSubmit={handleSearch}
            className="bg-[#FFFDF9] rounded-2xl shadow-xl p-4 sm:p-5 border border-[#C59B27]/50 text-left"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B1E3F] mb-1">
                  I&apos;m looking for
                </label>
                <select
                  value={lookingFor}
                  onChange={(e) => setLookingFor(e.target.value)}
                  className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2.5 text-sm font-semibold text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                >
                  <option value="Bride">A Bride</option>
                  <option value="Groom">A Groom</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B1E3F] mb-1">
                  Age Range
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={ageFrom}
                    onChange={(e) => setAgeFrom(e.target.value)}
                    className="w-full bg-white border border-[#DFCBB5] rounded-xl px-2.5 py-2.5 text-sm font-semibold text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                  >
                    {Array.from({ length: 40 }, (_, i) => 18 + i).map((a) => (
                      <option key={a} value={a}>{a} yrs</option>
                    ))}
                  </select>
                  <select
                    value={ageTo}
                    onChange={(e) => setAgeTo(e.target.value)}
                    className="w-full bg-white border border-[#DFCBB5] rounded-xl px-2.5 py-2.5 text-sm font-semibold text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                  >
                    {Array.from({ length: 40 }, (_, i) => 18 + i).map((a) => (
                      <option key={a} value={a}>{a} yrs</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="lg:col-span-2">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B1E3F] mb-1">
                  Religion
                </label>
                <select
                  value={religion}
                  onChange={(e) => setReligion(e.target.value)}
                  className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2.5 text-sm font-semibold text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                >
                  <option value="Hindu">Hindu</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Christian">Christian</option>
                  <option value="Jain">Jain</option>
                  <option value="Buddhist">Buddhist</option>
                  <option value="All Religions">All Religions</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8B1E3F] mb-1">
                  Mother Tongue
                </label>
                <select
                  value={motherTongue}
                  onChange={(e) => setMotherTongue(e.target.value)}
                  className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2.5 text-sm font-semibold text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                >
                  <option value="Hindi">Hindi</option>
                  <option value="Punjabi">Punjabi</option>
                  <option value="Maithili">Maithili</option>
                  <option value="Bhojpuri">Bhojpuri</option>
                  <option value="Bengali">Bengali</option>
                  <option value="Marathi">Marathi</option>
                  <option value="Gujarati">Gujarati</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Telugu">Telugu</option>
                  <option value="English">English</option>
                </select>
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-2.5 px-4 rounded-xl text-sm shadow-md transition flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>Find My Match</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </form>

          {/* 3 Prominent Hero CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1">
            <Link
              href="/register"
              className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm transition inline-flex items-center gap-1.5"
            >
              <span>Register Free</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/plans"
              className="bg-white hover:bg-[#FFFDF9] border border-[#8B1E3F]/25 text-[#8B1E3F] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm transition"
            >
              Choose a Plan
            </Link>
            <Link
              href="/help-support"
              className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-sm transition inline-flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#F5D68E]" />
              <span>Speak to an Expert</span>
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. QUICK NAVIGATION BAR (All 10 PDF Home Page Buttons)
      ====================================================================== */}
      <section className="bg-[#F9F2E8] border-b border-[#E8D7C3] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2">
          {[
            { label: "About Us", href: "/about" },
            { label: "How it Works", href: "/how-it-works" },
            { label: "Our Differentiator", href: "/our-differentiator" },
            { label: "Compatibility Meter", href: "/compatibility-meter" },
            { label: "Newsroom / Magazine", href: "/newsroom" },
            { label: "Choose a Plan", href: "/plans" },
            { label: "Speak to an Expert", href: "/help-support" },
            { label: "Report an Incident", href: "/report" },
          ].map((btn) => (
            <Link
              key={btn.label}
              href={btn.href}
              className="px-3.5 py-1.5 rounded-full bg-white border border-[#E2CEB8] hover:border-[#8B1E3F] hover:text-[#8B1E3F] text-xs font-bold text-[#4A352E] transition shadow-2xs"
            >
              {btn.label}
            </Link>
          ))}
        </div>
      </section>

      {/* =====================================================================
          3. CHOOSE YOUR PREFERRED WEDDING CATEGORY (4 Exact Photos + Important Notice)
      ====================================================================== */}
      <section id="classifications" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest text-[#C59B27] font-extrabold">
            Wedding Categories
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#8B1E3F] mt-1">
            CHOOSE YOUR PREFERRED WEDDING CATEGORY
          </h2>
          <p className="text-sm text-[#5C433B] mt-2">
            Every family has its own preferences, traditions and expectations when it comes to celebrating a wedding. At Aashirwaad Matrimony, we have introduced four distinct wedding categories to help candidates find prospective matches whose wedding preferences and outlook are broadly aligned.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {classifications.map((c) => (
            <div
              key={c.title}
              className="bg-white border border-[#E8D7C3] hover:border-[#8B1E3F] rounded-3xl overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl transition group"
            >
              <div>
                <div className="relative h-60 sm:h-64 w-full overflow-hidden bg-[#F9F2E8]">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-extrabold uppercase tracking-wider bg-white/95 text-[#8B1E3F] border border-[#C59B27]/50 px-3 py-1 rounded-full shadow-xs">
                    {c.badge}
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-cinzel text-lg sm:text-xl font-extrabold text-[#8B1E3F]">
                    {c.title}
                  </h3>
                  <p className="text-xs font-bold text-[#C59B27] mt-0.5 mb-2">
                    {c.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              </div>
              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <Link
                  href={c.href}
                  className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition"
                >
                  <span>{c.cta}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Exact IMPORTANT Statement from Document Page 8 */}
        <div className="mt-8 bg-[#F9F2E8] border-l-4 border-[#8B1E3F] rounded-2xl p-5 sm:p-6 shadow-2xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B1E3F] mb-1.5">
            IMPORTANT
          </p>
          <p className="text-sm sm:text-base font-semibold text-[#2B1B17] leading-relaxed">
            &ldquo;Aashirwaad Matrimony does not promote or encourage dowry in any form. Our wedding categories are intended solely to help candidates identify families with similar preferences regarding the scale, style and estimated expenditure of wedding celebrations. The sanctity of marriage and compatibility between two individuals remain our foremost considerations.&rdquo;
          </p>
        </div>
      </section>

      {/* =====================================================================
          3B. HOW WE ARE DIFFERENT (Exact 11 Points from Document Pages 9-10)
      ====================================================================== */}
      <section id="how-we-are-different" className="py-14 sm:py-16 bg-[#F9F2E8] border-y border-[#E8D7C3] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#C59B27] font-extrabold">
              How We Are Different
            </span>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#8B1E3F]">
              Not Just Another Matrimonial Platform – A Smarter, Safer &amp; More Meaningful Way to Find Your Life Partner
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
              At Aashirwaad Matrimony, we believe that trust, privacy and genuine participation are the foundations of successful matchmaking.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {howWeAreDifferent.map((item) => (
              <div
                key={item.num}
                className="bg-white border border-[#E8D7C3] hover:border-[#8B1E3F] rounded-2xl p-5 shadow-2xs space-y-2 transition"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#8B1E3F] text-[#F5D68E] font-cinzel font-black text-xs flex items-center justify-center shrink-0">
                    {item.num}
                  </span>
                  <h3 className="font-bold text-xs sm:text-sm text-[#8B1E3F] leading-snug">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs text-[#5C433B] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* OUR PROMISE Box */}
          <div className="bg-gradient-to-r from-[#8B1E3F] to-[#65132C] text-white rounded-3xl p-6 sm:p-8 text-center space-y-2 shadow-md">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#F5D68E]">
              Our Promise
            </span>
            <p className="text-sm sm:text-base text-white/90 max-w-3xl mx-auto leading-relaxed">
              We are not merely bringing matrimonial profiles together. We are building an integrated ecosystem that combines verified identities, intelligent matchmaking, mutual consent, privacy protection and comprehensive wedding solutions.
            </p>
            <p className="font-cinzel text-sm sm:text-lg font-extrabold text-[#F5D68E] pt-1">
              AASHIRWAAD MATRIMONY – WHERE TRUST MEETS COMPATIBILITY, AND RELATIONSHIPS LEAD TO CELEBRATIONS!
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3C. PROMINENT AASHIRWAAD NEWSROOM (EDITOR'S SPECIAL) & COMPATIBILITY METER
      ====================================================================== */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 cols: Prominent Aashirwaad Newsroom / Editor's Special */}
          <div className="lg:col-span-7 bg-white border border-[#E8D7C3] rounded-3xl overflow-hidden shadow-sm flex flex-col justify-between">
            <div>
              <div className="relative h-52 sm:h-60 w-full">
                <img
                  src="/aashirwaad-matrimony/real_indian_couple_hero.jpg"
                  alt="Aashirwaad Newsroom — Editor's Special"
                  className="w-full h-full object-cover object-[center_22%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/90 via-[#5E142B]/40 to-transparent flex flex-col justify-end p-5 sm:p-6 text-white">
                  <span className="inline-flex items-center gap-1.5 w-fit bg-[#C59B27] text-[#2B1B17] text-[10px] font-extrabold uppercase tracking-wider px-3 py-0.5 rounded-full mb-1.5">
                    <BookOpen className="w-3 h-3" />
                    Aashirwaad Newsroom • Editor&apos;s Special
                  </span>
                  <h2 className="font-cinzel text-xl sm:text-2xl font-extrabold">
                    The Rishta Edit — Relationship &amp; Marriage Magazine
                  </h2>
                  <p className="text-xs text-[#F5D68E] font-semibold">
                    Better Conversations. Smarter Choices. Meaningful Relationships.
                  </p>
                </div>
              </div>
              <div className="p-5 sm:p-6 space-y-3">
                <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                  Explore editorial guides on <strong>First Date Diaries</strong>, <strong>Red Flags &amp; Green Flags</strong>, <strong>25 Questions Before You Say Yes</strong>, <strong>Myth vs Reality</strong>, interactive checklists, and anonymous expert Q&amp;A.
                </p>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold text-[#8B1E3F]">
                  {["First Date Diaries", "Red & Green Flags", "Before You Say Yes", "Ask the Expert", "Rishta Diaries"].map((tag) => (
                    <span key={tag} className="bg-[#F9F2E8] border border-[#E8D7C3] px-2.5 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="px-5 sm:px-6 pb-5 sm:pb-6">
              <Link
                href="/newsroom"
                className="w-full sm:w-auto bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition"
              >
                <span>Open Aashirwaad Newsroom</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 5 cols: Prominent Aashirwaad Compatibility Meter */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#8B1E3F] to-[#5E142B] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 bg-white/15 border border-[#F5D68E]/40 text-[#F5D68E] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full">
                <Sparkles className="w-3 h-3" />
                Signature Feature
              </span>
              <h2 className="font-cinzel text-2xl sm:text-3xl font-extrabold">
                Aashirwaad Compatibility Meter
              </h2>
              <p className="text-xs sm:text-sm text-[#F5D68E] font-semibold">
                Because finding a match begins with understanding yourself.
              </p>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                Take our structured <strong>50-Question, 10-Dimension</strong> self-assessment to discover your Relationship Readiness Score out of 100 across emotional maturity, communication, family values, financial outlook, and more.
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                <div className="bg-white/10 rounded-xl p-2.5">
                  <div className="font-cinzel text-lg font-black text-[#F5D68E]">50</div>
                  <div className="text-[10px] text-white/80">Questions</div>
                </div>
                <div className="bg-white/10 rounded-xl p-2.5">
                  <div className="font-cinzel text-lg font-black text-[#F5D68E]">10</div>
                  <div className="text-[10px] text-white/80">Dimensions</div>
                </div>
                <div className="bg-white/10 rounded-xl p-2.5">
                  <div className="font-cinzel text-lg font-black text-[#F5D68E]">100</div>
                  <div className="text-[10px] text-white/80">Point Score</div>
                </div>
              </div>
            </div>

            <Link
              href="/compatibility-meter"
              className="w-full bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold py-3 px-5 rounded-xl text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-sm transition"
            >
              <span>Take the Compatibility Test</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. OUR 5 CORE SERVICES (PDF Page 2)
      ====================================================================== */}
      <section id="services" className="py-14 sm:py-16 bg-[#F9F2E8] border-y border-[#E8D7C3] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-[#C59B27] font-extrabold">
              Our Services
            </span>
            <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#8B1E3F] mt-1">
              Complete Matchmaking &amp; Wedding Ecosystem
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {services.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="bg-white border border-[#E8D7C3] hover:border-[#8B1E3F] rounded-2xl p-5 flex flex-col justify-between shadow-2xs hover:shadow-md transition group"
              >
                <div>
                  <h3 className="font-bold text-base text-[#8B1E3F] group-hover:text-[#6E1530]">
                    {s.title}
                  </h3>
                  <p className="text-xs text-[#5C433B] mt-2 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#8B1E3F]">
                  <span>Explore</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FEATURED WEEKLY STORY/VENDOR + UPCOMING EVENTS & MEETUPS
      ====================================================================== */}
      <section id="featured" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Featured Event / Vendor */}
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-[#F9F2E8] text-[#8B1E3F] border border-[#C59B27]/40 px-3 py-1 rounded-full mb-3">
                <Star className="w-3.5 h-3.5 text-[#C59B27]" />
                Featured Weekly Spotlight
              </span>
              <h3 className="font-cinzel text-2xl font-bold text-[#2B1B17]">
                Featured Event &amp; Vendor of the Week
              </h3>
              <p className="text-sm text-[#5C433B] mt-2 leading-relaxed">
                Every week, Aashirwaad Matrimony spotlights one curated wedding vendor or dignified community celebration so families can discover trusted wedding professionals with transparent pricing.
              </p>
              <div className="mt-5 p-4 rounded-2xl bg-[#FFFDF9] border border-[#E8D7C3] space-y-1">
                <p className="text-xs font-extrabold text-[#8B1E3F] uppercase">
                  This Week&apos;s Spotlight — Royal Vedic Décor &amp; Banquet Desk
                </p>
                <p className="text-xs text-[#5C433B]">
                  End-to-end mandap styling, traditional floral décor, and curated vegetarian catering for Delhi NCR &amp; Bihar families.
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/venues"
                className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 transition"
              >
                <span>Browse Wedding Directory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/help-support?tab=business"
                className="border border-[#8B1E3F]/30 hover:border-[#8B1E3F] text-[#8B1E3F] font-bold px-4 py-2.5 rounded-xl text-xs transition"
              >
                Feature Your Brand
              </Link>
            </div>
          </div>

          {/* Upcoming Events / Meetups */}
          <div id="events" className="bg-gradient-to-br from-[#8B1E3F] to-[#65132C] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider bg-white/15 text-[#F5D68E] border border-[#F5D68E]/40 px-3 py-1 rounded-full mb-3">
                <Calendar className="w-3.5 h-3.5" />
                Upcoming Events &amp; Meetups
              </span>
              <h3 className="font-cinzel text-2xl font-bold text-white">
                Curated Family Matchmaking Meetups
              </h3>
              <p className="text-sm text-white/85 mt-2 leading-relaxed">
                Meet genuine prospective families in a warm, hosted setting. Subscribed members can book a <strong>Ticket to Meetup (₹3,000/- per person)</strong>, while Gold &amp; Diamond plans include complimentary online events.
              </p>
              <div className="mt-5 space-y-2 text-xs">
                <div className="bg-white/10 border border-white/15 rounded-xl p-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#F5D68E]">Delhi NCR Family Parichay Meetup</p>
                    <p className="text-white/80">Hosted in-person introductions • Subscribed Members</p>
                  </div>
                  <span className="font-extrabold text-white shrink-0">₹3,000/-</span>
                </div>
                <div className="bg-white/10 border border-white/15 rounded-xl p-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-[#F5D68E]">Monthly Online Matchmaking Event</p>
                    <p className="text-white/80">Included in Gold (1 event) &amp; Diamond (3 events)</p>
                  </div>
                  <span className="font-extrabold text-[#F5D68E] shrink-0">Included</span>
                </div>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/plans"
                className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 transition"
              >
                <span>Book Ticket / Choose Plan</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/donation"
                className="bg-white/15 hover:bg-white/25 text-white font-bold px-4 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 transition"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-[#F5D68E]" />
                <span>Support Community Weddings</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. TRUST, PRIVACY & CONSENT SAFEGUARDS
      ====================================================================== */}
      <section className="py-14 bg-[#F9F2E8] border-y border-[#E8D7C3] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-[#C59B27] font-extrabold">
              Privacy &amp; Safety
            </span>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#8B1E3F] mt-1">
              Built Around Consent, Screening &amp; Dignity
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-center">
            {[
              {
                icon: ShieldCheck,
                title: "Mobile & Email Screening",
                desc: "Every registration undergoes mobile & email confirmation plus ₹100 nominal authentication.",
              },
              {
                icon: Lock,
                title: "Consent-Only Family Photo",
                desc: "Family photos and private contact details remain hidden until you explicitly grant consent.",
              },
              {
                icon: Users,
                title: "Admin-Moderated Messages",
                desc: "Message Centre is supervised by our admin desk and ChatBox unlocks only after mutual consent.",
              },
              {
                icon: Flag,
                title: "Report Profile or Incident",
                desc: "Dedicated incident reporting desk with fast review and block controls for every member.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white border border-[#E8D7C3] rounded-2xl p-6 shadow-2xs">
                <div className="w-11 h-11 mx-auto rounded-full bg-[#F9F2E8] text-[#8B1E3F] flex items-center justify-center mb-3">
                  <item.icon className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#2B1B17] mb-1">{item.title}</h4>
                <p className="text-xs text-[#5C433B] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. FAQ SECTION
      ====================================================================== */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        <div className="text-center mb-8">
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#8B1E3F]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, idx) => (
            <div key={f.q} className="bg-white border border-[#E8D7C3] rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-bold text-sm text-[#2B1B17] hover:text-[#8B1E3F] cursor-pointer"
              >
                <span>{f.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#8B1E3F] shrink-0 transition-transform ${
                    openFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-[#5C433B] leading-relaxed border-t border-[#F4EAE0] pt-3">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
