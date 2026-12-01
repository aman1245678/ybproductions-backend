import Link from "next/link";
import { Heart, ShieldCheck, Mail, Phone, MapPin, Sparkles, Lock, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#F7EFE5] text-[#2B1B17]/80 border-t border-[#C59B27]/30 pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="inline-block">
              <img 
                src="/kanyadan/logo.png" 
                alt="AASHIRWAAD Weddings" 
                className="h-12 w-auto object-contain"
              />
            </Link>
            <p className="text-xs text-[#8B1E3F] font-bold tracking-wide">
              “Where Dignity &amp; Genuine Unions Begin”
            </p>
            <p className="text-xs text-stone-600 leading-relaxed">
              Connecting verified prospective partners, premier wedding pandals, and banquet halls with utmost dignity, complete transparency, and zero dowry.
            </p>
            <div className="inline-flex items-center gap-2 bg-[#F7EFE5] border border-[#C59B27]/35 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#8B1E3F]">
              <ShieldCheck className="w-4 h-4 text-[#C59B27] shrink-0" />
              100% ID Verified &amp; Privacy Protected
            </div>
          </div>

          {/* Matrimonial Services */}
          <div>
            <h4 className="text-[#2B1B17] font-bold text-sm mb-4 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              Matrimonial Services
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-600">
              <li>
                <Link href="/register" className="hover:text-[#8B1E3F] font-medium transition flex items-center gap-1">
                  <span>Register Matrimonial Profile</span>
                </Link>
              </li>
              <li>
                <Link href="/plans" className="hover:text-[#8B1E3F] font-semibold text-[#8B1E3F] transition">
                  Plans &amp; Pricing (Membership)
                </Link>
              </li>
              <li>
                <Link href="/register?zone=dowry-free" className="hover:text-[#8B1E3F] transition">
                  Zero-Dowry Dignity Pledge
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-[#8B1E3F] transition">
                  Screening &amp; ID Verification Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Wedding Management, Venues & Pandals */}
          <div>
            <h4 className="text-[#2B1B17] font-bold text-sm mb-4 flex items-center gap-1.5 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#C59B27]" />
              Wedding Management
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-600">
              <li>
                <Link href="/venues" className="hover:text-[#8B1E3F] font-semibold text-[#8B1E3F] transition">
                  List of Wedding Venues &amp; Vendors
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#8B1E3F] transition">
                  All-in-One Wedding Packages
                </Link>
              </li>
              <li>
                <Link href="/vendors?category=PANDAL" className="hover:text-[#8B1E3F] transition">
                  Waterproof Vedic Pandals &amp; Shamyanas
                </Link>
              </li>
              <li>
                <Link href="/vendors?category=MARRIAGE_HALL" className="hover:text-[#8B1E3F] transition">
                  AC Banquet Halls &amp; Lawns
                </Link>
              </li>
              <li>
                <Link href="/vendors/join" className="hover:text-[#8B1E3F] transition text-[#8B1E3F] font-medium">
                  Partner with Us (List Pandal/Hall)
                </Link>
              </li>
              <li>
                <Link href="/business-inquiry" className="hover:text-[#8B1E3F] transition text-[#8B1E3F] font-bold flex items-center gap-1">
                  <span>Business &amp; Event Inquiry Form</span>
                  <span className="text-[10px] bg-[#F7EFE5] text-[#8B1E3F] px-1.5 py-0.2 rounded-full">New</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Trust */}
          <div className="space-y-3">
            <h4 className="text-[#2B1B17] font-bold text-sm mb-4 uppercase tracking-wider">
              Support &amp; Trust
            </h4>
            <div className="space-y-2.5 text-xs text-stone-600">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>+91 98765 43210 / 011-45678900</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C59B27] shrink-0" />
                <span>support@aashirwaadweddings.com</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
                <span>India Operations: New Delhi &amp; Patna Support Hubs</span>
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/register"
                className="inline-flex items-center gap-1.5 bg-[#8B1E3F] hover:bg-[#6E1631] text-white font-bold px-4 py-2 rounded-xl text-xs shadow-xs transition"
              >
                <span>Free Registration</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-[#E8DACB] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-3">
          <p>© {new Date().getFullYear()} Aashirwaad Weddings. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-[#8B1E3F] cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-[#8B1E3F] cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-[#8B1E3F] cursor-pointer">Zero Dowry Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
