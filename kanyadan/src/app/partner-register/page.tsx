"use client";

import { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Camera,
  X,
  Building2,
  User,
  MapPin,
  HeartHandshake,
  Video,
  FileText,
  SlidersHorizontal,
} from "lucide-react";
import { postMatrimonyApi } from "@/lib/api-client";

const VENDOR_CATEGORY_OPTIONS = [
  "Hotel / Resort / Banquet Hall / Lawn / Farm",
  "Wedding Planner / Event Manager / Decorator",
  "Caterer / Bakery / Sweet Shop / Bhaji",
  "DJ / Music Band / Entertainment",
  "Astrologer / Pandit",
  "Jeweller",
  "Bridal & Groom Wear",
  "Makeup Artist / Hair / Salon",
  "Trousseau Packing / Gift Hampers / Florist / Return Gifts",
  "Wedding Cards / Invitations / Printing",
  "Photographer / Videographer / Cinematographer",
  "Travel Agent / Honeymoon / Destination Wedding",
  "Anchor / Singer / Choreographer / Live Performer",
  "Marriage Counsellor / Other",
];

const INTERESTED_IN_OPTIONS = [
  "Digital Listings (Starting at ₹500/month)",
  "Featured Promotions (Starting at ₹1,500/month)",
  "Exclusive Offers (Customised)",
  "Bundled Packages (Customised)",
  "Digital Campaigns — Reels, Posts & Spotlights (Customised)",
  "Free Basic Registration Enquiry Only (Decide Later)",
];

const WHY_REGISTER_POINTS = [
  { num: "01", title: "Get Discovered", desc: "Showcase your business to families exploring matrimonial & wedding services." },
  { num: "02", title: "Digital Identity", desc: "Dedicated business profile with services, location, photos, portfolio & packages." },
  { num: "03", title: "New Opportunities", desc: "Receive customer enquiries from families looking in your area & category." },
  { num: "04", title: "Showcase Special Offers", desc: "Highlight exclusive discounts, packages, or value-added services." },
  { num: "05", title: "Collaborate & Grow", desc: "Partner with complementary wedding businesses on combined wedding packages." },
  { num: "06", title: "Digital Promotions", desc: "Feature via vendor spotlights, promotional banners, reels & seasonal campaigns." },
  { num: "07", title: "Early Partner Advantage", desc: "Establish your business presence early as our platform grows across India." },
];

const EXPLORE_TOGETHER_PLANS = [
  { title: "Digital Listings", price: "Starting at ₹500 / pm", desc: "Showcase your business, services, portfolio and packages." },
  { title: "Featured Promotions", price: "Starting at ₹1,500 / pm", desc: "Enhanced visibility and selected promotional placements." },
  { title: "Exclusive Offers", price: "Customised", desc: "Provide special discounts or value-added services to platform users." },
  { title: "Bundled Packages", price: "Customised", desc: "Collaborate with complementary vendors on convenient wedding packages." },
  { title: "Digital Campaigns", price: "Customised", desc: "Seasonal promotions, social posts, reels and vendor spotlights." },
];

const WHO_CAN_REGISTER_CARDS = [
  {
    title: "Venues & Hospitality",
    desc: "Hotels, resorts, banquet halls, lawns and farms.",
    image: "/aashirwaad-matrimony/Opulent%20Indian%20Wedding%20Mandap%20Glow.png",
  },
  {
    title: "Planning & Decor",
    desc: "Wedding planners, event managers, decorators and lighting specialists.",
    image: "/aashirwaad-matrimony/cat-regular.jpg",
  },
  {
    title: "Food & Entertainment",
    desc: "Caterers, bakeries, sweet shops, bhaji suppliers, DJs and live bands.",
    image: "/aashirwaad-matrimony/cat-community.jpg",
  },
  {
    title: "Bridal & Groom Services",
    desc: "Makeup artists, hair & salons, bridal/groom wear and jewellers.",
    image: "/aashirwaad-matrimony/cat-premium.jpg",
  },
  {
    title: "Photography & Creative",
    desc: "Photographers, videographers, cinematographers and wedding-card printers.",
    image: "/aashirwaad-matrimony/real_indian_couple_hero.jpg",
  },
  {
    title: "Travel, Gifting & Traditional",
    desc: "Honeymoon & travel planners, trousseau packing, florists, pandits, astrologers & marriage counsellors.",
    image: "/aashirwaad-matrimony/cat-simple.jpg",
  },
];

