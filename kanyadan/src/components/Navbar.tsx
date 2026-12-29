"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Mail,
  Headphones,
  ChevronDown,
  User,
  UserPlus,
  Flag,
  Shield,
  Sparkles,
} from "lucide-react";
import { WEDDING_MANAGEMENT_CATEGORIES } from "@/lib/plans-config";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileWeddingOpen, setMobileWeddingOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    try {
      setIsLoggedIn(Boolean(localStorage.getItem("aashirwaad_my_profile")));
    } catch {}
  }, []);

  const closeAllMobile = () => {
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileWeddingOpen(false);
    setMobileCategoriesOpen(false);
  };

  return (
    <header className="nav-fade-down sticky top-0 z-50 w-full select-none shadow-sm bg-[#FFFDF9] border-b border-[#E8D7C3]">
      {/* 1. CLEAN LIGHT TOPBAR */}
      <div className="bg-[#8B1E3F] text-[#FFFDF9] text-[11px] py-1.5 px-3 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <Link
            href="/partner-register"
            className="inline-flex items-center gap-1.5 text-[#F5D68E] hover:text-white font-semibold transition truncate"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Register as Business Partner / Business Vendor</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4 font-medium shrink-0">
            <Link
              href="/help-support"
              className="inline-flex items-center gap-1 hover:text-[#F5D68E] transition"
            >
              <Headphones className="w-3.5 h-3.5 text-[#F5D68E]" />
              <span>Help &amp; Support</span>
            </Link>
            <span className="text-white/30 hidden sm:inline">|</span>
            <Link
              href="/report"
              className="hidden sm:inline-flex items-center gap-1 hover:text-[#F5D68E] transition"
            >
              <Flag className="w-3 h-3 text-[#F5D68E]" />
              <span>Report Profile or Incident</span>
            </Link>
            <span className="text-white/30">|</span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION ROW */}
      <div className="bg-[#FFFDF9]/95 backdrop-blur-md py-2 px-3 sm:px-5 lg:px-6">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between gap-2.5">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <img
              src="/aashirwaad-matrimony/logo-royal.svg?v=2"
              alt="AASHIRWAAD Matrimony"
              className="h-11 sm:h-12 w-auto object-contain transition duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Navigation — Strictly Single-Line */}
          <nav className="hidden xl:flex items-center gap-3 2xl:gap-4 text-[12.5px] font-semibold text-[#2B1B17] whitespace-nowrap">
            <Link href="/" className="hover:text-[#8B1E3F] transition whitespace-nowrap">
              Home
            </Link>

            <Link href="/about" className="hover:text-[#8B1E3F] transition whitespace-nowrap">
              About
            </Link>

            <Link href="/how-it-works" className="hover:text-[#8B1E3F] transition whitespace-nowrap">
              How it Works
            </Link>

            <Link href="/our-differentiator" className="hover:text-[#8B1E3F] transition whitespace-nowrap">
              Differentiator
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 py-2 hover:text-[#8B1E3F] transition cursor-pointer whitespace-nowrap"
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8B1E3F] group-hover:rotate-180 transition-transform duration-200 shrink-0" />
              </button>

              <div className="absolute top-full left-0 w-[640px] bg-white rounded-2xl shadow-2xl border border-[#E8D7C3] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 p-5 grid grid-cols-12 gap-5">
                {/* Left: Service Descriptions */}
                <div className="col-span-5 space-y-1.5 border-r border-[#F0E4D6] pr-4">
                  <Link
                    href="/services?type=matrimonial"
                    className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] text-xs font-bold text-[#2B1B17] hover:text-[#8B1E3F] transition"
                  >
                    Matrimonial Services
                  </Link>
                  <Link
                    href="/services?type=verification"
                    className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] text-xs font-bold text-[#2B1B17] hover:text-[#8B1E3F] transition"
                  >
                    Background Verification
                  </Link>
                  <Link
                    href="/services?type=astroconnect"
                    className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] text-xs font-bold text-[#2B1B17] hover:text-[#8B1E3F] transition"
                  >
                    AstroConnect
                  </Link>
                  <Link
                    href="/venues"
                    className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] text-xs font-bold text-[#8B1E3F] transition"
                  >
                    Wedding Management →
                  </Link>
                  <Link
                    href="/services?type=counselling"
                    className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] text-xs font-bold text-[#2B1B17] hover:text-[#8B1E3F] transition"
                  >
                    Marriage Counselling
                  </Link>
                </div>

                {/* Right: 14 Wedding Management Dropdown Items */}
                <div className="col-span-7">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#C59B27] mb-2">
                    Wedding Management Directory
                  </p>
                  <div className="grid grid-cols-2 gap-1">
                    {WEDDING_MANAGEMENT_CATEGORIES.map((cat) => (
                      <Link
                        key={cat}
                        href={`/venues?vendorType=${encodeURIComponent(cat)}`}
                        className="px-2.5 py-1.5 rounded-lg hover:bg-[#F9F2E8] text-[11px] font-medium text-[#4A352E] hover:text-[#8B1E3F] transition truncate"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Categories / Classifications Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 py-2 hover:text-[#8B1E3F] transition cursor-pointer whitespace-nowrap"
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#8B1E3F] group-hover:rotate-180 transition-transform duration-200 shrink-0" />
              </button>

              <div className="absolute top-full left-0 w-64 bg-white rounded-2xl shadow-2xl border border-[#E8D7C3] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 p-3 space-y-1">
                <Link
                  href="/categories?type=regular"
                  className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] transition"
                >
                  <div className="text-xs font-bold text-[#2B1B17]">1. Regular Wedding</div>
                  <div className="text-[10px] text-[#6E544B]">Traditional ceremonies &amp; gatherings</div>
                </Link>
                <Link
                  href="/categories?type=premium"
                  className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] transition"
                >
                  <div className="text-xs font-bold text-[#8B1E3F]">2. Premium Wedding</div>
                  <div className="text-[10px] text-[#6E544B]">Exclusive, lavish VIP celebrations</div>
                </Link>
                <Link
                  href="/categories?type=simple"
                  className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] transition"
                >
                  <div className="text-xs font-bold text-[#2B1B17]">3. Simple Wedding</div>
                  <div className="text-[10px] text-[#6E544B]">Modest &amp; dignified union</div>
                </Link>
                <Link
                  href="/categories?type=community"
                  className="block px-3 py-2 rounded-xl hover:bg-[#F9F2E8] transition"
                >
                  <div className="text-xs font-bold text-[#2B1B17]">4. Community / Group Wedding</div>
                  <div className="text-[10px] text-[#6E544B]">Inclusive &amp; economical celebrations</div>
                </Link>
              </div>
            </div>

            <Link href="/plans" className="hover:text-[#8B1E3F] transition whitespace-nowrap">
              Plans
            </Link>

            <Link href="/newsroom" className="hover:text-[#8B1E3F] transition whitespace-nowrap">
              Editor&apos;s Specials
            </Link>

            <Link href="/compatibility-meter" className="hover:text-[#8B1E3F] transition whitespace-nowrap">
              Compatibility Meter
            </Link>
          </nav>

          {/* Right Action Buttons (Desktop) — Login / Register 2-Option Dropdown */}
          <div className="hidden sm:flex items-center gap-2 shrink-0 whitespace-nowrap">
            {isLoggedIn && (
              <Link
                href="/account"
                className="inline-flex items-center gap-1.5 border border-[#8B1E3F]/30 hover:border-[#8B1E3F] bg-[#F9F2E8] text-[#8B1E3F] font-bold px-3 py-1.5 rounded-full text-xs transition whitespace-nowrap"
              >
                <User className="w-3.5 h-3.5 shrink-0" />
                <span>My Account</span>
              </Link>
            )}
            <div className="relative group">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-3.5 py-1.5 rounded-full text-xs shadow-sm transition cursor-pointer whitespace-nowrap"
              >
                <UserPlus className="w-3.5 h-3.5 shrink-0" />
                <span>Login / Register</span>
                <ChevronDown className="w-3.5 h-3.5 text-[#F5D68E] group-hover:rotate-180 transition-transform duration-200 shrink-0" />
              </button>
              <div className="absolute right-0 top-full mt-1.5 w-60 bg-white rounded-2xl shadow-2xl border border-[#E8D7C3] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 p-2 space-y-1">
                <Link
                  href="/register"
                  className="block px-3.5 py-2.5 rounded-xl hover:bg-[#F9F2E8] transition"
                >
                  <div className="text-xs font-extrabold text-[#8B1E3F]">Prospective Candidate</div>
                  <div className="text-[10px] text-[#5C433B]">Matrimonial profile registration</div>
                </Link>
                <Link
                  href="/partner-register"
                  className="block px-3.5 py-2.5 rounded-xl hover:bg-[#F9F2E8] transition"
                >
                  <div className="text-xs font-extrabold text-[#2B1B17]">Business Partner / Vendor</div>
                  <div className="text-[10px] text-[#5C433B]">Venues, vendors, pandits &amp; experts</div>
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="xl:hidden p-2 rounded-xl bg-[#F9F2E8] border border-[#E8D7C3] text-[#8B1E3F] hover:bg-[#8B1E3F] hover:text-white transition cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* 3. MOBILE RESPONSIVE DRAWER */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#FFFDF9] border-t border-[#E8D7C3] shadow-xl max-h-[82vh] overflow-y-auto px-4 py-4 space-y-2">
          <div className="grid grid-cols-1 gap-2 pb-3 border-b border-[#E8D7C3]">
            {isLoggedIn && (
              <Link
                href="/account"
                onClick={closeAllMobile}
                className="flex items-center justify-center gap-1.5 bg-[#F9F2E8] border border-[#8B1E3F]/30 text-[#8B1E3F] font-bold py-2.5 rounded-xl text-xs"
              >
                <User className="w-3.5 h-3.5" />
                <span>My Account</span>
              </Link>
            )}
            <Link
              href="/register"
              onClick={closeAllMobile}
              className="flex items-center justify-center gap-1.5 bg-[#8B1E3F] text-white font-bold py-2.5 rounded-xl text-xs"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Register — Prospective Candidate</span>
            </Link>
            <Link
              href="/partner-register"
              onClick={closeAllMobile}
              className="flex items-center justify-center gap-1.5 bg-[#C59B27] text-[#2B1B17] font-extrabold py-2.5 rounded-xl text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Register — Business Partner / Vendor</span>
            </Link>
          </div>

          <Link href="/" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#2B1B17] hover:bg-[#F9F2E8]">
            Home
          </Link>
          <Link href="/about" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#2B1B17] hover:bg-[#F9F2E8]">
            About Us
          </Link>
          <Link href="/how-it-works" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#2B1B17] hover:bg-[#F9F2E8]">
            How it Works
          </Link>
          <Link href="/our-differentiator" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#2B1B17] hover:bg-[#F9F2E8]">
            Our Differentiator
          </Link>

          {/* Mobile Our Services Accordion */}
          <div className="rounded-xl border border-[#E8D7C3] bg-[#F9F2E8]/60 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="w-full flex items-center justify-between py-2.5 px-3 text-sm font-bold text-[#8B1E3F] cursor-pointer"
            >
              <span>Our Services</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileServicesOpen && (
              <div className="px-3 pb-3 space-y-1 text-xs">
                <Link href="/services?type=matrimonial" onClick={closeAllMobile} className="block py-1.5 text-[#2B1B17] font-semibold">
                  • Matrimonial Services
                </Link>
                <Link href="/services?type=verification" onClick={closeAllMobile} className="block py-1.5 text-[#2B1B17] font-semibold">
                  • Background Verification
                </Link>
                <Link href="/services?type=astroconnect" onClick={closeAllMobile} className="block py-1.5 text-[#2B1B17] font-semibold">
                  • AstroConnect
                </Link>
                <Link href="/services?type=counselling" onClick={closeAllMobile} className="block py-1.5 text-[#2B1B17] font-semibold">
                  • Marriage Counselling
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileWeddingOpen((v) => !v)}
                  className="w-full flex items-center justify-between py-1.5 font-bold text-[#8B1E3F] cursor-pointer"
                >
                  <span>• Wedding Management (14 Categories)</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${mobileWeddingOpen ? "rotate-180" : ""}`} />
                </button>
                {mobileWeddingOpen && (
                  <div className="pl-3 space-y-1 border-l-2 border-[#C59B27]/50">
                    {WEDDING_MANAGEMENT_CATEGORIES.map((cat) => (
                      <Link
                        key={cat}
                        href={`/venues?vendorType=${encodeURIComponent(cat)}`}
                        onClick={closeAllMobile}
                        className="block py-1 text-[11px] text-[#5C433B]"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile Categories Accordion */}
          <div className="rounded-xl border border-[#E8D7C3] bg-[#F9F2E8]/60 overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileCategoriesOpen((v) => !v)}
              className="w-full flex items-center justify-between py-2.5 px-3 text-sm font-bold text-[#8B1E3F] cursor-pointer"
            >
              <span>Categories (Classifications)</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${mobileCategoriesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileCategoriesOpen && (
              <div className="px-3 pb-3 space-y-1.5 text-xs">
                <Link href="/categories?type=regular" onClick={closeAllMobile} className="block py-1 text-[#2B1B17] font-semibold">
                  • 1. Regular Wedding
                </Link>
                <Link href="/categories?type=premium" onClick={closeAllMobile} className="block py-1 text-[#2B1B17] font-semibold">
                  • 2. Premium Wedding
                </Link>
                <Link href="/categories?type=simple" onClick={closeAllMobile} className="block py-1 text-[#2B1B17] font-semibold">
                  • 3. Simple Wedding
                </Link>
                <Link href="/categories?type=community" onClick={closeAllMobile} className="block py-1 text-[#2B1B17] font-semibold">
                  • 4. Community / Group Wedding
                </Link>
              </div>
            )}
          </div>

          <Link href="/plans" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#2B1B17] hover:bg-[#F9F2E8]">
            Choose a Plan
          </Link>
          <Link href="/newsroom" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#2B1B17] hover:bg-[#F9F2E8]">
            Editor&apos;s Specials
          </Link>
          <Link href="/compatibility-meter" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#8B1E3F] hover:bg-[#F9F2E8]">
            Compatibility Meter (50 Questions)
          </Link>
          <Link href="/help-support" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#2B1B17] hover:bg-[#F9F2E8]">
            Help &amp; Support / Speak to an Expert
          </Link>
          <Link href="/donation" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#8B1E3F] hover:bg-[#F9F2E8]">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              Community Wedding Donation
            </span>
          </Link>
          <Link href="/partner-register" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-bold text-sm text-[#8B1E3F] hover:bg-[#F9F2E8]">
            Register as Business Partner / Business Vendor
          </Link>
          <Link href="/report" onClick={closeAllMobile} className="block py-2.5 px-3 rounded-xl font-semibold text-sm text-[#5C433B] hover:bg-[#F9F2E8]">
            Report Profile or Incident
          </Link>
        </div>
      )}
    </header>
  );
}
