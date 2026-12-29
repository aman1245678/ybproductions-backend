import Link from "next/link";
import { ShieldCheck, Mail, MapPin, Sparkles, ArrowRight, HeartHandshake } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#F6EDE2] text-[#2B1B17] border-t border-[#E5D3BE] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/aashirwaad-matrimony/logo-royal.svg?v=2"
                alt="AASHIRWAAD Matrimony"
                className="h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#8B1E3F] font-bold tracking-wide">
              “Not Just a Match. A Relationship That Matters.”
            </p>
            <p className="text-xs text-[#5C433B] leading-relaxed">
              Aashirwaad Matrimony (by Yashvi Bagga Productions) connects genuine prospective partners, families, and curated wedding services with dignity and transparency.
            </p>
            <div className="inline-flex items-center gap-2 bg-white border border-[#E5D3BE] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#2B1B17]">
              <ShieldCheck className="w-4 h-4 text-[#8B1E3F] shrink-0" />
              Screened Profiles &amp; Privacy-First Platform
            </div>
          </div>

          {/* Explore & Matchmaking */}
          <div>
            <h4 className="text-[#8B1E3F] font-bold text-xs mb-4 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              Matrimony &amp; Account
            </h4>
            <ul className="space-y-2.5 text-xs text-[#5C433B]">
              <li>
                <Link href="/about" className="hover:text-[#8B1E3F] font-medium transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-[#8B1E3F] font-medium transition">
                  How it Works
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#8B1E3F] font-semibold text-[#2B1B17] transition">
                  Login / Register Profile
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#8B1E3F] font-semibold text-[#8B1E3F] transition">
                  My Member Account Dashboard
                </Link>
              </li>
              <li>
                <Link href="/compatibility-meter" className="hover:text-[#8B1E3F] font-semibold text-[#8B1E3F] transition">
                  Aashirwaad Compatibility Meter
                </Link>
              </li>
              <li>
                <Link href="/newsroom" className="hover:text-[#8B1E3F] font-medium transition">
                  Aashirwaad Newsroom (Editor&apos;s Special)
                </Link>
              </li>
              <li>
                <Link href="/plans" className="hover:text-[#8B1E3F] font-medium transition">
                  Choose a Membership Plan
                </Link>
              </li>
              <li>
                <Link href="/matches" className="hover:text-[#8B1E3F] transition">
                  Browse Classifications &amp; Matches
                </Link>
              </li>
            </ul>
          </div>

          {/* Wedding Services & Community */}
          <div>
            <h4 className="text-[#8B1E3F] font-bold text-xs mb-4 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              Services &amp; Community
            </h4>
            <ul className="space-y-2.5 text-xs text-[#5C433B]">
              <li>
                <Link href="/venues" className="hover:text-[#8B1E3F] font-semibold text-[#2B1B17] transition">
                  Wedding Management Directory
                </Link>
              </li>
              <li>
                <Link href="/partner-register" className="hover:text-[#8B1E3F] font-bold text-[#8B1E3F] transition">
                  Register as Vendor / Pandit / Counsellor
                </Link>
              </li>
              <li>
                <Link href="/community-wedding" className="hover:text-[#8B1E3F] font-medium transition">
                  Group / Community Weddings
                </Link>
              </li>
              <li>
                <Link
                  href="/donation"
                  className="hover:text-[#6E1530] font-bold text-[#8B1E3F] inline-flex items-center gap-1.5 transition"
                >
                  <HeartHandshake className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>Donate for Community Weddings</span>
                </Link>
              </li>
              <li>
                <Link href="/help-support?tab=matchmaking&service=AstroConnect" className="hover:text-[#8B1E3F] transition">
                  AstroConnect &amp; Counselling
                </Link>
              </li>
              <li>
                <Link href="/help-support" className="hover:text-[#8B1E3F] transition">
                  Help &amp; Support (Business &amp; Matchmaking)
                </Link>
              </li>
              <li>
                <Link href="/report" className="hover:text-[#8B1E3F] transition">
                  Report a Profile or Incident
                </Link>
              </li>
            </ul>
          </div>

          {/* Support, Donation CTA & Legal */}
          <div className="space-y-3">
            <h4 className="text-[#8B1E3F] font-bold text-xs mb-4 uppercase tracking-wider">
              Support &amp; Governance
            </h4>
            <div className="space-y-2.5 text-xs text-[#5C433B]">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#8B1E3F] shrink-0" />
                <a href="mailto:aashirwadmatrimonial76@gmail.com" className="hover:text-[#8B1E3F] transition break-all">
                  aashirwadmatrimonial76@gmail.com
                </a>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8B1E3F] shrink-0 mt-0.5" />
                <span>India Operations: New Delhi &amp; Patna Support Hubs</span>
              </p>
              <div className="pt-1 flex flex-col gap-1">
                <Link href="/privacy-policy" className="text-[#8B1E3F] hover:underline font-semibold">
                  Privacy &amp; Data Protection Policy →
                </Link>
                <Link href="/refund-policy" className="text-[#8B1E3F] hover:underline font-semibold">
                  Refund, Cancellation &amp; Service SLA →
                </Link>
                <Link href="/terms" className="text-[#5C433B] hover:text-[#8B1E3F] hover:underline font-medium">
                  Terms &amp; Conditions →
                </Link>
                <Link href="/admin" className="text-[#5C433B] hover:text-[#8B1E3F] hover:underline font-medium">
                  Admin Management Portal →
                </Link>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/donation"
                className="inline-flex items-center gap-1.5 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-sm transition"
              >
                <HeartHandshake className="w-3.5 h-3.5 text-[#F5D68E]" />
                <span>Support Community Weddings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-[#E5D3BE] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6E544B] gap-3">
          <p>© {new Date().getFullYear()} Aashirwaad Matrimony (Yashvi Bagga Productions). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link href="/terms" className="hover:text-[#8B1E3F] transition">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link href="/privacy-policy" className="hover:text-[#8B1E3F] transition">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/refund-policy" className="hover:text-[#8B1E3F] transition">
              Refund Policy
            </Link>
            <span>•</span>
            <Link href="/donation" className="hover:text-[#8B1E3F] font-semibold transition">
              Community Donation
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