export default function PartnerRegisterPage() {
  // Registration Type: Company vs Individual Artist / Freelancer
  const [registrationType, setRegistrationType] = useState<"Business / Company" | "Individual Artist / Freelancer">(
    "Business / Company"
  );

  // A. Business / Artist Details
  const [brandName, setBrandName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [yearsInBusiness, setYearsInBusiness] = useState("");

  // B. Location-Based Discovery
  const [addressCityState, setAddressCityState] = useState("");
  const [serviceLocations, setServiceLocations] = useState("");
  const [travelWillingness, setTravelWillingness] = useState("Within City & Nearby NCR");

  // C. Vendor Category (multi-select)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [otherCategory, setOtherCategory] = useState("");

  // D. Package, Pricing & Commercial Preferences
  const [mainServices, setMainServices] = useState("");
  const [pricingType, setPricingType] = useState("Starting Price");
  const [priceRange, setPriceRange] = useState("");
  const [discountOffer, setDiscountOffer] = useState("");
  const [interestedIn, setInterestedIn] = useState<string[]>([]);

  // E. Lead Preferences
  const [leadBudgetRange, setLeadBudgetRange] = useState("All Budgets");
  const [leadLocations, setLeadLocations] = useState("");
  const [leadNoticePeriod, setLeadNoticePeriod] = useState("Flexible / Any Wedding Date");

  // F. Portfolio, Video & Brochure
  const [instagramUrl, setInstagramUrl] = useState("");
  const [youtubeVideoUrl, setYoutubeVideoUrl] = useState("");
  const [websiteBrochureUrl, setWebsiteBrochureUrl] = useState("");
  const [brochureFileName, setBrochureFileName] = useState("");
  const [portfolioPhotos, setPortfolioPhotos] = useState<string[]>([]);

  // G. Vendor Verification & Socially Responsible Wedding Partner
  const [verificationDocType, setVerificationDocType] = useState("None / Will Share Later");
  const [verificationDocRef, setVerificationDocRef] = useState("");
  const [sociallyResponsible, setSociallyResponsible] = useState(false);
  const [socialOfferNote, setSocialOfferNote] = useState("");

  // H. Additional Info & Declaration
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [authorisedName, setAuthorisedName] = useState("");
  const [consentChecked, setConsentChecked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedCode, setSubmittedCode] = useState("");

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  };

  const handlePortfolioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 6 - portfolioPhotos.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setPortfolioPhotos((prev) => [...prev, String(reader.result || "")].slice(0, 6));
      };
      reader.readAsDataURL(file);
    });
  };

  const removePhoto = (index: number) => {
    setPortfolioPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const code = `AW-VND-${Math.floor(100000 + Math.random() * 900000)}`;
    const categories = [
      ...selectedCategories,
      ...(otherCategory.trim() ? [`Other: ${otherCategory.trim()}`] : []),
    ];

    const record = {
      id: code,
      registrationType,
      role: categories[0] || "Wedding Business Partner",
      fullName: contactPerson || brandName,
      orgName: brandName,
      phone,
      email,
      city: addressCityState,
      serviceLocations,
      travelWillingness,
      experience: yearsInBusiness,
      categories,
      mainServices,
      pricingType,
      priceRange: priceRange || "Customised / On Request",
      discountOffer,
      interestedIn,
      leadPreferences: {
        budgetRange: leadBudgetRange,
        preferredLocations: leadLocations || serviceLocations,
        noticePeriod: leadNoticePeriod,
      },
      portfolioLinks: {
        instagramUrl,
        youtubeVideoUrl,
        websiteBrochureUrl,
        brochureFileName,
      },
      portfolioPhotos,
      verification: {
        docType: verificationDocType,
        docRef: verificationDocRef,
      },
      sociallyResponsible,
      socialOfferNote,
      additionalInfo,
      authorisedName,
      detail: `${mainServices} | ${pricingType}: ${priceRange || "On Request"} | Travel: ${travelWillingness}`,
      idType: verificationDocType,
      status: "Pending Review",
      verifiedVendor: false,
      createdAt: new Date().toLocaleString("en-IN"),
    };

    try {
      const list = JSON.parse(localStorage.getItem("aashirwaad_partner_registrations") || "[]");
      list.unshift(record);
      localStorage.setItem("aashirwaad_partner_registrations", JSON.stringify(list));
    } catch {}

    await postMatrimonyApi("/inquiries", {
      inquiryType: "Vendor Partnership & Registration",
      fullName: contactPerson || brandName,
      phone,
      email,
      city: addressCityState,
      details: {
        ...record,
        portfolioPhotos: undefined,
        portfolioCount: portfolioPhotos.length,
      },
    });

    setIsSubmitting(false);
    setSubmittedCode(code);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* 1. WELCOME TO AASHIRWAD WEDDINGS BANNER */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8D7C3] shadow-sm">
          <img
            src="/aashirwaad-matrimony/cat-premium.jpg"
            alt="Welcome to Aashirwad Weddings — Vendor Registration"
            className="w-full h-56 sm:h-68 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/92 via-[#5E142B]/60 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <span className="inline-flex items-center gap-1.5 w-fit bg-white/95 text-[#8B1E3F] text-[10px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full mb-2">
              <Sparkles className="w-3 h-3 text-[#C59B27]" />
              Connecting Families • Celebrating Traditions • Empowering Wedding Businesses
            </span>
            <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold">
              WELCOME TO AASHIRWAD WEDDINGS
            </h1>
            <p className="text-sm sm:text-base font-semibold text-[#F5D68E] mt-1">
              Your Business Deserves to Be Part of Every Beautiful Celebration!
            </p>
            <p className="text-xs sm:text-sm text-white/90 mt-1.5 max-w-3xl">
              We invite wedding businesses, venues, service providers, and independent artists to submit a <strong>Free Registration Enquiry</strong> — no upfront payment required.
            </p>
          </div>
        </div>

        {/* 1B. WHO CAN REGISTER? VISUAL PHOTO SHOWCASE */}
        <section className="space-y-4">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C59B27]">
              Who Can Register?
            </span>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#8B1E3F] mt-1">
              Wedding Professionals, Businesses &amp; Independent Artists
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] mt-1">
              We welcome established businesses, independent professionals, small enterprises and individual artists across the wedding industry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHO_CAN_REGISTER_CARDS.map((card) => (
              <div
                key={card.title}
                className="bg-white border border-[#E8D7C3] hover:border-[#8B1E3F] rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition group"
              >
                <div className="h-44 w-full overflow-hidden bg-[#F9F2E8]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-cinzel text-base font-extrabold text-[#8B1E3F]">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#5C433B] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. WHY REGISTER + WHAT CAN WE EXPLORE TOGETHER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4 shadow-2xs">
            <h2 className="font-cinzel text-lg sm:text-xl font-extrabold text-[#8B1E3F]">
              Why Register with Aashirwad Weddings?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {WHY_REGISTER_POINTS.map((pt) => (
                <div key={pt.num} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3 space-y-0.5">
                  <div className="text-[11px] font-extrabold text-[#8B1E3F]">
                    {pt.num}. {pt.title}
                  </div>
                  <p className="text-[11px] text-[#5C433B] leading-relaxed">{pt.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F9F2E8] border border-[#E8D7C3] rounded-3xl p-6 space-y-3 shadow-2xs flex flex-col justify-between">
            <div className="space-y-3">
              <h2 className="font-cinzel text-lg sm:text-xl font-extrabold text-[#8B1E3F]">
                What Can We Explore Together?
              </h2>
              <div className="space-y-2">
                {EXPLORE_TOGETHER_PLANS.map((plan) => (
                  <div key={plan.title} className="bg-white border border-[#E8D7C3] rounded-xl p-3 flex items-start justify-between gap-2">
                    <div>
                      <div className="text-xs font-extrabold text-[#2B1B17]">{plan.title}</div>
                      <div className="text-[11px] text-[#5C433B]">{plan.desc}</div>
                    </div>
                    <span className="shrink-0 text-[10px] font-extrabold bg-[#8B1E3F]/10 text-[#8B1E3F] px-2.5 py-1 rounded-full">
                      {plan.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-[10px] italic text-[#5C433B] leading-relaxed pt-2 border-t border-[#E2CEB8]">
              Partnership plans, listing features, pricing and promotional opportunities will be communicated separately and agreed upon before onboarding. Registration or participation does not guarantee customer enquiries, bookings or sales.
            </p>
          </div>
        </div>

        {/* 3. FREE VENDOR REGISTRATION FORM */}
        <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm">
          {/* Free Registration Highlight */}
          <div className="mb-6 bg-[#F9F2E8] border-l-4 border-[#8B1E3F] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#8B1E3F]">
                Vendor Registration Open — Free Registration Enquiry
              </span>
              <p className="text-xs text-[#5C433B] mt-0.5">
                Submit your basic details, portfolio, and preferences with zero upfront payment. Optional paid listings &amp; promotions are discussed separately.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] font-extrabold px-3 py-1 rounded-full w-fit">
              ₹0 Upfront
            </span>
          </div>

          {submittedCode ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#8B1E3F] mx-auto" />
              <h2 className="font-cinzel text-2xl font-bold text-[#2B1B17]">
                Vendor Registration Submitted Successfully!
              </h2>
              <p className="text-sm text-[#5C433B] max-w-lg mx-auto">
                Application Reference ID:{" "}
                <strong className="font-mono text-[#8B1E3F]">{submittedCode}</strong>. Your profile has been recorded for our partnership &amp; verification desk. Our team will connect with you shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedCode("");
                  setBrandName("");
                  setContactPerson("");
                  setPhone("");
                  setEmail("");
                  setPortfolioPhotos([]);
                  setSelectedCategories([]);
                  setInterestedIn([]);
                  setSociallyResponsible(false);
                  setConsentChecked(false);
                }}
                className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Submit Another Vendor Registration
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* SECTION A: REGISTRATION TYPE (COMPANY vs INDIVIDUAL ARTIST) & DETAILS */}
              <section className="space-y-4">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  A. Registration Type &amp; Basic Details
                </h2>

                {/* Individual Artist vs Business Toggle */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setRegistrationType("Business / Company")}
                    className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition cursor-pointer ${
                      registrationType === "Business / Company"
                        ? "bg-[#F9F2E8] border-[#8B1E3F] ring-2 ring-[#C59B27]/40"
                        : "bg-[#FFFDF9] border-[#E8D7C3] hover:border-[#8B1E3F]/50"
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-[#8B1E3F] shrink-0" />
                    <div>
                      <div className="text-xs font-extrabold text-[#2B1B17]">Registered Business / Company</div>
                      <div className="text-[11px] text-[#5C433B]">Venues, Caterers, Planners, Agencies, Jewellers</div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegistrationType("Individual Artist / Freelancer")}
                    className={`flex items-center gap-3 p-4 rounded-2xl border text-left transition cursor-pointer ${
                      registrationType === "Individual Artist / Freelancer"
                        ? "bg-[#F9F2E8] border-[#8B1E3F] ring-2 ring-[#C59B27]/40"
                        : "bg-[#FFFDF9] border-[#E8D7C3] hover:border-[#8B1E3F]/50"
                    }`}
                  >
                    <User className="w-5 h-5 text-[#8B1E3F] shrink-0" />
                    <div>
                      <div className="text-xs font-extrabold text-[#2B1B17]">Individual Artist / Freelancer</div>
                      <div className="text-[11px] text-[#5C433B]">Makeup Artists, Anchors, Singers, Photographers, Pandits</div>
                    </div>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      {registrationType === "Individual Artist / Freelancer"
                        ? "Artist / Freelancer Full Name *"
                        : "Business / Brand Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder={
                        registrationType === "Individual Artist / Freelancer"
                          ? "e.g. Riya Verma (Bridal Makeup Artist)"
                          : "e.g. Royal Palace Banquets / Studio Glam"
                      }
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Contact Person &amp; Designation *</label>
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="e.g. Priya Sharma, Founder / Self"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Mobile / WhatsApp Number *</label>
                    <input
                      type="tel"
                      required
                      maxLength={15}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit Mobile / WhatsApp"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="business@email.com"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">Years in Business / Professional Experience *</label>
                    <input
                      type="text"
                      required
                      value={yearsInBusiness}
                      onChange={(e) => setYearsInBusiness(e.target.value)}
                      placeholder="e.g. 5 Years"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                </div>
              </section>

              {/* SECTION B: LOCATION-BASED DISCOVERY */}
              <section className="space-y-4">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2 flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  B. Location-Based Discovery &amp; Travel Availability
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Base City / State / Address *</label>
                    <input
                      type="text"
                      required
                      value={addressCityState}
                      onChange={(e) => setAddressCityState(e.target.value)}
                      placeholder="e.g. South Delhi, New Delhi"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Service Areas Covered *</label>
                    <input
                      type="text"
                      required
                      value={serviceLocations}
                      onChange={(e) => setServiceLocations(e.target.value)}
                      placeholder="e.g. Delhi NCR, Jaipur, Chandigarh"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Willingness to Travel *</label>
                    <select
                      value={travelWillingness}
                      onChange={(e) => setTravelWillingness(e.target.value)}
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    >
                      <option value="Local City Only">Local City Only</option>
                      <option value="Within City & Nearby NCR">Within City &amp; Nearby NCR</option>
                      <option value="Within State / Neighbouring States">Within State / Neighbouring States</option>
                      <option value="Pan-India / Destination Weddings">Pan-India / Destination Weddings</option>
                      <option value="Pan-India & International">Pan-India &amp; International</option>
                    </select>
                  </div>
                </div>
              </section>

              {/* SECTION C: VENDOR CATEGORY */}
              <section className="space-y-3">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  C. Vendor Category (Tick All That Apply)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-4">
                  {VENDOR_CATEGORY_OPTIONS.map((cat) => (
                    <label key={cat} className="flex items-start gap-2.5 text-xs font-semibold text-[#2B1B17] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(cat)}
                        onChange={() => toggleItem(selectedCategories, setSelectedCategories, cat)}
                        className="mt-0.5 h-4 w-4 accent-[#8B1E3F] rounded"
                      />
                      <span>{cat}</span>
                    </label>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Other Category (if not listed above)</label>
                  <input
                    type="text"
                    value={otherCategory}
                    onChange={(e) => setOtherCategory(e.target.value)}
                    placeholder="Specify any other wedding service"
                    className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                  />
                </div>
              </section>

              {/* SECTION D: PACKAGE, PRICING & COMMERCIAL PREFERENCES */}
              <section className="space-y-4">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  D. Packages, Indicative Pricing &amp; Commercial Interest
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Main Services / Products Offered *</label>
                    <input
                      type="text"
                      required
                      value={mainServices}
                      onChange={(e) => setMainServices(e.target.value)}
                      placeholder="e.g. Bridal Makeup, Banquet Hall, Mandap Décor"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Pricing Format</label>
                    <select
                      value={pricingType}
                      onChange={(e) => setPricingType(e.target.value)}
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    >
                      <option value="Starting Price">Starting Price</option>
                      <option value="Indicative Price Range">Indicative Price Range</option>
                      <option value="Customised Packages">Customised Packages</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Starting Price / Indicative Package Range *</label>
                    <input
                      type="text"
                      required
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      placeholder="e.g. Starting ₹25,000 / Packages ₹50,000 – ₹3,00,000"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Special Discount / Offer for Aashirwad Families</label>
                    <input
                      type="text"
                      value={discountOffer}
                      onChange={(e) => setDiscountOffer(e.target.value)}
                      placeholder="e.g. 10% special discount / complimentary trial"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-extrabold text-[#8B1E3F]">
                    Partnership Options Interested In (Tick All That Apply)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-4">
                    {INTERESTED_IN_OPTIONS.map((opt) => (
                      <label key={opt} className="flex items-start gap-2.5 text-xs font-semibold text-[#2B1B17] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={interestedIn.includes(opt)}
                          onChange={() => toggleItem(interestedIn, setInterestedIn, opt)}
                          className="mt-0.5 h-4 w-4 accent-[#8B1E3F] rounded"
                        />
                        <span>{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </section>

              {/* SECTION E: LEAD PREFERENCES */}
              <section className="space-y-4">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2 flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  E. Lead Preferences (Types of Enquiries You Prefer)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Preferred Customer Budget Range</label>
                    <select
                      value={leadBudgetRange}
                      onChange={(e) => setLeadBudgetRange(e.target.value)}
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    >
                      <option value="All Budgets">All Budgets</option>
                      <option value="Economy / Under ₹50,000">Economy / Under ₹50,000</option>
                      <option value="Mid-Range (₹50,000 – ₹2,50,000)">Mid-Range (₹50,000 – ₹2,50,000)</option>
                      <option value="Premium (₹2,50,000 – ₹10,00,000)">Premium (₹2,50,000 – ₹10,00,000)</option>
                      <option value="Luxury / VIP (₹10,00,000+)">Luxury / VIP (₹10,00,000+)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Preferred Event Locations</label>
                    <input
                      type="text"
                      value={leadLocations}
                      onChange={(e) => setLeadLocations(e.target.value)}
                      placeholder="e.g. Delhi NCR, Gurgaon, Noida"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Preferred Wedding Dates / Booking Notice</label>
                    <input
                      type="text"
                      value={leadNoticePeriod}
                      onChange={(e) => setLeadNoticePeriod(e.target.value)}
                      placeholder="e.g. Min 15 days notice / All seasons"
                      className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>
                </div>
              </section>

              {/* SECTION F: PORTFOLIO PHOTOS, VIDEOS & BROCHURES */}
              <section className="space-y-4 bg-[#FFFDF9] border border-[#C59B27]/50 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-[#8B1E3F]">
                  <Camera className="w-5 h-5" />
                  <h2 className="font-cinzel text-base sm:text-lg font-extrabold">
                    F. Portfolio Uploads — Photos, Videos, Brochures &amp; Social Links
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1">Instagram Profile / Reels Link</label>
                    <input
                      type="text"
                      value={instagramUrl}
                      onChange={(e) => setInstagramUrl(e.target.value)}
                      placeholder="https://instagram.com/yourhandle"
                      className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2 text-xs text-[#2B1B17]"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1 text-xs font-bold mb-1">
                      <Video className="w-3.5 h-3.5 text-[#8B1E3F]" /> YouTube / Portfolio Video Link
                    </label>
                    <input
                      type="text"
                      value={youtubeVideoUrl}
                      onChange={(e) => setYoutubeVideoUrl(e.target.value)}
                      placeholder="https://youtube.com/..."
                      className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2 text-xs text-[#2B1B17]"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-1 text-xs font-bold mb-1">
                      <FileText className="w-3.5 h-3.5 text-[#8B1E3F]" /> Website / Digital Brochure Link
                    </label>
                    <input
                      type="text"
                      value={websiteBrochureUrl}
                      onChange={(e) => setWebsiteBrochureUrl(e.target.value)}
                      placeholder="Website or Google Drive PDF brochure"
                      className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2 text-xs text-[#2B1B17]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1">Attach Brochure / Rate Card PDF (Optional)</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,image/*"
                    onChange={(e) => setBrochureFileName(e.target.files?.[0]?.name || "")}
                    className="block w-full text-xs text-[#5C433B] file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#8B1E3F] file:text-white hover:file:bg-[#6E1530] cursor-pointer"
                  />
                  {brochureFileName && (
                    <p className="text-[11px] text-emerald-800 font-semibold mt-1">Attached: {brochureFileName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold mb-2">Upload Portfolio / Venue Photographs (Up to 6 Photos)</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {portfolioPhotos.map((src, idx) => (
                      <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#E8D7C3] bg-[#F9F2E8]">
                        <img src={src} alt={`Portfolio ${idx + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removePhoto(idx)}
                          aria-label="Remove photo"
                          className="absolute top-1.5 right-1.5 bg-black/70 text-white rounded-full p-1 hover:bg-[#8B1E3F] cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    {portfolioPhotos.length < 6 && (
                      <label className="aspect-[4/3] rounded-xl border-2 border-dashed border-[#8B1E3F]/40 bg-[#F9F2E8] hover:bg-[#F2E5D5] flex flex-col items-center justify-center p-3 text-center cursor-pointer transition">
                        <Camera className="w-6 h-6 text-[#8B1E3F] mb-1" />
                        <span className="text-xs font-bold text-[#8B1E3F]">+ Upload Photos</span>
                        <span className="text-[10px] text-[#5C433B] mt-0.5">JPG / PNG ({6 - portfolioPhotos.length} left)</span>
                        <input type="file" accept="image/*" multiple onChange={handlePortfolioUpload} className="hidden" />
                      </label>
                    )}
                  </div>
                </div>
              </section>

              {/* SECTION G: VENDOR VERIFICATION & SOCIALLY RESPONSIBLE PARTNER */}
              <section className="space-y-4">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  G. Vendor Verification &amp; Socially Responsible Wedding Partner
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Business / Identity Credential (Optional for Verified Badge)</label>
                    <select
                      value={verificationDocType}
                      onChange={(e) => setVerificationDocType(e.target.value)}
                      className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17]"
                    >
                      <option value="None / Will Share Later">Will Share During Onboarding Call</option>
                      <option value="GST Registration">GST Registration Number</option>
                      <option value="Udyam / MSME Registration">Udyam / MSME Registration</option>
                      <option value="Shop & Establishment Certificate">Shop &amp; Establishment Certificate</option>
                      <option value="PAN / Govt ID (Individual Artist)">PAN / Govt ID (Individual Artist)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Credential / Registration Reference (Optional)</label>
                    <input
                      type="text"
                      value={verificationDocRef}
                      onChange={(e) => setVerificationDocRef(e.target.value)}
                      placeholder="e.g. GSTIN / Udyam No. (kept confidential)"
                      className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17]"
                    />
                  </div>
                  <p className="sm:col-span-2 text-[11px] text-[#5C433B] leading-relaxed">
                    <strong>What Vendor Verification Means:</strong> A &ldquo;Verified Vendor&rdquo; status is granted only after our team checks basic business credentials and contact details. It indicates completion of basic onboarding verification and does not constitute a guarantee of third-party service outcomes.
                  </p>
                </div>

                {/* Socially Responsible Wedding Partner Opt-In */}
                <div className="bg-[#F9F2E8] border border-[#C59B27]/60 rounded-2xl p-4 space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sociallyResponsible}
                      onChange={(e) => setSociallyResponsible(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#8B1E3F] rounded"
                    />
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#8B1E3F]">
                        <HeartHandshake className="w-4 h-4 text-[#C59B27]" />
                        <span>Join as a &ldquo;Socially Responsible Wedding Partner&rdquo; (Optional)</span>
                      </div>
                      <p className="text-xs text-[#5C433B] leading-relaxed">
                        Voluntarily offer preferential rates, community support, or additional value for eligible Community / Group Weddings and Simple Weddings.
                      </p>
                    </div>
                  </label>
                  {sociallyResponsible && (
                    <input
                      type="text"
                      value={socialOfferNote}
                      onChange={(e) => setSocialOfferNote(e.target.value)}
                      placeholder="Optional: Mention how you would like to support (e.g. 20% concessional rate for community weddings)"
                      className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3.5 py-2 text-xs text-[#2B1B17]"
                    />
                  )}
                </div>
              </section>

              {/* SECTION H: ADDITIONAL INFORMATION & DECLARATION */}
              <section className="space-y-3">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  H. Additional Information &amp; Declaration
                </h2>
                <textarea
                  rows={3}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  placeholder="Share awards, notable weddings covered, custom packages, or collaboration ideas..."
                  className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                />

                <div className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-5 space-y-3">
                  <p className="text-xs text-[#2B1B17] leading-relaxed">
                    I confirm that the information provided is accurate to the best of my knowledge. I understand that this is a free registration enquiry only and does not create a binding partnership or guarantee customer bookings. Any paid listing fees, advertising charges, or collaboration terms will be agreed separately in writing. I consent to being contacted by AASHIRWAD WEDDINGS / AASHIRWAAD MATRIMONY.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block text-xs font-bold mb-1">Authorised Name *</label>
                      <input
                        type="text"
                        required
                        value={authorisedName}
                        onChange={(e) => setAuthorisedName(e.target.value)}
                        placeholder="Full name of authorised signatory"
                        className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3.5 py-2 text-sm text-[#2B1B17]"
                      />
                    </div>
                    <div className="flex items-end">
                      <label className="flex items-start gap-2.5 text-xs font-bold text-[#2B1B17] cursor-pointer py-2">
                        <input
                          type="checkbox"
                          required
                          checked={consentChecked}
                          onChange={(e) => setConsentChecked(e.target.checked)}
                          className="mt-0.5 h-4 w-4 accent-[#8B1E3F] rounded"
                        />
                        <span>I agree to the Declaration &amp; Consent above *</span>
                      </label>
                    </div>
                  </div>
                </div>
              </section>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm shadow-md inline-flex items-center justify-center gap-2 cursor-pointer transition disabled:opacity-60"
              >
                <ShieldCheck className="w-4 h-4 text-[#F5D68E]" />
                <span>
                  {isSubmitting
                    ? "Submitting Vendor Registration..."
                    : "Submit Free Vendor Registration Enquiry"}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
