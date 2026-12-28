"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Sparkles } from "lucide-react";

type CatKey = "regular" | "premium" | "simple" | "community";

const CATEGORIES: Record<
  CatKey,
  {
    num: string;
    title: string;
    badge: string;
    image: string;
    description: string;
  }
> = {
  regular: {
    num: "1",
    title: "1. REGULAR WEDDING",
    badge: "Regular Wedding",
    image: "/aashirwaad-matrimony/cat-regular.jpg",
    description:
      "A traditional wedding celebration with customary ceremonies, rituals and a comfortable gathering of family members, relatives and friends. Ideal for those who prefer a conventional wedding with all the usual celebrations and arrangements.",
  },
  premium: {
    num: "2",
    title: "2. PREMIUM WEDDING",
    badge: "Premium Wedding",
    image: "/aashirwaad-matrimony/cat-premium.jpg",
    description:
      "An exclusive, lavish and sophisticated wedding experience for families who aspire to celebrate in an elaborate style. Suitable for those who prefer VIP or elite arrangements, premium venues, luxurious hospitality and grand celebrations.",
  },
  simple: {
    num: "3",
    title: "3. SIMPLE WEDDING",
    badge: "Simple Wedding",
    image: "/aashirwaad-matrimony/cat-simple.jpg",
    description:
      "A modest and dignified wedding focused on the sacred bond of marriage rather than extravagant expenditure. Particularly suitable for individuals and families who believe in keeping wedding expenses to an absolute minimum, firmly without any expectation of dowry or extravagant gifts.",
  },
  community: {
    num: "4",
    title: "4. COMMUNITY / GROUP WEDDING",
    badge: "Community / Group Wedding",
    image: "/aashirwaad-matrimony/cat-community.jpg",
    description:
      "An inclusive and economical wedding concept for like-minded couples and families who prefer an intimate celebration with only immediate family members and close relatives. Participating couples may mutually agree to solemnise their marriages on the same day and at the same venue, sharing the overall arrangements while retaining their individual wedding ceremonies. An ideal choice for those who value simplicity, togetherness and sensible expenditure.",
  },
};

function CategoriesContent() {
  const searchParams = useSearchParams();
  const raw = (searchParams.get("type") || "all").toLowerCase();
  const selectedKey: CatKey | null =
    raw === "regular" || raw === "premium" || raw === "simple" || raw === "community"
      ? (raw as CatKey)
      : null;

  const listToRender = selectedKey
    ? [CATEGORIES[selectedKey]]
    : Object.values(CATEGORIES);

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2.5">
          <span className="inline-flex items-center gap-1.5 bg-[#F9F2E8] border border-[#C59B27]/45 text-[#8B1E3F] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            Wedding Categories
          </span>
          <h1 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-[#8B1E3F]">
            CHOOSE YOUR PREFERRED WEDDING CATEGORY
          </h1>
          <p className="text-sm text-[#5C433B] leading-relaxed">
            Every family has its own preferences, traditions and expectations when it comes to celebrating a wedding. At Aashirwaad Matrimony, we have introduced four distinct wedding categories to help candidates find prospective matches whose wedding preferences and outlook are broadly aligned.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/categories"
            className={`px-4 py-2 rounded-full text-xs font-bold transition ${
              !selectedKey
                ? "bg-[#8B1E3F] text-white"
                : "bg-white border border-[#E8D7C3] text-[#5C433B] hover:border-[#8B1E3F]"
            }`}
          >
            All 4 Categories
          </Link>
          {(Object.keys(CATEGORIES) as CatKey[]).map((key) => (
            <Link
              key={key}
              href={`/categories?type=${key}`}
              className={`px-4 py-2 rounded-full text-xs font-bold transition ${
                selectedKey === key
                  ? "bg-[#8B1E3F] text-white"
                  : "bg-white border border-[#E8D7C3] text-[#5C433B] hover:border-[#8B1E3F]"
              }`}
            >
              {CATEGORIES[key].badge}
            </Link>
          ))}
        </div>

        {/* Pure Visual + Description Cards (NO Form) */}
        <div className={`grid grid-cols-1 ${selectedKey ? "max-w-3xl mx-auto" : "md:grid-cols-2"} gap-6`}>
          {listToRender.map((cat) => (
            <article
              key={cat.title}
              className="bg-white border border-[#E8D7C3] rounded-3xl overflow-hidden shadow-sm"
            >
              <div className={`w-full ${selectedKey ? "h-72 sm:h-96" : "h-60 sm:h-64"} bg-[#F9F2E8] overflow-hidden`}>
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 space-y-2.5">
                <h2 className="font-cinzel text-xl sm:text-2xl font-extrabold text-[#8B1E3F]">
                  {cat.title}
                </h2>
                <p className="text-sm sm:text-base text-[#2B1B17] leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Exact IMPORTANT Statement */}
        <div className="bg-[#F9F2E8] border-l-4 border-[#8B1E3F] rounded-2xl p-6 shadow-2xs">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8B1E3F] mb-1.5">
            IMPORTANT
          </p>
          <p className="text-sm sm:text-base font-semibold text-[#2B1B17] leading-relaxed">
            &ldquo;Aashirwaad Matrimony does not promote or encourage dowry in any form. Our wedding categories are intended solely to help candidates identify families with similar preferences regarding the scale, style and estimated expenditure of wedding celebrations. The sanctity of marriage and compatibility between two individuals remain our foremost considerations.&rdquo;
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFDF9] py-16 text-center text-sm text-[#5C433B]">
          Loading wedding categories...
        </div>
      }
    >
      <CategoriesContent />
    </Suspense>
  );
}
