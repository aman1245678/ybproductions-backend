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
  ChevronDown
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileFindMatchesOpen, setMobileFindMatchesOpen] = useState(false);
  const [mobileVenuesOpen, setMobileVenuesOpen] = useState(false);
  const [mobileWeddingMgmtOpen, setMobileWeddingMgmtOpen] = useState(false);

  return (
    <header className="nav-fade-down sticky top-0 z-50 w-full select-none shadow-xs bg-white">
      
      {/* 1. TOP UTILITY BAR (Soft Pastel Mint #EAF8F1) */}
      <div className="bg-[#F7EFE5] text-stone-700 text-[11px] py-1 px-4 sm:px-6 lg:px-8 border-b border-[#C59B27]/35/50">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          
          {/* Left: Phone | Email | Platform Tag */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap">
            <a href="tel:+919876543210" className="inline-flex items-center gap-1 text-stone-700 hover:text-[#8B1E3F] font-medium transition">
              <Phone className="w-3 h-3 text-[#C59B27]" />
              <span>+91 98765 43210</span>
            </a>
            <span className="text-[#D4AF37] hidden sm:inline">|</span>
            <a href="mailto:support@aashirwaadweddings.com" className="hidden sm:inline-flex items-center gap-1 text-stone-700 hover:text-[#8B1E3F] font-medium transition">
              <Mail className="w-3 h-3 text-[#C59B27]" />
              <span>support@aashirwaadweddings.com</span>
            </a>
            <span className="text-[#D4AF37] hidden md:inline">|</span>
            <span className="hidden md:inline-flex items-center gap-1 text-stone-600">
              <MapPin className="w-3 h-3 text-[#C59B27]" />
              <span>India's Trusted Dowry-Free Platform</span>
            </span>
          </div>

          {/* Right: Download App | Help & Support | English ▾ */}
          <div className="flex items-center gap-3 sm:gap-4 text-stone-700 font-medium">
            <Link href="/register" className="inline-flex items-center gap-1 hover:text-[#8B1E3F] transition">
              <Smartphone className="w-3 h-3 text-[#C59B27]" />
              <span>Download App</span>
            </Link>
            <span className="text-[#D4AF37]">|</span>
            <Link href="/business-inquiry" className="inline-flex items-center gap-1 hover:text-[#8B1E3F] transition">
              <Headphones className="w-3 h-3 text-[#C59B27]" />
              <span>Help &amp; Support</span>
            </Link>
            <span className="text-[#D4AF37] hidden sm:inline">|</span>
            <div className="hidden sm:inline-flex items-center gap-1 text-stone-700 cursor-pointer hover:text-[#8B1E3F]">
              <span>English</span>
              <ChevronDown className="w-3 h-3 text-stone-500" />
            </div>
          </div>

        </div>
      </div>

      {/* 2. MAIN NAVIGATION ROW (Compact & Single-Line Navigation) */}
      <div className="bg-white border-b border-[#E8DACB] py-1.5 sm:py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-3 sm:gap-6">
          
          {/* Brand Logo - Compact Proportional */}
          <Link href="/" className="flex items-center shrink-0 group">
            <img 
              src="/kanyadan/logo.png" 
              alt="AASHIRWAAD Weddings" 
              className="h-10 sm:h-11 md:h-12 w-auto object-contain transition duration-200 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Nav Items - Single Line (whitespace-nowrap) */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-semibold text-stone-700 whitespace-nowrap">
            
            {/* 1. Home */}
            <Link 
              href="/" 
              className="inline-flex items-center gap-1.5 bg-[#8B1E3F] text-white font-bold px-3.5 py-1.5 rounded-full shadow-xs transition hover:bg-[#6E1631] shrink-0"
            >
              <Home className="w-3.5 h-3.5 text-white" />
              <span>Home</span>
            </Link>

            {/* 2. FIND MATCHES (Clean, Compact Minimal Dropdown) */}
            <div className="relative group">
              <button 
                type="button"
                className="flex items-center gap-1 py-2 hover:text-[#8B1E3F] transition font-semibold cursor-pointer"
              >
                <span>Find Matches</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#8B1E3F] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Simple & Compact Menu */}
              <div className="absolute top-full left-0 w-48 bg-white rounded-xl shadow-lg border border-[#E8DACB] py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1">
                <Link
                  href="/register?zone=dowry-free"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Dowry-Free Zone
                </Link>
                <Link
                  href="/register?zone=regular"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Regular Matches
                </Link>
                <Link
                  href="/plans"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Premium / VIP Matches
                </Link>
              </div>
            </div>

            {/* 3. VENUES & VENDORS DIRECTORY (Clean, Compact Minimal Dropdown) */}
            <div className="relative group">
              <button 
                type="button"
                className="flex items-center gap-1 py-2 hover:text-[#8B1E3F] transition font-semibold cursor-pointer"
              >
                <span>Venues &amp; Vendors</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#8B1E3F] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Simple & Compact Directory Menu */}
              <div className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-lg border border-[#E8DACB] py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1">
                <Link
                  href="/venues?category=WEDDING_VENUES"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  List of Wedding Venues
                </Link>
                <Link
                  href="/venues?category=PHOTOGRAPHERS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Wedding Photographers
                </Link>
                <Link
                  href="/venues?category=MAKEUP_ARTISTS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Bridal Makeup Artists
                </Link>
                <Link
                  href="/venues?category=DECORATORS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Wedding Decorators
                </Link>
                <Link
                  href="/venues?category=CATERERS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Wedding Caterers
                </Link>
                <Link
                  href="/venues?category=MEHENDI_ARTISTS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Mehendi Artists
                </Link>
                <Link
                  href="/venues?category=ENTERTAINMENT"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  DJ, Music &amp; Entertainment
                </Link>
                <Link
                  href="/venues?category=INVITATIONS"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Invitations &amp; Favors
                </Link>
                <div className="my-1 border-t border-[#EFE5D8]" />
                <Link
                  href="/venues"
                  className="block px-4 py-2 text-xs font-bold text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  View All Venues &amp; Vendors
                </Link>
              </div>
            </div>

            {/* 4. WEDDING MANAGEMENT (Clean, Compact Minimal Dropdown) */}
            <div className="relative group">
              <button 
                type="button"
                className="flex items-center gap-1 py-2 hover:text-[#8B1E3F] transition font-semibold cursor-pointer"
              >
                <span>Wedding Management</span>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-[#8B1E3F] group-hover:rotate-180 transition-transform duration-200" />
              </button>

              {/* Simple & Compact Menu */}
              <div className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-lg border border-[#E8DACB] py-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 transform group-hover:translate-y-0 translate-y-1">
                <Link
                  href="/packages"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Wedding Packages
                </Link>
                <Link
                  href="/vendors"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Pandal &amp; Marriage Halls
                </Link>
                <Link
                  href="/vendors/join"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
                >
                  Vendor Partner
                </Link>
                <div className="my-1 border-t border-[#EFE5D8]" />
                <Link
                  href="/business-inquiry"
                  className="block px-4 py-2 text-xs font-semibold text-stone-700 hover:text-[#8B1E3F] hover:bg-[#F7EFE5] transition"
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
              className="smooth-btn border border-stone-300 hover:border-[#8B1E3F] bg-white hover:bg-[#F7EFE5] text-stone-700 hover:text-[#8B1E3F] rounded-full px-3.5 py-1.5 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <User className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>Login</span>
            </Link>

            {/* Register Profile Emerald Button */}
            <Link
              href="/register"
              className="smooth-btn bg-[#8B1E3F] hover:bg-[#6E1631] text-white font-bold rounded-full px-4 py-1.5 text-xs flex items-center gap-1.5 shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-white" />
              <span>Register Profile</span>
            </Link>

          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-stone-700 hover:bg-stone-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E8DACB] px-5 pt-3 pb-6 space-y-2 text-sm text-stone-700 shadow-xl max-h-[85vh] overflow-y-auto">
          
          {/* Home */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-[#8B1E3F] font-bold bg-[#F7EFE5] border border-[#C59B27]/35"
          >
            <Home className="w-4 h-4 text-[#C59B27]" />
            <span>Home</span>
          </Link>

          {/* Find Matches (Accordion) */}
          <div className="border border-[#E8DACB] rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileFindMatchesOpen(!mobileFindMatchesOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-stone-800 bg-[#FAF5EE]"
            >
              <span>Find Matches</span>
              <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform ${mobileFindMatchesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileFindMatchesOpen && (
              <div className="p-1 space-y-0.5 bg-white text-xs">
                <Link
                  href="/register?zone=dowry-free"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Dowry-Free Zone
                </Link>
                <Link
                  href="/register?zone=regular"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Regular Matches
                </Link>
                <Link
                  href="/plans"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Premium / VIP Matches
                </Link>
              </div>
            )}
          </div>

          {/* Venues & Vendors (Accordion) */}
          <div className="border border-[#E8DACB] rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileVenuesOpen(!mobileVenuesOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-stone-800 bg-[#FAF5EE]"
            >
              <span>Venues &amp; Vendors</span>
              <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform ${mobileVenuesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileVenuesOpen && (
              <div className="p-1 space-y-0.5 bg-white text-xs">
                <Link
                  href="/venues?category=WEDDING_VENUES"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  List of Wedding Venues
                </Link>
                <Link
                  href="/venues?category=PHOTOGRAPHERS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Wedding Photographers
                </Link>
                <Link
                  href="/venues?category=MAKEUP_ARTISTS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Bridal Makeup Artists
                </Link>
                <Link
                  href="/venues?category=DECORATORS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Wedding Decorators
                </Link>
                <Link
                  href="/venues?category=CATERERS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Wedding Caterers
                </Link>
                <Link
                  href="/venues?category=MEHENDI_ARTISTS"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Mehendi Artists
                </Link>
                <Link
                  href="/venues?category=ENTERTAINMENT"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  DJ, Music &amp; Entertainment
                </Link>
                <Link
                  href="/venues"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-[#8B1E3F] font-bold border-t border-[#EFE5D8]"
                >
                  View All Venues &amp; Vendors
                </Link>
              </div>
            )}
          </div>

          {/* Wedding Management (Accordion) */}
          <div className="border border-[#E8DACB] rounded-xl overflow-hidden">
            <button
              type="button"
              onClick={() => setMobileWeddingMgmtOpen(!mobileWeddingMgmtOpen)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-stone-800 bg-[#FAF5EE]"
            >
              <span>Wedding Management</span>
              <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform ${mobileWeddingMgmtOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileWeddingMgmtOpen && (
              <div className="p-1 space-y-0.5 bg-white text-xs">
                <Link
                  href="/packages"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Wedding Packages
                </Link>
                <Link
                  href="/vendors"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Pandal &amp; Marriage Halls
                </Link>
                <Link
                  href="/vendors/join"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium"
                >
                  Vendor Partner
                </Link>
                <Link
                  href="/business-inquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg hover:bg-[#F7EFE5] text-stone-700 font-medium border-t border-[#EFE5D8]"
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
              className="w-full text-center bg-[#8B1E3F] hover:bg-[#6E1631] text-white font-bold py-2.5 rounded-full shadow-sm text-xs"
            >
              Register Profile
            </Link>
          </div>
        </div>
      )}

    </header>
  );
}
