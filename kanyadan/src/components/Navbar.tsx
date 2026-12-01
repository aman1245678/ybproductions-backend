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
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFindMatchesOpen, setMobileFindMatchesOpen] = useState(false);
  const [mobileVenuesOpen, setMobileVenuesOpen] = useState(false);
  const [mobileWeddingMgmtOpen, setMobileWeddingMgmtOpen] = useState(false);

  return (
    <header className="nav-fade-down sticky top-0 z-50 w-full select-none shadow-[0_4px_24px_rgba(255,137,23,0.22)] bg-[#1A0202]">
      {/* 1. TOP UTILITY BAR (Deep Dark Maroon #1A0202) */}
      <div className="bg-[#1A0202] text-stone-300 text-[11px] py-1.5 px-4 sm:px-6 lg:px-8 border-b border-[#FF8917]/25">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          {/* Left: Phone | Email | Platform Tag */}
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
            <span className="text-[#FF8917]/50 hidden md:inline">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-stone-400">
              <MapPin className="w-3 h-3 text-[#FF8917]" />
              <span>India&apos;s Trusted Dowry-Free Platform</span>
            </span>
          </div>

          {/* Right: Download App | Help & Support | English */}
          <div className="flex items-center gap-3 sm:gap-4 text-stone-300 font-medium">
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
              <span>English</span>
              <ChevronDown className="w-3 h-3 text-stone-400" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN NAVIGATION ROW (Pure Obsidian Black #000000) */}
      <div className="bg-[#1A0202]/95 backdrop-blur-md border-b border-[#FF8917]/25 py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center shrink-0 group">
            <img
              src="/kanyadan/logo.png?v=3"
              alt="AASHIRWAAD Weddings"
              className="h-10 sm:h-11 md:h-12 w-auto object-contain transition duration-200 group-hover:scale-[1.03]"
            />
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 text-xs xl:text-sm font-semibold text-stone-200 whitespace-nowrap">
            {/* 1. Home */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#FF8917] to-[#E07107] hover:from-[#FFA03D] hover:to-[#FF8917] text-white font-bold px-4 py-1.5 rounded-full shadow-[0_0_16px_rgba(255,137,23,0.45)] transition shrink-0"
            >
              <Home className="w-3.5 h-3.5 text-white" />
              <span>Home</span>
            </Link>

            {/* 2. FIND MATCHES */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 py-2 text-stone-200 hover:text-[#FF8917] transition font-semibold cursor-pointer"
              >
                <span>Find Matches</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FF8917] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <div className="absolute top-full left-0 w-48 bg-[#240505] rounded-xl shadow-[0_14px_36px_rgba(0,0,0,0.85)] border border-[#FF8917]/35 py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1">
                <Link
                  href="/register?zone=dowry-free"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Dowry-Free Zone
                </Link>
                <Link
                  href="/register?zone=regular"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Regular Matches
                </Link>
                <Link
                  href="/plans"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Premium / VIP Matches
                </Link>
              </div>
            </div>

            {/* 3. VENUES & VENDORS DIRECTORY */}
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
                <Link
                  href="/venues?category=INVITATIONS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Invitations &amp; Favors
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

            {/* 4. WEDDING MANAGEMENT */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 py-2 text-stone-200 hover:text-[#FF8917] transition font-semibold cursor-pointer"
              >
                <span>Wedding Management</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#FF8917] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              <div className="absolute top-full left-0 w-56 bg-[#240505] rounded-xl shadow-[0_14px_36px_rgba(0,0,0,0.85)] border border-[#FF8917]/35 py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1">
                <Link
                  href="/packages"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Wedding Packages
                </Link>
                <Link
                  href="/vendors"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Pandal &amp; Marriage Halls
                </Link>
                <Link
                  href="/vendors/join"
                  className="block px-4 py-2 text-xs font-semibold text-stone-200 hover:text-white hover:bg-[#FF8917]/20 transition"
                >
                  Vendor Partner
                </Link>
                <div className="my-1 border-t border-[#FF8917]/25" />
                <Link
                  href="/business-inquiry"
                  className="block px-4 py-2 text-xs font-bold text-[#FF8917] hover:bg-[#FF8917]/20 transition"
                >
                  Business &amp; Event Inquiry
                </Link>
              </div>
            </div>
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0 whitespace-nowrap">
            {/* Login Outline Button */}
            <Link
              href="/register"
              className="smooth-btn border border-[#FF8917]/60 hover:border-[#FF8917] bg-[#240505] hover:bg-[#FF8917]/15 text-stone-100 hover:text-white rounded-full px-4 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <User className="w-3.5 h-3.5 text-[#FF8917]" />
              <span>Login</span>
            </Link>

            {/* Register Profile Crimson Button */}
            <Link
              href="/register"
              className="smooth-btn bg-gradient-to-r from-[#FF8917] to-[#E07107] hover:from-[#FFA03D] hover:to-[#FF8917] text-white font-bold rounded-full px-4 py-1.5 text-xs flex items-center gap-1.5 shadow-[0_0_18px_rgba(255,137,23,0.4)] transition-all cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-white" />
              <span>Register Profile</span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden">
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
        <div className="lg:hidden bg-[#1A0202] border-b border-[#FF8917]/30 px-5 pt-3 pb-6 space-y-2 text-sm text-stone-200 shadow-2xl max-h-[85vh] overflow-y-auto">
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
              <span>Find Matches</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-stone-400 transition-transform ${
                  mobileFindMatchesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {mobileFindMatchesOpen && (
              <div className="p-1 space-y-0.5 bg-[#1A0202] text-xs">
                <Link
                  href="/register?zone=dowry-free"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Dowry-Free Zone
                </Link>
                <Link
                  href="/register?zone=regular"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Regular Matches
                </Link>
                <Link
                  href="/plans"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Premium / VIP Matches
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
                  href="/venues?category=MEHENDI_ARTISTS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Mehendi Artists
                </Link>
                <Link
                  href="/venues?category=ENTERTAINMENT"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  DJ, Music &amp; Entertainment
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
                  Wedding Packages
                </Link>
                <Link
                  href="/vendors"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Pandal &amp; Marriage Halls
                </Link>
                <Link
                  href="/vendors/join"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-stone-200 font-medium"
                >
                  Vendor Partner
                </Link>
                <Link
                  href="/business-inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#FF8917]/15 text-[#FF8917] font-bold border-t border-[#FF8917]/20"
                >
                  Business &amp; Event Inquiry
                </Link>
              </div>
            )}
          </div>

          <div className="pt-3 flex flex-col gap-2">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center bg-gradient-to-r from-[#FF8917] to-[#E07107] text-white font-bold py-2.5 rounded-full shadow-md text-xs"
            >
              Register Profile
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
