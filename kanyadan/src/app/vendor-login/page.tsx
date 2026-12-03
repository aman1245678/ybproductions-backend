"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Building2,
  Lock,
  CheckCircle2,
  PlusCircle,
  LogOut,
  MapPin,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { DIRECTORY_CATEGORIES, DirectoryCategoryId } from "@/lib/wedding-directory";

interface SubmittedVendor {
  id: string;
  name: string;
  category: DirectoryCategoryId;
  location: string;
  subType: string;
  createdAt: string;
}

export default function VendorLoginPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [vendorEmail, setVendorEmail] = useState("");
  const [vendorPassword, setVendorPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Self-service listing form
  const [businessName, setBusinessName] = useState("");
  const [category, setCategory] = useState<DirectoryCategoryId>("WEDDING_VENUES");
  const [location, setLocation] = useState("");
  const [subType, setSubType] = useState("Wedding Venue");
  const [myListings, setMyListings] = useState<SubmittedVendor[]>([]);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    try {
      const existing = JSON.parse(
        localStorage.getItem("aashirwaad_self_vendors") || "[]"
      );
      setMyListings(existing);
    } catch {}
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendorEmail.trim() || !vendorPassword.trim()) {
      setLoginError("Please enter your Vendor ID / Email and Password.");
      return;
    }
    setLoginError("");
    setIsLoggedIn(true);
  };

  const handlePublishListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !location.trim()) return;

    const newItem: SubmittedVendor = {
      id: `sv-${Date.now()}`,
      name: businessName.trim(),
      category,
      location: location.trim(),
      subType: subType.trim() || "Wedding Service",
      createdAt: new Date().toLocaleDateString("en-IN"),
    };

    const updated = [newItem, ...myListings];
    setMyListings(updated);
    try {
      localStorage.setItem("aashirwaad_self_vendors", JSON.stringify(updated));
    } catch {}

    setBusinessName("");
    setLocation("");
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3500);
  };

  return (
    <div className="min-h-screen bg-[#1A0202] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {!isLoggedIn ? (
          /* VENDOR LOGIN FORM */
          <div className="max-w-md mx-auto bg-[#250606] border border-[#FF8917]/35 rounded-3xl p-7 sm:p-9 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#FF8917]/15 border border-[#FF8917]/40 text-[#FF8917] flex items-center justify-center mx-auto mb-3">
                <Building2 className="w-7 h-7" />
              </div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#FF8917] bg-[#1A0202] border border-[#FF8917]/35 px-3 py-1 rounded-full mb-2">
                Vendor Partner Portal
              </span>
              <h1 className="font-cinzel text-2xl font-bold text-white">
                Vendor Partner Login
              </h1>
              <p className="text-xs text-stone-400 mt-1">
                Log in with the credentials issued by Aashirwaad Weddings to add and manage your venue or service listing directly.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Vendor ID or Registered Email *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. partner@royalbanquet.com"
                  value={vendorEmail}
                  onChange={(e) => setVendorEmail(e.target.value)}
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-200 mb-1">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={vendorPassword}
                  onChange={(e) => setVendorPassword(e.target.value)}
                  className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                />
              </div>

              {loginError && (
                <p className="text-xs text-[#FF8917] font-medium">{loginError}</p>
              )}

              <button
                type="submit"
                className="smooth-btn w-full bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold py-3 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition"
              >
                <Lock className="w-4 h-4" />
                <span>Sign In to Vendor Portal</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setVendorEmail("vendor@aashirwaadpartner.in");
                  setVendorPassword("AW-Partner@2026");
                  setIsLoggedIn(true);
                }}
                className="w-full text-center text-xs text-[#FF8917] hover:underline font-medium pt-1 cursor-pointer"
              >
                Quick Demo Access: Sign in as Sample Partner
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#FF8917]/20 text-center text-xs text-stone-400">
              Want to partner with us?{" "}
              <Link
                href="/business-inquiry"
                className="text-[#FF8917] font-bold hover:underline"
              >
                Request Vendor Login via Business Inquiry →
              </Link>
            </div>
          </div>
        ) : (
          /* SELF-SERVICE VENDOR DASHBOARD */
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#250606] border border-[#FF8917]/35 rounded-3xl p-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF8917] uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Vendor Self-Service Desk</span>
                </div>
                <h1 className="font-cinzel text-2xl sm:text-3xl font-bold text-white">
                  Publish Your Venue or Service
                </h1>
                <p className="text-xs text-stone-300 mt-1">
                  Signed in as <strong>{vendorEmail}</strong>. Listings you add below appear directly in our Venues &amp; Vendors Directory, with all customer leads routed through our inquiry desk.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLoggedIn(false)}
                className="inline-flex items-center gap-1.5 border border-[#FF8917]/40 hover:border-[#FF8917] bg-[#1A0202] text-stone-200 hover:text-[#FF8917] px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            {savedToast && (
              <div className="bg-[#FF8917]/15 border border-[#FF8917] rounded-2xl px-4 py-3 text-xs sm:text-sm text-white flex items-center justify-between">
                <span className="flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#FF8917]" />
                  Listing published! It is now visible in the Venues &amp; Vendors Directory.
                </span>
                <Link
                  href="/venues"
                  className="text-[#FF8917] font-bold hover:underline flex items-center gap-1"
                >
                  <span>View Directory</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Add Listing Form */}
              <form
                onSubmit={handlePublishListing}
                className="lg:col-span-3 bg-[#250606] border border-[#FF8917]/30 rounded-3xl p-6 space-y-4"
              >
                <h2 className="text-base font-bold text-white flex items-center gap-2">
                  <PlusCircle className="w-4 h-4 text-[#FF8917]" />
                  <span>Add New Listing</span>
                </h2>

                <div>
                  <label className="block text-xs font-bold text-stone-200 mb-1">
                    Business / Venue Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Royal Lotus Grand Resort"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">
                      Category *
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as DirectoryCategoryId)
                      }
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    >
                      {DIRECTORY_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-200 mb-1">
                      Service Type
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Wedding Resort / Candid Studio"
                      value={subType}
                      onChange={(e) => setSubType(e.target.value)}
                      className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-200 mb-1">
                    City / Area Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Chattarpur, South Delhi"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-[#2C0808] border border-[#FF8917]/35 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
                  />
                </div>

                <button
                  type="submit"
                  className="smooth-btn w-full bg-[#FF8917] hover:bg-[#E07107] text-[#1A0202] font-extrabold py-3 rounded-xl text-sm shadow-md cursor-pointer transition"
                >
                  Publish Listing to Directory
                </button>
              </form>

              {/* Published Listings Preview */}
              <div className="lg:col-span-2 bg-[#250606] border border-[#FF8917]/30 rounded-3xl p-6 space-y-4">
                <h2 className="text-base font-bold text-white">
                  Your Published Listings ({myListings.length})
                </h2>

                {myListings.length === 0 ? (
                  <p className="text-xs text-stone-400 leading-relaxed">
                    No listings added yet. Submit your venue or vendor profile on the left and it will automatically appear in our directory.
                  </p>
                ) : (
                  <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                    {myListings.map((item) => (
                      <div
                        key={item.id}
                        className="bg-[#1A0202] border border-[#FF8917]/25 rounded-2xl p-3.5 text-xs"
                      >
                        <div className="font-bold text-white">{item.name}</div>
                        <div className="text-[#FF8917] text-[11px] mt-0.5">
                          {item.subType}
                        </div>
                        <div className="text-stone-400 flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3 text-[#FF8917]" />
                          <span>{item.location}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
