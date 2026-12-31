"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

type ServiceKey = "matrimonial" | "verification" | "astroconnect" | "counselling";

const SERVICE_DESCRIPTIONS: Record<
  ServiceKey,
  {
    badge: string;
    title: string;
    subtitle: string;
    image: string;
    paragraphs: string[];
    highlights: string[];
  }
> = {
  matrimonial: {
    badge: "Matrimonial Services",
    title: "Matrimonial Services",
    subtitle: "Thoughtful, Consent-First Matchmaking for Individuals & Families",
    image: "/aashirwaad-matrimony/herosection.jpg?v=3",
    paragraphs: [
      "Aashirwaad Matrimony goes beyond conventional listing portals by combining structured profile creation, multi-level verification, wedding category preferences, and mutual-consent privacy controls.",
      "Members can discover compatible matches across four distinct wedding categories (Regular, Premium, Simple, and Community/Group Weddings) and evaluate compatibility using our Instant Compatibility Meter, shortlist wishlist, and admin-moderated communication tools.",
    ],
    highlights: [
      "Four clear wedding categories aligned with family expectations and budgets.",
      "Consent-gated family photograph visibility and direct ChatBox.",
      "Shortlist notifications & smart reminders so promising matches are never missed.",
      "Alumni & educational institution fields to reconnect with old associations.",
    ],
  },
  verification: {
    badge: "Background Verification (Optional Paid Service)",
    title: "Third-Party Background Verification",
    subtitle: "Optional Independent External Scrutiny Available as a Separate Paid Service",
    image: "/aashirwaad-matrimony/cat-regular.jpg",
    paragraphs: [
      "In addition to our standard platform profile screening, Aashirwaad Matrimony facilitates optional third-party Background Verification for families who wish to conduct an independent external scrutiny of a prospective bride or groom before finalising a matrimonial alliance.",
      "This is a separate, optional paid service available on request at an additional charge. Families can register for third-party verification to independently cross-check key personal, residential, educational, or employment particulars through external verification specialists, giving both families added peace of mind.",
    ],
    highlights: [
      "Separate optional paid service — distinct from our standard platform onboarding checks.",
      "Facilitates independent third-party scrutiny of education, employment & address credentials.",
      "Completely confidential — reports are shared exclusively with the requesting family.",
      "Available for both prospective brides and grooms on request via our support desk.",
    ],
  },
  astroconnect: {
    badge: "AstroConnect",
    title: "AstroConnect — Pre-Scheduled Astrology Consultation",
    subtitle: "Traditional Vedic Guidance & Horoscope Insights for Informed Decisions",
    image: "/aashirwaad-matrimony/cat-simple.jpg",
    paragraphs: [
      "For individuals and families who value astrological guidance while making matrimonial decisions, Aashirwaad Matrimony offers pre-scheduled AstroConnect consultations with experienced, vetted astrologers.",
      "Complimentary AstroConnect sessions are included in our Gold (2 sessions) and Diamond (5 sessions) membership plans, and individual consultation packages are also available on request.",
    ],
    highlights: [
      "Pre-scheduled private consultations for Kundali Milan & compatibility guidance.",
      "2 free sessions included in Gold Plan & 5 free sessions in Diamond Plan.",
      "Individual standalone AstroConnect packages also available.",
      "Offered as guidance and support alongside personal judgement.",
    ],
  },
  counselling: {
    badge: "Marriage Counselling",
    title: "Professional Marriage Counselling",
    subtitle: "Pre-Marital & Family Guidance for Lifelong Harmony",
    image: "/aashirwaad-matrimony/cat-community.jpg",
    paragraphs: [
      "Recognising that a successful marriage requires understanding, open communication, and mutual adjustment, Aashirwaad Matrimony provides access to professional marriage counselling services.",
      "Our counselling sessions help prospective couples and families navigate expectations, lifestyle alignment, and important conversations before and after marriage in a confidential, supportive environment.",
    ],
    highlights: [
      "Confidential pre-marital counselling for prospective brides and grooms.",
      "Family expectation alignment and communication guidance.",
      "Available as individual standalone packages on request.",
      "Conducted by qualified, experienced relationship & family counsellors.",
    ],
  },
};

function ServicesContent() {
  const searchParams = useSearchParams();
  const rawType = (searchParams.get("type") || "matrimonial").toLowerCase();
  const activeKey: ServiceKey =
    rawType === "verification" ||
    rawType === "astroconnect" ||
    rawType === "counselling"
      ? (rawType as ServiceKey)
      : "matrimonial";

  const active = SERVICE_DESCRIPTIONS[activeKey];

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Service Switcher Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { key: "matrimonial", label: "Matrimonial Services", icon: HeartHandshake },
            { key: "verification", label: "Background Verification", icon: ShieldCheck },
            { key: "astroconnect", label: "AstroConnect", icon: Sparkles },
            { key: "counselling", label: "Marriage Counselling", icon: Users },
          ].map((tab) => (
            <Link
              key={tab.key}
              href={`/services?type=${tab.key}`}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition ${
                activeKey === tab.key
                  ? "bg-[#8B1E3F] text-white shadow-sm"
                  : "bg-white border border-[#E8D7C3] text-[#5C433B] hover:border-[#8B1E3F] hover:text-[#8B1E3F]"
              }`}
            >
              <tab.icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </Link>
          ))}
        </div>

        {/* Clean Description Card with Rich Wedding Photograph */}
        <article className="bg-white border border-[#E8D7C3] rounded-3xl overflow-hidden shadow-sm">
          <div className="relative h-56 sm:h-72 w-full bg-[#F9F2E8]">
            <img
              src={active.image}
              alt={active.title}
              className="w-full h-full object-cover object-[center_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/85 via-[#5E142B]/30 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
              <span className="inline-block w-fit text-[10px] font-extrabold uppercase tracking-widest bg-white/95 text-[#8B1E3F] px-3 py-1 rounded-full mb-2">
                {active.badge}
              </span>
              <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold">
                {active.title}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#F5D68E] mt-1">
                {active.subtitle}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-6">

          <div className="space-y-4 text-sm sm:text-base text-[#2B1B17] leading-relaxed">
            {active.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-5 space-y-3">
            <h2 className="font-cinzel text-sm font-extrabold uppercase tracking-wider text-[#8B1E3F]">
              Key Highlights
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2B1B17]">
              {active.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8B1E3F] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/plans"
              className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 transition"
            >
              <span>View Membership Plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/how-it-works"
              className="border border-[#8B1E3F]/35 hover:border-[#8B1E3F] text-[#8B1E3F] font-bold px-5 py-2.5 rounded-xl text-xs transition"
            >
              Read How It Works
            </Link>
          </div>
          </div>
        </article>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFDF9] py-16 text-center text-sm text-[#5C433B]">
          Loading service details...
        </div>
      }
    >
      <ServicesContent />
    </Suspense>
  );
}
