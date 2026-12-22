import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin, Sparkles, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#140101] text-stone-300 border-t border-[#FF8917]/30 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="inline-block">
              <img
                src="/aashirwaad-matrimony/logo.png?v=7"
                alt="AASHIRWAAD Matrimony"
                className="h-14 w-auto object-contain drop-shadow-[0_2px_10px_rgba(255,255,255,0.15)]"
              />
            </Link>
            <p className="text-xs text-[#FF8917] font-bold tracking-wide">
              “Not Just a Match. A Relationship That Matters.”
            </p>
            <p className="text-xs text-stone-400 leading-relaxed">
              Aashirwaad Matrimony (by Yashvi Bagga Productions) connects genuine prospective partners, families, and trusted wedding services with dignity and transparency.
            </p>
            <div className="inline-flex items-center gap-2 bg-[#1A0303] border border-[#FF8917]/35 px-3 py-1.5 rounded-lg text-xs font-semibold text-stone-200">
              <ShieldCheck className="w-4 h-4 text-[#FF8917] shrink-0" />
              Screened Profiles &amp; Privacy-First Platform
            </div>
          </div>

          {/* Matrimonial Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#FF8917]" />
              Matrimonial Services
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link
                  href="/register"
                  className="hover:text-[#FF8917] font-medium transition flex items-center gap-1"
                >
                  <span>Register Matrimonial Profile</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/plans"
                  className="hover:text-[#FF8917] font-semibold text-stone-200 transition"
                >
                  Plans &amp; Pricing (Membership)
                </Link>
              </li>
              <li>
                <Link
                  href="/community-wedding"
                  className="hover:text-[#FF8917] font-semibold text-stone-200 transition"
                >
                  Register for Community Wedding
                </Link>
              </li>
              <li>
                <Link
                  href="/matches"
                  className="hover:text-[#FF8917] transition"
                >
                  Verified Matchmaking Zones
                </Link>
              </li>
              <li>
                <Link
                  href="/personal-matchmaker"
                  className="hover:text-[#FF8917] font-semibold text-[#FF8917] transition"
                >
                  Speak to a Matchmaking Expert
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#FF8917] transition">
                  Screening &amp; Verification Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Wedding Management, Venues & Pandals */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#FF8917]" />
              Wedding Management
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link
                  href="/venues"
                  className="hover:text-[#FF8917] font-semibold text-stone-200 transition"
                >
                  List of Wedding Venues &amp; Vendors
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#FF8917] transition">
                  All-in-One Wedding Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/vendors?category=PANDAL"
                  className="hover:text-[#FF8917] transition"
                >
                  Waterproof Vedic Pandals &amp; Shamyanas
                </Link>
              </li>
              <li>
                <Link
                  href="/vendors?category=MARRIAGE_HALL"
                  className="hover:text-[#FF8917] transition"
                >
                  AC Banquet Halls &amp; Lawns
                </Link>
              </li>
              <li>
                <Link
                  href="/vendors/join"
                  className="hover:text-[#FF8917] transition text-stone-300 font-medium"
                >
                  Partner with Us (List Pandal/Hall)
                </Link>
              </li>
              <li>
                <Link
                  href="/business-inquiry"
                  className="hover:text-[#FF8917] transition text-[#FF8917] font-bold flex items-center gap-1"
                >
                  <span>Business &amp; Event Inquiry Form</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Trust */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm mb-4 uppercase tracking-wider">
              Support &amp; Trust
            </h4>
            <div className="space-y-2.5 text-xs text-stone-400">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#FF8917] shrink-0" />
                <a href="tel:+918368595223" className="hover:text-[#FF8917] transition">+91 83685 95223</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#FF8917] shrink-0" />
                <span>aashirwadmatrimonial76@gmail.com</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#FF8917] shrink-0 mt-0.5" />
                <span>India Operations: New Delhi &amp; Patna Support Hubs</span>
              </p>
              <div className="pt-1 flex flex-col gap-1">
                <Link
                  href="/privacy-policy"
                  className="text-[#FF8917] hover:underline font-semibold"
                >
                  Privacy &amp; Data Protection Policy →
                </Link>
                <Link
                  href="/refund-policy"
                  className="text-[#FF8917] hover:underline font-semibold"
                >
                  Refund, Cancellation &amp; Service SLA →
                </Link>
                <Link
                  href="/terms"
                  className="text-stone-300 hover:text-[#FF8917] hover:underline font-medium"
                >
                  Terms &amp; Conditions →
                </Link>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/register"
                className="smooth-btn inline-flex items-center gap-1.5 bg-gradient-to-r from-[#FF8917] to-[#E07107] hover:from-[#FFA03D] hover:to-[#FF8917] text-white font-bold px-4 py-2 rounded-xl text-xs shadow-[0_0_16px_rgba(255,137,23,0.45)] transition"
              >
                <span>Free Registration</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

          {/* Bottom Copyright */}
        <div className="border-t border-[#FF8917]/25 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>© {new Date().getFullYear()} Aashirwaad Matrimony (Yashvi Bagga Productions). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Link href="/terms" className="hover:text-[#FF8917] transition">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link href="/privacy-policy" className="hover:text-[#FF8917] transition">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/refund-policy" className="hover:text-[#FF8917] transition">
              Refund &amp; Cancellation Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
