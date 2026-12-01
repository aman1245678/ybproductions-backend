"use client";

import { Suspense, useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  MapPin,
  Search,
  ChevronRight,
  ArrowUpRight,
  Info,
  Building2,
} from "lucide-react";
import {
  DIRECTORY_CATEGORIES,
  WEDDING_DIRECTORY_LIST,
  DirectoryCategoryId,
} from "@/lib/wedding-directory";

function VenuesDirectoryContent() {
  const searchParams = useSearchParams();
  const initialCatParam = searchParams.get("category") as DirectoryCategoryId | null;

  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCatParam && DIRECTORY_CATEGORIES.some((c) => c.id === initialCatParam)
      ? initialCatParam
      : "ALL"
  );
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (
      initialCatParam &&
      DIRECTORY_CATEGORIES.some((c) => c.id === initialCatParam)
    ) {
      setSelectedCategory(initialCatParam);
    } else if (!initialCatParam) {
      setSelectedCategory("ALL");
    }
  }, [initialCatParam]);

  const filteredList = useMemo(() => {
    return WEDDING_DIRECTORY_LIST.filter((item) => {
      const matchesCategory =
        selectedCategory === "ALL" || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        (item.subType && item.subType.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const getCategoryLabel = (catId: DirectoryCategoryId) => {
    return DIRECTORY_CATEGORIES.find((c) => c.id === catId)?.label || catId;
  };

  return (
    <div className="min-h-screen bg-[#F0FDF4] py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-stone-500 mb-6">
          <Link href="/" className="hover:text-emerald-700 transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="text-emerald-800 font-semibold">
            Wedding Management
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
          <span className="text-stone-700">List of Wedding Venues &amp; Vendors</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <h1 className="hero-rise-block font-cinzel text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              List of Wedding Venues &amp; Vendors
            </h1>
            <p className="hero-rise-block text-stone-600 text-sm sm:text-base mt-2 max-w-2xl">
              Browse wedding resorts, venues, photographers, makeup artists, decorators, caterers, and more. Click any listing to submit your inquiry through our wedding management desk.
            </p>
          </div>

          <Link
            href="/business-inquiry"
            className="smooth-btn shrink-0 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-3 rounded-xl text-sm shadow-sm transition"
          >
            <Building2 className="w-4 h-4" />
            <span>Submit General Inquiry</span>
          </Link>
        </div>

        {/* Neutral Non-Exclusivity Notice */}
        <div className="bg-white/90 border border-stone-200 rounded-2xl px-4 py-3 mb-6 flex items-start gap-2.5 text-xs text-stone-600">
          <Info className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <p>
            <strong className="text-stone-800">Directory Notice:</strong> This is an informational list of wedding venues and service providers for your reference and does not imply exclusivity. Clicking any venue or vendor directs your inquiry to our wedding management desk for assistance with availability and coordination.
          </p>
        </div>

        {/* Filter Bar: Category Tabs + Search */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl shadow-xs border border-stone-200 mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
            {/* Search Box */}
            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search venue, vendor, or area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {/* Count indicator */}
            <div className="text-xs font-semibold text-stone-500">
              Showing <span className="text-emerald-700 font-bold">{filteredList.length}</span> listings
            </div>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-stone-100">
            <button
              type="button"
              onClick={() => setSelectedCategory("ALL")}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                selectedCategory === "ALL"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
              }`}
            >
              All Categories ({WEDDING_DIRECTORY_LIST.length})
            </button>

            {DIRECTORY_CATEGORIES.map((cat) => {
              const count = WEDDING_DIRECTORY_LIST.filter(
                (i) => i.category === cat.id
              ).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    selectedCategory === cat.id
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
                >
                  {cat.shortLabel} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Directory List Grid (No Features, No Exclusivity, Every Click -> Our Inquiry Form) */}
        {filteredList.length === 0 ? (
          <div className="bg-white border border-stone-200 rounded-2xl p-10 text-center">
            <p className="text-stone-600 text-sm">
              No venues or vendors matched &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ALL");
              }}
              className="mt-3 text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredList.map((item) => {
              const inquiryHref = `/business-inquiry?venue=${encodeURIComponent(
                item.name
              )}&category=${encodeURIComponent(
                item.category
              )}&location=${encodeURIComponent(item.location)}`;

              return (
                <Link
                  key={item.id}
                  href={inquiryHref}
                  className="group bg-white rounded-2xl border border-stone-200 hover:border-emerald-500 p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-md">
                        {item.subType || getCategoryLabel(item.category)}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                    </div>

                    <h2 className="mt-3 text-base font-bold text-stone-900 group-hover:text-emerald-800 transition leading-snug">
                      {item.name}
                    </h2>

                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-stone-500">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-emerald-700">
                    <span>Inquire via Our Desk</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function VenuesDirectoryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F0FDF4] py-16 px-4 text-center text-sm text-stone-600">
          Loading wedding venues &amp; vendors list...
        </div>
      }
    >
      <VenuesDirectoryContent />
    </Suspense>
  );
}
