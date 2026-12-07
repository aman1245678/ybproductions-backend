"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Home,
  User,
  UserPlus,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  Smartphone,
  Headphones,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { BROWSE_FILTER_MENU } from "@/lib/matches-data";

type BrowseKey = keyof typeof BROWSE_FILTER_MENU;

const BROWSE_PARAM_MAP: Record<BrowseKey, string> = {
  "Mother Tongue": "motherTongue",
  Caste: "caste",
  Religion: "religion",
  City: "city",
  Occupation: "occupation",
  State: "city",
  NRI: "city",
  College: "college",
};

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFindMatchesOpen, setMobileFindMatchesOpen] = useState(false);
  const [mobileVenuesOpen, setMobileVenuesOpen] = useState(false);
  const [mobileWeddingMgmtOpen, setMobileWeddingMgmtOpen] = useState(false);
  const [mobileLoginOpen, setMobileLoginOpen] = useState(false);
  const [desktopLoginOpen, setDesktopLoginOpen] = useState(false);
  const [activeBrowseCat, setActiveBrowseCat] = useState<BrowseKey>("Caste");

  return (
    <header className="nav-fade-down sticky top-0 z-50 w-full select-none shadow-[0_4px_24px_rgba(255,137,23,0.2)] bg-[#1A0202]">
      {/* 1. TOP UTILITY BAR */}
      <div className="bg-[#1A0202] text-stone-300 text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#FF8917]/25">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-2">
          {/* Left: Phone | Email | Official Tagline */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-1 text-stone-200 hover:text-[#FF8917] font-medium transition"
            >
              <Phone className="w-3 h-3 text-[#FF8917]" />
              <span>+91 98765 43210</span>
            </a>
            <span className="text-[#FF8917]/50 hidden sm:inline">|</span>
            <a
              href="mailto:support@aashirwaadweddings.com"
              className="hidden sm:inline-flex items-center gap-1 text-stone-200 hover:text-[#FF8917] font-medium transition"
            >
              <Mail className="w-3 h-3 text-[#FF8917]" />
              <span>support@aashirwaadweddings.com</span>
            </a>
            <span className="text-[#FF8917]/50 hidden lg:inline">|</span>
            <span className="hidden lg:inline-flex items-center gap-1 text-[#FF8917] font-semibold">
              <MapPin className="w-3 h-3 text-[#FF8917]" />
              <span>
                India&apos;s First Matrimonial Platform with a Dowry-Free Zone
              </span>
            </span>
          </div>

          {/* Right: Download App | Help & Support | Language */}
          <div className="flex items-center gap-3 sm:gap-4 text-stone-300 font-medium shrink-0">
            <Link
              href="/register"
              className="inline-flex items-center gap-1 hover:text-[#FF8917] transition"
            >
              <Smartphone className="w-3 h-3 text-[#FF8917]" />
              <span>Download App</span>
            </Link>
            <span className="text-[#FF8917]/50">|</span>
            <Link
              href="/business-inquiry"
              className="inline-flex items-center gap-1 hover:text-[#FF8917] transition"
            >
              <Headphones className="w-3 h-3 text-[#FF8917]" />
              <span>Help &amp; Support</span>
            </Link>
            <span className="text-[#FF8917]/50 hidden sm:inline">|</span>
            <div className="hidden sm:inline-flex items-center gap-1 text-stone-300 cursor-pointer hover:text-[#FF8917]">
              <span>English / हिंदी</span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION ROW */}
      <div className="bg-[#1A0202]/95 backdrop-blur-md border-b border-[#FF8917]/25 py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-2 xl:gap-4">
          {/* Brand Logo (Transparent Silver-White Directly on Dark #1A0202 Header) */}
          <Link href="/" className="flex items-center shrink-0 group">
            <img
              src="/aashirwaad-matrimony/logo.png?v=6"
              alt="AASHIRWAAD Weddings"
              className="h-11 sm:h-12 md:h-14 w-auto object-contain drop-shadow-[0_2px_10px_rgba(255,255,255,0.18)] transition duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-5 text-xs font-semibold text-stone-200 whitespace-nowrap">
            {/* 1. Home */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#FF8917] to-[#E07107] hover:from-[#FFA03D] hover:to-[#FF8917] text-[#1A0202] font-extrabold px-3.5 py-1.5 rounded-full shadow-[0_0_16px_rgba(255,137,23,0.4)] transition shrink-0"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>

            {/* 2. FIND MATCHES (Zones + Jeevansathi-style Browse Profiles By Filter) */}
            <div className="relative group">
              <Link
                href="/matches"
                className="flex items-center gap-1 py-2 text-stone-200 hover:text-[#FF8917] transition font-semibold cursor-pointer"
              >
                <span>Find Matches</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FF8917] group-hover:rotate-180 transition-transform duration-200" />
              </Link>

              {/* Mega Filter Panel (Zones + Browse Profiles By) */}
              <div className="absolute top-full left-0 w-[620px] bg-[#240505] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] border border-[#FF8917]/40 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1 overflow-hidden">
                {/* Top Zone Row */}
                <div className="bg-[#1A0202] px-4 py-2.5 border-b border-[#FF8917]/25 flex items-center flex-wrap gap-2">
                  <span className="text-[10px] uppercase tracking-wider font-bold text-stone-400 mr-1">
                    Select Zone:
                  </span>
                  <Link
                    href="/matches?zone=dowry-free"
                    className="px-3 py-1 rounded-full bg-[#FF8917]/15 border border-[#FF8917]/50 text-[#FF8917] hover:bg-[#FF8917] hover:text-[#1A0202] text-[11px] font-bold transition"
                  >
                    Dowry-Free Zone
                  </Link>
                  <Link
                    href="/matches?zone=regular"
                    className="px-3 py-1 rounded-full bg-[#2C0808] border border-[#FF8917]/30 text-stone-200 hover:border-[#FF8917] hover:text-[#FF8917] text-[11px] font-semibold transition"
                  >
                    Regular Zone
                  </Link>
                  <Link
                    href="/matches?zone=vip"
                    className="px-3 py-1 rounded-full bg-[#2C0808] border border-[#FF8917]/30 text-stone-200 hover:border-[#FF8917] hover:text-[#FF8917] text-[11px] font-semibold transition"
                  >
                    Premium / VIP Zone
                  </Link>
                  <Link
                    href="/matches?zone=community-wedding"
                    className="px-3 py-1 rounded-full bg-[#2C0808] border border-[#FF8917]/30 text-stone-200 hover:border-[#FF8917] hover:text-[#FF8917] text-[11px] font-semibold transition"
                  >
                    Community Wedding Zone
                  </Link>
                </div>

                {/* Jeevansathi-Style 2-Column Browse Profiles By */}
                <div className="grid grid-cols-12 min-h-[260px]">
                  {/* Left Category Column */}
                  <div className="col-span-4 bg-[#1D0303] border-r border-[#FF8917]/20 py-2">
                    <div className="px-3.5 py-1 text-[10px] uppercase tracking-wider text-stone-500 font-bold">
                      Browse Profiles By
                    </div>
                    {(Object.keys(BROWSE_FILTER_MENU) as BrowseKey[]).map(
                      (catKey) => (
                        <button
                          key={catKey}
                          type="button"
                          onMouseEnter={() => setActiveBrowseCat(catKey)}
                          onClick={() => setActiveBrowseCat(catKey)}
                          className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                            activeBrowseCat === catKey
                              ? "bg-[#FF8917]/20 text-[#FF8917]"
                              : "text-stone-300 hover:text-white hover:bg-[#FF8917]/10"
                          }`}
                        >
                          <span>{catKey}</span>
                          <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                        </button>
                      )
                    )}
                  </div>

                  {/* Right Values Grid */}
                  <div className="col-span-8 p-4">
                    <div className="text-[11px] uppercase tracking-wider font-bold text-[#FF8917] mb-2.5">
                      Filter by {activeBrowseCat}
                    </div>
                    <div className="grid grid-cols-3 gap-x-3 gap-y-2">
                      {BROWSE_FILTER_MENU[activeBrowseCat].map((val) => (
                        <Link
                          key={val}
                          href={`/matches?${BROWSE_PARAM_MAP[activeBrowseCat]}=${encodeURIComponent(
                            val
                          )}`}
                          className="text-xs text-stone-200 hover:text-[#FF8917] font-medium truncate transition"
                        >
                          {val}
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#FF8917]/20">
                      <Link
                        href="/matches"
                        className="text-xs font-bold text-[#FF8917] hover:underline"
                      >
                        Open Full Match Filters →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. VENUES & VENDORS */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 py-2 text-stone-200 hover:text-[#FF8917] transition font-semibold cursor-pointer"
              >
                <span>Venues &amp; Vendors</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FF8917] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <div className="absolute top-full left-0 w-56 bg-[#240505] rounded-xl shadow-[0_14px_36px_rgba(0,0,0,0.85)] border border-[#FF8917]/35 py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1">
                <Link
                  href="/venues?category=WEDDING_VENUES"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  List of Wedding Venues
                </Link>
                <Link
                  href="/venues?category=PHOTOGRAPHERS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Wedding Photographers
                </Link>
                <Link
                  href="/venues?category=MAKEUP_ARTISTS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Bridal Makeup Artists
                </Link>
                <Link
                  href="/venues?category=DECORATORS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Wedding Decorators
                </Link>
                <Link
                  href="/venues?category=CATERERS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Wedding Caterers
                </Link>
                <Link
                  href="/venues?category=MEHENDI_ARTISTS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Mehendi Artists
                </Link>
                <Link
                  href="/venues?category=ENTERTAINMENT"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  DJ, Music &amp; Entertainment
                </Link>
                <div className="my-1 border-t border-[#FF8917]/25" />
                <Link
                  href="/venues"
                  className="block px-4 py-2 text-xs font-bold text-[#FF8917] hover:bg-[#FF8917]/20 transition"
                >
                  View All Venues &amp; Vendors
                </Link>
              </div>
            </div>

            {/* 4. WEDDING MANAGEMENT (Filter by Service & Budget) */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 py-2 text-stone-200 hover:text-[#FF8917] transition font-semibold cursor-pointer"
              >
                <span>Wedding Management</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FF8917] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <div className="absolute top-full left-0 w-60 bg-[#240505] rounded-xl shadow-[0_14px_36px_rgba(0,0,0,0.85)] border border-[#FF8917]/35 py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1">
                <Link
                  href="/packages"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Wedding Packages &amp; Budget Filter
                </Link>
                <Link
                  href="/packages#wedding-filter"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Find Services (Pandit, Pandal, Decor)
                </Link>
                <Link
                  href="/community-wedding"
                  className="block px-4 py-2 text-xs font-bold text-[#FF8917] hover:bg-[#FF8917]/20 transition"
                >
                  Register for Community Wedding
                </Link>
                <Link
                  href="/vendor-login"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Vendor Partner Portal
                </Link>
              </div>
            </div>

            {/* 5. BUSINESS & EVENT INQUIRY (Separate Top-Level Button) */}
            <Link
              href="/business-inquiry"
              className="py-2 text-stone-200 hover:text-[#FF8917] transition font-semibold"
            >
              Business &amp; Event Inquiry
            </Link>

            {/* 6. CHOOSE A PLAN (Separate Subscription & Plans Link) */}
            <Link
              href="/plans"
              className="py-2 text-[#FF8917] hover:text-white transition font-bold"
            >
              Choose a Plan
            </Link>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2 shrink-0 whitespace-nowrap">
            {/* Login Dropdown (Click + Hover: Matrimonial Match / Vendor) */}
            <div
              className="relative group"
              onMouseLeave={() => setDesktopLoginOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDesktopLoginOpen((prev) => !prev)}
                className="smooth-btn border border-[#FF8917]/70 hover:border-[#FF8917] bg-[#240505] hover:bg-[#FF8917]/15 text-stone-100 hover:text-white rounded-full px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <User className="w-3.5 h-3.5 text-[#FF8917]" />
                <span>Login</span>
                <ChevronDown className={`w-3 h-3 text-stone-400 group-hover:text-[#FF8917] transition-transform ${desktopLoginOpen ? "rotate-180" : ""}`} />
              </button>

              <div
                className={`absolute top-full right-0 mt-1 w-56 bg-[#240505] rounded-xl shadow-[0_14px_36px_rgba(0,0,0,0.9)] border border-[#FF8917]/45 py-1.5 z-50 transition-all duration-150 ${
                  desktopLoginOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0"
                }`}
              >
                <Link
                  href="/register"
                  onClick={() => setDesktopLoginOpen(false)}
                  className="block px-4 py-2.5 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  <div>Matrimonial Match</div>
                  <div className="text-[10px] text-stone-400 font-normal">Bride / Groom profile login</div>
                </Link>
                <div className="my-1 border-t border-[#FF8917]/20" />
                <Link
                  href="/vendor-login"
                  onClick={() => setDesktopLoginOpen(false)}
                  className="block px-4 py-2.5 text-xs font-bold text-[#FF8917] hover:bg-[#FF8917]/20 transition"
                >
                  <div>Vendor Login</div>
                  <div className="text-[10px] text-stone-300 font-normal">Self-service partner listing portal</div>
                </Link>
              </div>
            </div>

            {/* Register Profile Button */}
            <Link
              href="/register"
              className="smooth-btn bg-gradient-to-r from-[#FF8917] to-[#E07107] hover:from-[#FFA03D] hover:to-[#FF8917] text-[#1A0202] font-extrabold rounded-full px-4 py-1.5 text-xs flex items-center gap-1.5 shadow-[0_0_18px_rgba(255,137,23,0.4)] transition-all cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Register Profile</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-stone-200 hover:bg-[#FF8917]/15 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#1A0202] border-b border-[#FF8917]/30 px-5 pt-3 pb-6 space-y-2 text-sm text-stone-200 shadow-2xl max-h-[85vh] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-white font-bold bg-[#FF8917]/20 border border-[#FF8917]"
          >
            <Home className="w-4 h-4 text-[#FF8917]" />
            <span>Home</span>
          </Link>

          {/* Find Matches */}
          <div className="border border-[#FF8917]/25 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileFindMatchesOpen(!mobileFindMatchesOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-white bg-[#260606]"
            >
              <span>Find Matches (Zones &amp; Filters)</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                  mobileFindMatchesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileFindMatchesOpen && (
              <div className="p-1 space-y-0.5 bg-[#1A0202] text-xs">
                <Link
                  href="/matches?zone=dowry-free"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-[#FF8917] font-bold"
                >
                  Dowry-Free Zone
                </Link>
                <Link
                  href="/matches?zone=regular"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Regular Zone
                </Link>
                <Link
                  href="/matches?zone=vip"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Premium / VIP Zone
                </Link>
                <Link
                  href="/matches?zone=community-wedding"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Community Wedding Zone
                </Link>
                <Link
                  href="/community-wedding"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-[#FF8917] font-bold"
                >
                  Register for Community Wedding
                </Link>
                <Link
                  href="/matches"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-semibold border-t border-[#FF8917]/20"
                >
                  Browse Profiles by Caste / Religion / City
                </Link>
              </div>
            )}
          </div>

          {/* Venues & Vendors */}
          <div className="border border-[#FF8917]/25 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileVenuesOpen(!mobileVenuesOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-white bg-[#260606]"
            >
              <span>Venues &amp; Vendors</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                  mobileVenuesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileVenuesOpen && (
              <div className="p-1 space-y-0.5 bg-[#1A0202] text-xs">
                <Link
                  href="/venues?category=WEDDING_VENUES"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  List of Wedding Venues
                </Link>
                <Link
                  href="/venues?category=PHOTOGRAPHERS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Wedding Photographers
                </Link>
                <Link
                  href="/venues?category=MAKEUP_ARTISTS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Bridal Makeup Artists
                </Link>
                <Link
                  href="/venues?category=DECORATORS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Wedding Decorators
                </Link>
                <Link
                  href="/venues?category=CATERERS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Wedding Caterers
                </Link>
                <Link
                  href="/venues"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-[#FF8917] font-bold border-t border-[#FF8917]/20"
                >
                  View All Venues &amp; Vendors
                </Link>
              </div>
            )}
          </div>

          {/* Wedding Management */}
          <div className="border border-[#FF8917]/25 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileWeddingMgmtOpen(!mobileWeddingMgmtOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-white bg-[#260606]"
            >
              <span>Wedding Management</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                  mobileWeddingMgmtOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileWeddingMgmtOpen && (
              <div className="p-1 space-y-0.5 bg-[#1A0202] text-xs">
                <Link
                  href="/packages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Wedding Packages &amp; Budget Filter
                </Link>
                <Link
                  href="/packages#wedding-filter"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Find Services (Pandit, Pandal, Decor)
                </Link>
                <Link
                  href="/vendor-login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Vendor Partner Portal
                </Link>
              </div>
            )}
          </div>

          {/* Separate Mobile Links: Business Inquiry + Choose a Plan + Login */}
          <Link
            href="/business-inquiry"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl border border-[#FF8917]/25 bg-[#260606] text-xs font-bold text-white"
          >
            Business &amp; Event Inquiry
          </Link>

          <Link
            href="/plans"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3.5 py-2.5 rounded-xl border border-[#FF8917]/40 bg-[#260606] text-xs font-bold text-[#FF8917]"
          >
            Choose a Plan (Subscriptions)
          </Link>

          <div className="border border-[#FF8917]/25 rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileLoginOpen(!mobileLoginOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-white bg-[#260606]"
            >
              <span>Login (Match / Vendor)</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                  mobileLoginOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileLoginOpen && (
              <div className="p-1 space-y-0.5 bg-[#1A0202] text-xs">
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Matrimonial Match Login
                </Link>
                <Link
                  href="/vendor-login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-[#FF8917] font-bold"
                >
                  Vendor Partner Login
                </Link>
              </div>
            )}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-gradient-to-r from-[#FF8917] to-[#E07107] text-[#1A0202] font-extrabold py-2.5 rounded-full shadow-md text-xs"
            >
              Register Profile
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
