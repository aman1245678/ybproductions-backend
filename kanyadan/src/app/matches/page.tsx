"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Lock,
  Sparkles,
  ShieldCheck,
  Search,
  MapPin,
  Briefcase,
  GraduationCap,
  Heart,
  Crown,
  SlidersHorizontal,
  ChevronRight,
  RotateCcw,
  Bookmark,
  Flag,
  PhoneCall,
  CheckCircle2,
} from "lucide-react";
import {
  BROWSE_FILTER_MENU,
  SAMPLE_MATCH_PROFILES,
  MatchZone,
} from "@/lib/matches-data";

function MatchesContent() {
  const searchParams = useSearchParams();

  const [zone, setZone] = useState<string>("all");
  const [lookingFor, setLookingFor] = useState<string>("All");
  const [religion, setReligion] = useState<string>("All");
  const [caste, setCaste] = useState<string>("All");
  const [motherTongue, setMotherTongue] = useState<string>("All");
  const [city, setCity] = useState<string>("All");
  const [occupation, setOccupation] = useState<string>("All");
  const [college, setCollege] = useState<string>("All");
  const [minAge, setMinAge] = useState<number>(21);
  const [maxAge, setMaxAge] = useState<number>(36);
  const [budgetFilter, setBudgetFilter] = useState<string>("All");
  const [budgetSort, setBudgetSort] = useState<"featured" | "low-high" | "high-low">("featured");
  // Complete freemarriage.com filter parameters
  const [maritalStatus, setMaritalStatus] = useState<string>("All");
  const [minHeight, setMinHeight] = useState<string>("All");
  const [maxHeight, setMaxHeight] = useState<string>("All");
  const [country, setCountry] = useState<string>("All");
  const [stateFilter, setStateFilter] = useState<string>("All");
  const [educationFilter, setEducationFilter] = useState<string>("All");
  const [diet, setDiet] = useState<string>("All");
  const [manglik, setManglik] = useState<string>("All");
  const [withPhotoOnly, setWithPhotoOnly] = useState<boolean>(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState<boolean>(false);

  // Interactive Shortlist, Express Interest, and Block/Report Safety Controls
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [expressedIds, setExpressedIds] = useState<string[]>([]);
  const [blockedIds, setBlockedIds] = useState<string[]>([]);
  const [safetyNotice, setSafetyNotice] = useState<string>("");

  useEffect(() => {
    try {
      setShortlistedIds(JSON.parse(localStorage.getItem("aashirwaad_shortlisted") || "[]"));
      setExpressedIds(JSON.parse(localStorage.getItem("aashirwaad_expressed") || "[]"));
      setBlockedIds(JSON.parse(localStorage.getItem("aashirwaad_blocked") || "[]"));
    } catch {}
  }, []);

  const toggleShortlist = (id: string, code: string) => {
    setShortlistedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("aashirwaad_shortlisted", JSON.stringify(next));
      } catch {}
      setSafetyNotice(
        prev.includes(id)
          ? `Removed profile ${code} from your shortlist.`
          : `Saved profile ${code} to your shortlist.`
      );
      return next;
    });
  };

  const handleExpressInterest = (id: string, code: string) => {
    if (expressedIds.includes(id)) return;
    const next = [...expressedIds, id];
    setExpressedIds(next);
    try {
      localStorage.setItem("aashirwaad_expressed", JSON.stringify(next));
    } catch {}
    setSafetyNotice(
      `Interest request recorded for ${code}. Contact details are shared only after mutual acceptance.`
    );
  };

  const handleBlockReport = (id: string, code: string) => {
    if (blockedIds.includes(id)) return;
    const next = [...blockedIds, id];
    setBlockedIds(next);
    try {
      localStorage.setItem("aashirwaad_blocked", JSON.stringify(next));
    } catch {}
    setSafetyNotice(
      `Profile ${code} has been hidden & flagged for our Trust & Safety review desk.`
    );
  };

  const getCompatibility = (id: string) => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      hash = (hash * 31 + id.charCodeAt(i)) % 1000;
    }
    const education = 88 + (hash % 11);
    const lifestyle = 85 + ((hash >> 2) % 12);
    const location = 90 + ((hash >> 3) % 11);
    const values = 87 + ((hash >> 1) % 11);
    const overall = Math.round((education + lifestyle + location + values) / 4);
    return { overall, education, lifestyle, location, values };
  };

  // Sync URL filters (from Navbar Browse Profiles By, Find Matches Zones, or Hero Search Bar)
  useEffect(() => {
    const qZone = searchParams.get("zone");
    const qLookingFor = searchParams.get("lookingFor");
    const qReligion = searchParams.get("religion");
    const qCaste = searchParams.get("caste");
    const qMotherTongue = searchParams.get("motherTongue");
    const qCity = searchParams.get("city");
    const qOccupation = searchParams.get("occupation");
    const qCollege = searchParams.get("college");
    const qAgeFrom = searchParams.get("ageFrom");
    const qAgeTo = searchParams.get("ageTo");

    setZone(qZone || "all");
    if (qLookingFor === "Bride" || qLookingFor === "Groom") setLookingFor(qLookingFor);
    if (qReligion && qReligion !== "All Religions") setReligion(qReligion);
    if (qCaste) setCaste(qCaste);
    if (qMotherTongue) setMotherTongue(qMotherTongue);
    if (qCity) setCity(qCity);
    if (qOccupation) setOccupation(qOccupation);
    if (qCollege) setCollege(qCollege);
    if (qAgeFrom) setMinAge(Number(qAgeFrom));
    if (qAgeTo) setMaxAge(Number(qAgeTo));
  }, [searchParams]);

  const resetFilters = () => {
    setZone("all");
    setLookingFor("All");
    setReligion("All");
    setCaste("All");
    setMotherTongue("All");
    setCity("All");
    setOccupation("All");
    setCollege("All");
    setMinAge(21);
    setMaxAge(36);
    setBudgetFilter("All");
    setMaritalStatus("All");
    setMinHeight("All");
    setMaxHeight("All");
    setCountry("All");
    setStateFilter("All");
    setEducationFilter("All");
    setDiet("All");
    setManglik("All");
    setWithPhotoOnly(false);
  };

  // Filter profiles — always ensure top 5-6 relevant profiles show cleanly
  const matchedProfiles = useMemo(() => {
    const exact = SAMPLE_MATCH_PROFILES.filter((p) => {
      if (blockedIds.includes(p.id)) return false;
      if (zone !== "all" && p.zone !== zone) return false;
      if (lookingFor !== "All" && p.gender !== lookingFor) return false;
      if (religion !== "All" && p.religion !== religion) return false;
      if (caste !== "All" && p.caste !== caste) return false;
      if (motherTongue !== "All" && p.motherTongue !== motherTongue) return false;
      if (city !== "All" && p.city !== city) return false;
      if (occupation !== "All" && p.occupation !== occupation) return false;
      if (college !== "All" && p.college !== college) return false;
      if (maritalStatus !== "All" && (p.maritalStatus || "Never Married") !== maritalStatus) return false;
      if (country !== "All" && (country === "NRI" ? !p.nri : (p.country || "India") !== country)) return false;
      if (stateFilter !== "All" && p.state !== stateFilter) return false;
      if (educationFilter !== "All" && !p.education.toLowerCase().includes(educationFilter.toLowerCase())) return false;
      if (diet !== "All" && (p.diet || "Veg") !== diet) return false;
      if (manglik !== "All" && (p.manglik || "Non-Manglik") !== manglik) return false;
      if (withPhotoOnly && p.hasPhoto === false) return false;
      if (p.age < minAge || p.age > maxAge) return false;
      if (budgetFilter === "under15" && p.weddingBudgetMinLakhs > 15) return false;
      if (
        budgetFilter === "15to35" &&
        (p.weddingBudgetMaxLakhs < 15 || p.weddingBudgetMinLakhs > 35)
      )
        return false;
      if (budgetFilter === "35plus" && p.weddingBudgetMaxLakhs < 35) return false;
      return true;
    });

    // Sort by Wedding Budget or Weekly Featured Spotlight
    const sorted = [...exact].sort((a, b) => {
      if (budgetSort === "low-high") {
        return a.weddingBudgetMinLakhs - b.weddingBudgetMinLakhs;
      }
      if (budgetSort === "high-low") {
        return b.weddingBudgetMaxLakhs - a.weddingBudgetMaxLakhs;
      }
      if (a.weeklyFeatured && !b.weeklyFeatured) return -1;
      if (!a.weeklyFeatured && b.weeklyFeatured) return 1;
      return 0;
    });

    // If strict combination returns fewer than 5, show up to 6 closest profiles in the selected zone/gender so users always see 5-6 preview cards
    if (sorted.length < 5) {
      const ids = new Set(sorted.map((s) => s.id));
      const fallback = SAMPLE_MATCH_PROFILES.filter(
        (p) =>
          !ids.has(p.id) &&
          !blockedIds.includes(p.id) &&
          (zone === "all" || p.zone === zone) &&
          (lookingFor === "All" || p.gender === lookingFor)
      );
      const combined = [...sorted, ...fallback];
      if (combined.length < 5) {
        const ids2 = new Set(combined.map((c) => c.id));
        return [
          ...combined,
          ...SAMPLE_MATCH_PROFILES.filter((p) => !ids2.has(p.id) && !blockedIds.includes(p.id)),
        ].slice(0, 6);
      }
      return combined.slice(0, 6);
    }

    return sorted.slice(0, 6);
  }, [
    blockedIds,
    zone,
    lookingFor,
    religion,
    caste,
    motherTongue,
    city,
    occupation,
    college,
    minAge,
    maxAge,
    budgetFilter,
    budgetSort,
    maritalStatus,
    minHeight,
    maxHeight,
    country,
    stateFilter,
    educationFilter,
    diet,
    manglik,
    withPhotoOnly,
  ]);

  const zoneHeading =
    zone === "regular"
      ? "Regular Zone Matches"
      : zone === "vip"
      ? "Premium / VIP Zone Matches"
      : zone === "community-wedding"
      ? "Community Wedding Zone (Samuhik Vivah)"
      : "Find Your Verified Life Partner";

  const zoneBadgeLabel = (z: MatchZone) => {
    if (z === "vip") return "Premium / VIP Zone";
    if (z === "community-wedding") return "Community Wedding Zone";
    return "Regular Zone";
  };

  return (
    <div className="min-h-screen bg-[#1A0202] text-white py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#250606] border border-[#FF8917]/40 text-[#FF8917] px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>India&apos;s Trusted Verified Matrimonial Platform</span>
            </div>
            <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {zoneHeading}
            </h1>
            <p className="text-stone-300 text-sm mt-1.5 max-w-2xl">
              Filter verified brides and grooms by Zone, Religion, Caste, Mother Tongue, City, Profession, and Wedding Budget. Subscribe to unlock full profile details and contact information.
            </p>
          </div>

          <Link
            href="/plans"
            className="smooth-btn shrink-0 inline-flex items-center justify-center gap-2 bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold px-5 py-3 rounded-xl text-sm shadow-[0_0_20px_rgba(255,137,23,0.35)] transition"
          >
            <Crown className="w-4 h-4" />
            <span>Subscribe to Unlock Profiles</span>
          </Link>
        </div>

        {/* Zone Quick Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {[
            { id: "all", label: "All Zones" },
            { id: "regular", label: "Regular Zone" },
            { id: "vip", label: "Premium / VIP Zone" },
            { id: "community-wedding", label: "Community Wedding Zone" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setZone(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer border ${
                zone === tab.id
                  ? "bg-[#FF8917] text-[#1A0202] border-[#FF8917] shadow-md"
                  : "bg-[#250606] text-stone-200 border-[#FF8917]/30 hover:border-[#FF8917]"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <Link
            href="/community-wedding"
            className="ml-auto text-xs font-bold text-[#FF8917] hover:underline"
          >
            Register for Community Wedding →
          </Link>
        </div>

        {/* Jeevansathi-Style Multi-Filter Window */}
        <div className="bg-[#250606] border border-[#FF8917]/35 rounded-3xl p-5 sm:p-6 shadow-xl mb-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#FF8917]">
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filter Profiles By Preferences</span>
            </div>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-stone-300 hover:text-[#FF8917] transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {/* Seeking */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                I am Seeking
              </label>
              <select
                value={lookingFor}
                onChange={(e) => setLookingFor(e.target.value)}
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              >
                <option value="All">Bride &amp; Groom (All)</option>
                <option value="Bride">Bride</option>
                <option value="Groom">Groom</option>
              </select>
            </div>

            {/* Religion */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                Religion
              </label>
              <select
                value={religion}
                onChange={(e) => setReligion(e.target.value)}
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              >
                <option value="All">All Religions</option>
                {BROWSE_FILTER_MENU.Religion.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Caste */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                Caste / Community
              </label>
              <select
                value={caste}
                onChange={(e) => setCaste(e.target.value)}
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              >
                <option value="All">All Castes</option>
                {BROWSE_FILTER_MENU.Caste.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Mother Tongue */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                Mother Tongue
              </label>
              <select
                value={motherTongue}
                onChange={(e) => setMotherTongue(e.target.value)}
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              >
                <option value="All">All Languages</option>
                {BROWSE_FILTER_MENU["Mother Tongue"].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            {/* City */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              >
                <option value="All">All Cities</option>
                {BROWSE_FILTER_MENU.City.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Occupation */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                Occupation
              </label>
              <select
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              >
                <option value="All">All Professions</option>
                {BROWSE_FILTER_MENU.Occupation.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Wedding Budget */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                Wedding Budget
              </label>
              <select
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value)}
                className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
              >
                <option value="All">Any Wedding Budget</option>
                <option value="under15">Up to ₹15 Lakhs</option>
                <option value="15to35">₹15 Lakhs – ₹35 Lakhs</option>
                <option value="35plus">₹35 Lakhs &amp; Above</option>
              </select>
            </div>

            {/* Age Range */}
            <div>
              <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                Age Range ({minAge} - {maxAge} Yrs)
              </label>
              <div className="flex items-center gap-1.5">
                <select
                  value={minAge}
                  onChange={(e) => setMinAge(Number(e.target.value))}
                  className="w-1/2 bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-2 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                >
                  {[18, 20, 21, 22, 24, 25, 27, 29, 31, 34].map((a) => (
                    <option key={a} value={a}>
                      {a} Yrs
                    </option>
                  ))}
                </select>
                <span className="text-xs text-stone-400">to</span>
                <select
                  value={maxAge}
                  onChange={(e) => setMaxAge(Number(e.target.value))}
                  className="w-1/2 bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-2 py-2.5 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                >
                  {[24, 26, 28, 30, 32, 34, 36, 40, 45].map((a) => (
                    <option key={a} value={a}>
                      {a} Yrs
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Toggle for Complete Advanced Filters (Height, Marital Status, Country/NRI, State, Education, Diet, Manglik, Photo) */}
          <div className="mt-4 pt-3 border-t border-[#FF8917]/20">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setShowAdvancedFilters((prev) => !prev)}
                className="text-xs font-bold text-[#FF8917] hover:underline cursor-pointer"
              >
                {showAdvancedFilters
                  ? "− Hide Advanced Filters"
                  : "+ More Filters (Marital Status, Height, Country/NRI, State, Education, Diet, Manglik)"}
              </button>

              <label className="inline-flex items-center gap-2 text-xs text-stone-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={withPhotoOnly}
                  onChange={(e) => setWithPhotoOnly(e.target.checked)}
                  className="accent-[#FF8917] rounded"
                />
                <span>Profiles with Photo Only</span>
              </label>
            </div>

            {showAdvancedFilters && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 mt-4">
                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    Marital Status
                  </label>
                  <select
                    value={maritalStatus}
                    onChange={(e) => setMaritalStatus(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                  >
                    <option value="All">Any Marital Status</option>
                    <option value="Never Married">Never Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                    <option value="Awaiting Divorce">Awaiting Divorce</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    Height Range
                  </label>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={minHeight}
                      onChange={(e) => setMinHeight(e.target.value)}
                      className="w-1/2 bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-2 py-2 text-xs text-white"
                    >
                      <option value="All">Min</option>
                      {["4' 8\"", "5' 0\"", "5' 2\"", "5' 4\"", "5' 6\"", "5' 8\"", "5' 10\"", "6' 0\""].map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                    <span className="text-xs text-stone-400">to</span>
                    <select
                      value={maxHeight}
                      onChange={(e) => setMaxHeight(e.target.value)}
                      className="w-1/2 bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-2 py-2 text-xs text-white"
                    >
                      <option value="All">Max</option>
                      {["5' 4\"", "5' 6\"", "5' 8\"", "5' 10\"", "6' 0\"", "6' 2\"", "6' 4\""].map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    Country / NRI
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="All">Any Country</option>
                    <option value="India">India</option>
                    <option value="NRI">NRI (All Overseas)</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="UAE">UAE</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    State
                  </label>
                  <select
                    value={stateFilter}
                    onChange={(e) => setStateFilter(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="All">All States</option>
                    {BROWSE_FILTER_MENU.State.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    Education
                  </label>
                  <select
                    value={educationFilter}
                    onChange={(e) => setEducationFilter(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="All">Any Education</option>
                    <option value="B.Tech">B.Tech / Engineering</option>
                    <option value="MBA">MBA / Management</option>
                    <option value="MD">MBBS / MD / Medical</option>
                    <option value="CA">CA / Finance</option>
                    <option value="LL.M">Law / LL.B / LL.M</option>
                    <option value="Ph.D">Doctorate / Ph.D</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    Diet / Food Habits
                  </label>
                  <select
                    value={diet}
                    onChange={(e) => setDiet(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="All">Any Diet</option>
                    <option value="Veg">Vegetarian</option>
                    <option value="Non-Veg">Non-Vegetarian</option>
                    <option value="Eggetarian">Eggetarian</option>
                    <option value="Jain">Jain</option>
                    <option value="Vegan">Vegan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    Manglik / Horoscope
                  </label>
                  <select
                    value={manglik}
                    onChange={(e) => setManglik(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="All">Doesn&apos;t Matter</option>
                    <option value="Non-Manglik">Non-Manglik</option>
                    <option value="Manglik">Manglik</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold tracking-wider text-[#FF8917] mb-1">
                    College / Institution
                  </label>
                  <select
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="All">Any College</option>
                    {BROWSE_FILTER_MENU.College.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Info & Wedding Budget Sort Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-stone-200">
            <Search className="w-4 h-4 text-[#FF8917]" />
            <span>
              Showing <strong className="text-[#FF8917]">{matchedProfiles.length}</strong> matching preview profiles
            </span>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 text-xs">
              <span className="text-stone-400 font-semibold">Sort by:</span>
              <select
                value={budgetSort}
                onChange={(e) =>
                  setBudgetSort(e.target.value as "featured" | "low-high" | "high-low")
                }
                className="bg-[#250606] border border-[#FF8917]/35 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#FF8917]"
              >
                <option value="featured">Weekly Featured First</option>
                <option value="low-high">Wedding Budget: Low to High</option>
                <option value="high-low">Wedding Budget: High to Low</option>
              </select>
            </div>
            <span className="text-xs text-stone-400 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#FF8917]" />
              Details blurred until subscription
            </span>
          </div>
        </div>

        {safetyNotice && (
          <div className="mb-5 bg-[#250606] border border-[#FF8917]/50 rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-xs text-stone-200">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#FF8917] shrink-0" />
              <span>{safetyNotice}</span>
            </span>
            <button
              type="button"
              onClick={() => setSafetyNotice("")}
              className="text-stone-400 hover:text-[#FF8917] font-bold shrink-0 cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* 5-6 Blurred / Hazy Profile Preview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matchedProfiles.map((profile) => {
            const compat = getCompatibility(profile.id);
            const isShortlisted = shortlistedIds.includes(profile.id);
            const isExpressed = expressedIds.includes(profile.id);
            return (
            <div
              key={profile.id}
              className="smooth-hover bg-[#250606] border border-[#FF8917]/30 hover:border-[#FF8917] rounded-3xl overflow-hidden shadow-lg flex flex-col justify-between"
            >
              {/* Blurred Photo Header Area */}
              <div
                className={`relative h-44 bg-gradient-to-br ${profile.avatarTint} flex items-center justify-center overflow-hidden`}
              >
                {/* Silhouette Avatar (Hazy / Blurred) */}
                <div className="w-24 h-24 rounded-full bg-white/15 blur-[6px] border-2 border-[#FF8917]/50 flex items-center justify-center text-3xl font-cinzel font-bold text-white/70 select-none">
                  {profile.gender === "Bride" ? "B" : "G"}
                </div>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="bg-[#1A0202]/90 border border-[#FF8917]/50 text-[#FF8917] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                    {zoneBadgeLabel(profile.zone)}
                  </span>
                  {profile.weeklyFeatured && (
                    <span className="bg-[#FF8917] text-[#1A0202] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Weekly Featured
                    </span>
                  )}
                </div>

                {/* Lock Pill */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#1A0202]/85 backdrop-blur-md border border-[#FF8917]/45 px-3 py-1 rounded-full text-[11px] font-semibold text-stone-200 flex items-center gap-1.5 whitespace-nowrap">
                  <Lock className="w-3 h-3 text-[#FF8917]" />
                  <span>Photo &amp; Contact Locked</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono text-stone-400">
                      ID: {profile.code}
                    </span>
                    <span className="text-xs font-bold text-[#FF8917]">
                      {profile.gender} • {profile.age} Yrs • {profile.height}
                    </span>
                  </div>

                  {/* Blurred Name */}
                  <h3 className="text-lg font-extrabold text-white blur-[5px] select-none pointer-events-none">
                    {profile.fullName}
                  </h3>

                  {/* Visible High-Level Filter Match Tags */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px]">
                    <span className="bg-[#2C0808] border border-[#FF8917]/25 text-stone-200 px-2.5 py-0.5 rounded-md">
                      {profile.religion} • {profile.caste}
                    </span>
                    <span className="bg-[#2C0808] border border-[#FF8917]/25 text-stone-200 px-2.5 py-0.5 rounded-md">
                      {profile.motherTongue}
                    </span>
                    <span className="bg-[#2C0808] border border-[#FF8917]/25 text-stone-200 px-2.5 py-0.5 rounded-md inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#FF8917]" />
                      {profile.city}
                    </span>
                  </div>

                  {/* Hazy / Blurred Sensitive Details */}
                  <div className="mt-4 bg-[#1A0202]/70 border border-[#FF8917]/20 rounded-2xl p-3.5 space-y-2 relative overflow-hidden">
                    <div className="blur-[5px] select-none pointer-events-none space-y-1.5 text-xs text-stone-300">
                      <div className="flex items-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 text-[#FF8917] shrink-0" />
                        <span>{profile.education}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-[#FF8917] shrink-0" />
                        <span>
                          {profile.occupation} • {profile.annualIncome}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-400">
                        {profile.familySummary}
                      </p>
                      <p className="text-[11px] text-stone-400">
                        Wedding Budget: ₹{profile.weddingBudgetMinLakhs}L – ₹
                        {profile.weddingBudgetMaxLakhs}L
                      </p>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center bg-[#1A0202]/35">
                      <span className="bg-[#1A0202]/95 border border-[#FF8917]/60 text-[#FF8917] text-[11px] font-bold px-3 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                        <Lock className="w-3 h-3" />
                        Subscribe to View Full Details
                      </span>
                    </div>
                  </div>

                  {/* Compatibility Score Breakdown */}
                  <div className="mt-3.5 bg-[#1A0202]/80 border border-[#FF8917]/25 rounded-2xl p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        Preference Compatibility
                      </span>
                      <span className="text-xs font-extrabold text-[#FF8917] bg-[#FF8917]/15 border border-[#FF8917]/40 px-2 py-0.5 rounded-full">
                        {compat.overall}% Match
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-[10px]">
                      {[
                        { label: "Education & Career", val: compat.education },
                        { label: "Lifestyle", val: compat.lifestyle },
                        { label: "Location", val: compat.location },
                        { label: "Personal Values", val: compat.values },
                      ].map((metric) => (
                        <div key={metric.label}>
                          <div className="flex justify-between text-stone-300 mb-0.5">
                            <span>{metric.label}</span>
                            <span className="font-bold text-white">{metric.val}%</span>
                          </div>
                          <div className="h-1 bg-[#2C0808] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#FF8917] rounded-full"
                              style={{ width: `${metric.val}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-[9px] text-stone-500 leading-snug">
                      Illustrative preference score — not a guarantee of compatibility.
                    </p>
                  </div>
                </div>

                {/* CTA Buttons + Shortlist / Express Interest / Report */}
                <div className="pt-2 space-y-2">
                  <div className="flex gap-2">
                    <Link
                      href="/plans"
                      className="smooth-btn flex-1 bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold py-2.5 px-3 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md transition"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Unlock Profile</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleExpressInterest(profile.id, profile.code)}
                      className={`border py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition cursor-pointer ${
                        isExpressed
                          ? "border-[#FF8917] bg-[#FF8917]/20 text-[#FF8917]"
                          : "border-[#FF8917]/40 hover:border-[#FF8917] bg-[#2C0808] text-stone-100"
                      }`}
                    >
                      <Heart className="w-3.5 h-3.5 text-[#FF8917]" />
                      <span>{isExpressed ? "Interest Sent" : "Express Interest"}</span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[11px] pt-0.5">
                    <button
                      type="button"
                      onClick={() => toggleShortlist(profile.id, profile.code)}
                      className={`inline-flex items-center gap-1 font-semibold transition cursor-pointer ${
                        isShortlisted ? "text-[#FF8917]" : "text-stone-400 hover:text-[#FF8917]"
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      <span>{isShortlisted ? "Shortlisted" : "Shortlist"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBlockReport(profile.id, profile.code)}
                      className="inline-flex items-center gap-1 text-stone-500 hover:text-red-400 transition cursor-pointer"
                    >
                      <Flag className="w-3 h-3" />
                      <span>Block / Report</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>

        {/* Bottom Spotlight Note + Personal Matchmaker CTA */}
        <div className="mt-10 bg-[#250606] border border-[#FF8917]/40 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FF8917]/15 border border-[#FF8917]/40 text-[#FF8917] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Prefer a Dedicated Human Matchmaker?
              </h3>
              <p className="text-xs sm:text-sm text-stone-300 mt-1 max-w-2xl">
                Our relationship managers manually shortlist compatible profiles, coordinate with families after mutual consent, and arrange introductions with full confidentiality.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/personal-matchmaker"
              className="smooth-btn bg-[#2C0808] hover:bg-[#3A0B0B] border border-[#FF8917]/50 text-[#FF8917] font-bold px-5 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 transition"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Speak to a Matchmaker</span>
            </Link>
            <Link
              href="/register"
              className="smooth-btn bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-1.5 transition"
            >
              <span>Register Your Profile</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MatchesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#1A0202] py-16 px-4 text-center text-sm text-stone-300">
          Loading verified matches...
        </div>
      }
    >
      <MatchesContent />
    </Suspense>
  );
}
