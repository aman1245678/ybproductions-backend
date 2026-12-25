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
      title: "REGULAR ZONE",
      subtitle: "Thoughtful Everyday Family Matchmaking",
      desc: "Designed for genuine individuals and families looking for compatible matches based on education, career, values, and location.",
      cta: "Explore Regular Zone",
      href: "/matches?zone=regular",
      badge: "Most Active",
    },
    {
      title: "PREMIUM ZONE",
      subtitle: "Curated & Priority Introductions",
      desc: "Higher-touch matchmaking with expanded connection limits, AstroConnect sessions, online events, and relationship manager guidance.",
      cta: "Explore Premium Zone",
      href: "/matches?zone=vip",
      badge: "Priority",
    },
    {
      title: "SIMPLE WEDDINGS",
      subtitle: "Graceful, Minimalist Celebrations",
      desc: "For families who value meaningful rituals, intimacy, and dignified celebrations without unnecessary extravagance.",
      cta: "Explore Simple Weddings",
      href: "/matches?zone=simple",
      badge: "Dignified",
    },
    {
      title: "GROUP / COMMUNITY WEDDINGS",
      subtitle: "Samuhik Vivah with Full Respect",
      desc: "Well-organized community wedding ceremonies bringing families together with shared hospitality, transparency, and joy.",
      cta: "Join Community Weddings",
      href: "/community-wedding",
      badge: "Samuhik Vivah",
    },
  ];

  const services = [
    {
      title: "Matrimonial Services",
      desc: "Structured matchmaking across Regular, Premium, Simple, and Community zones with privacy-first controls.",
      href: "/matches",
    },
    {
      title: "Background Verification",
      desc: "Multi-step screening including mobile & email confirmation, ID review, and optional education/family reference checks.",
      href: "/about#verification",
    },
    {
      title: "AstroConnect",
      desc: "Connect with experienced astrologers for horoscope guidance and compatibility insights — included in Gold & Diamond or standalone.",
      href: "/help-support?tab=matchmaking&service=AstroConnect",
    },
    {
      title: "Wedding Management",
      desc: "14 specialized wedding categories — from venues, décor, and catering to music band, mehndi, jewellery, and travel.",
      href: "/venues",
    },
    {
      title: "Marriage Counselling",
      desc: "Confidential pre-marital and family counselling sessions to help couples build strong communication and alignment.",
      href: "/help-support?tab=matchmaking&service=Marriage%20Counselling",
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
          1. HERO SECTION (Light Royal Maroon & Ivory Elegance)
      ====================================================================== */}
      <section className="relative w-full min-h-[560px] sm:min-h-[640px] flex items-end justify-center pt-28 sm:pt-40 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <img
          src="/aashirwaad-matrimony/herosection.jpg?v=3"
          alt="Aashirwaad Matrimony Royal Indian Wedding Couple"
          className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
        />
        {/* Clear Royal Maroon Bottom Vignette so couple photo stays bright & vivid */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/90 via-[#5E142B]/30 to-transparent" />

        <div className="relative z-10 w-full max-w-5xl mx-auto text-center space-y-5">
          <div className="space-y-2.5 max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#8B1E3F] text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              Aashirwaad Matrimony
            </span>
            <h1 className="font-playfair text-3xl sm:text-5xl md:text-[54px] font-bold text-white leading-tight drop-shadow-md">
              Not Just a Match.{" "}
              <span className="text-[#F5D68E]">A Relationship That Matters.</span>
            </h1>
            <p className="text-sm sm:text-base text-[#FFFDF9]/90 font-normal max-w-2xl mx-auto">
              Where genuine people meet, families connect with privacy and consent, and lifelong relationships begin.
            </p>
          </div>

          {/* Search Form Widget (Light Ivory Card) */}
          <form
            onSubmit={handleSearch}
            className="bg-[#FFFDF9]/98 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-5 border border-[#C59B27]/50 text-left"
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
              className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition inline-flex items-center gap-1.5"
            >
              <span>Register Free</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/plans"
              className="bg-white/95 hover:bg-white text-[#8B1E3F] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition"
            >
              Choose a Plan
            </Link>
            <Link
              href="/help-support"
              className="bg-[#8B1E3F]/90 hover:bg-[#8B1E3F] border border-[#F5D68E]/60 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-md transition inline-flex items-center gap-1.5"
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
            { label: "Our Services", href: "#services" },
            { label: "Categories", href: "#classifications" },
            { label: "Choose a Plan", href: "/plans" },
            { label: "Featured Stories", href: "#featured" },
            { label: "Upcoming Meetups", href: "#events" },
            { label: "Speak to an Expert", href: "/help-support" },
            { label: "My Account", href: "/account" },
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
          3. CLASSIFICATIONS (With Explanation & Click Button — PDF Page 1)
      ====================================================================== */}
      <section id="classifications" className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest text-[#C59B27] font-extrabold">
            Classifications
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-[#8B1E3F] mt-1">
            Choose Your Wedding &amp; Matchmaking Zone
          </h2>
          <p className="text-sm text-[#5C433B] mt-2">
            Every family has a unique vision — select the category that matches your values and preferences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {classifications.map((c) => (
            <div
              key={c.title}
              className="bg-white border border-[#E8D7C3] hover:border-[#8B1E3F] rounded-2xl p-6 flex flex-col justify-between shadow-xs hover:shadow-lg transition"
            >
              <div>
                <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider bg-[#F9F2E8] text-[#8B1E3F] border border-[#C59B27]/40 px-2.5 py-0.5 rounded-full mb-3">
                  {c.badge}
                </span>
                <h3 className="font-cinzel text-lg font-extrabold text-[#8B1E3F]">
                  {c.title}
                </h3>
                <p className="text-xs font-bold text-[#C59B27] mt-0.5 mb-2.5">
                  {c.subtitle}
                </p>
                <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                  {c.desc}
                </p>
              </div>
              <Link
                href={c.href}
                className="mt-5 w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-2.5 px-4 rounded-xl text-xs inline-flex items-center justify-center gap-1.5 transition"
              >
                <span>{c.cta}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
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
