"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, ShieldCheck, Camera, X } from "lucide-react";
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
  "Marriage Counsellor / Other",
];

const INTERESTED_IN_OPTIONS = [
  "Basic vendor listing",
  "Featured vendor promotion",
  "Paid advertising",
  "Exclusive offer partner",
  "Wedding package collaboration",
  "Social media / seasonal campaigns",
  "Enquiry / lead opportunities",
  "Premium / annual partnership",
];

export default function PartnerRegisterPage() {
  // A. Business Details
  const [brandName, setBrandName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [socialHandles, setSocialHandles] = useState("");
  const [addressCityState, setAddressCityState] = useState("");
  const [yearsInBusiness, setYearsInBusiness] = useState("");

  // B. Vendor Category (multi-select)
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [otherCategory, setOtherCategory] = useState("");

  // C. Services & Commercial Preferences
  const [mainServices, setMainServices] = useState("");
  const [serviceLocations, setServiceLocations] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [discountOffer, setDiscountOffer] = useState("");
  const [interestedIn, setInterestedIn] = useState<string[]>([]);

  // Portfolio / Gallery Photos (up to 6 images)
  const [portfolioPhotos, setPortfolioPhotos] = useState<string[]>([]);

  // D. Additional Information
  const [additionalInfo, setAdditionalInfo] = useState("");

  // E. Declaration & Consent
  const [authorisedName, setAuthorisedName] = useState("");
  const [consentChecked, setConsentChecked] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `AW-BIZ-${Math.floor(100000 + Math.random() * 900000)}`;
    const categories = [
      ...selectedCategories,
      ...(otherCategory.trim() ? [`Other: ${otherCategory.trim()}`] : []),
    ];

    const record = {
      id: code,
      role: categories[0] || "Business Partner / Vendor",
      fullName: contactPerson,
      orgName: brandName,
      phone,
      email,
      city: addressCityState,
      experience: yearsInBusiness,
      detail: `${mainServices} | Range: ${priceRange || "On Request"} | Photos: ${portfolioPhotos.length}`,
      idType: "Partner Declaration",
      categories,
      interestedIn,
      socialHandles,
      serviceLocations,
      discountOffer,
      additionalInfo,
      authorisedName,
      status: "Pending Review",
      createdAt: new Date().toLocaleString("en-IN"),
    };

    try {
      const list = JSON.parse(localStorage.getItem("aashirwaad_partner_registrations") || "[]");
      list.unshift(record);
      localStorage.setItem("aashirwaad_partner_registrations", JSON.stringify(list));
    } catch {}

    void postMatrimonyApi("/inquiries", {
      inquiryType: "Vendor Partnership & Advertising Registration",
      fullName: contactPerson,
      phone,
      email,
      city: addressCityState,
      details: {
        brandName,
        socialHandles,
        yearsInBusiness,
        categories,
        mainServices,
        serviceLocations,
        priceRange,
        discountOffer,
        interestedIn,
        portfolioCount: portfolioPhotos.length,
        additionalInfo,
        authorisedName,
      },
    });

    setSubmittedCode(code);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Visual Banner Header */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8D7C3] shadow-sm">
          <img
            src="/aashirwaad-matrimony/cat-premium.jpg"
            alt="Aashirwaad Matrimony Wedding Business Partners"
            className="w-full h-48 sm:h-60 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/90 via-[#5E142B]/55 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <span className="inline-flex items-center gap-1.5 w-fit bg-white/95 text-[#8B1E3F] text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3 h-3 text-[#C59B27]" />
              Connecting Families • Celebrating Traditions • Empowering Wedding Businesses
            </span>
            <h1 className="font-cinzel text-2xl sm:text-4xl font-extrabold">
              Vendor Partnership &amp; Advertising Enquiry Form
            </h1>
            <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-2xl">
              Please complete the details below and upload your portfolio / gallery photos so our team can showcase your business to families across Aashirwaad Matrimony.
            </p>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm">
          {submittedCode ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-[#8B1E3F] mx-auto" />
              <h2 className="font-cinzel text-2xl font-bold text-[#2B1B17]">
                Business Partner Registration Submitted!
              </h2>
              <p className="text-sm text-[#5C433B] max-w-md mx-auto">
                Application Reference ID:{" "}
                <strong className="font-mono text-[#8B1E3F]">{submittedCode}</strong>. Our partnership desk will review your business profile and portfolio photos and connect with you shortly.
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
                  setConsentChecked(false);
                }}
                className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Submit Another Business Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* SECTION A: BUSINESS DETAILS */}
              <section className="space-y-4">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  A. Business Details
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Business / Brand Name *</label>
                    <input type="text" required value={brandName} onChange={(e) => setBrandName(e.target.value)} placeholder="e.g. Royal Palace Banquets / Studio Glam" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Contact Person &amp; Designation *</label>
                    <input type="text" required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} placeholder="e.g. Priya Sharma, Founder" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Mobile / WhatsApp Number *</label>
                    <input type="tel" required maxLength={15} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit Mobile / WhatsApp" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Email Address *</label>
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="business@email.com" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Website / Social Media Handles</label>
                    <input type="text" value={socialHandles} onChange={(e) => setSocialHandles(e.target.value)} placeholder="Website, Instagram, Facebook, YouTube" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Business Address / City / State *</label>
                    <input type="text" required value={addressCityState} onChange={(e) => setAddressCityState(e.target.value)} placeholder="Full address, City, State" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold mb-1">Years in Business *</label>
                    <input type="text" required value={yearsInBusiness} onChange={(e) => setYearsInBusiness(e.target.value)} placeholder="e.g. 5 Years" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                </div>
              </section>

              {/* SECTION B: VENDOR CATEGORY (TICK ALL THAT APPLY) */}
              <section className="space-y-3">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  B. Vendor Category (Tick All That Apply)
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
                  <input type="text" value={otherCategory} onChange={(e) => setOtherCategory(e.target.value)} placeholder="Specify any other wedding service" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
              </section>

              {/* SECTION C: SERVICES & COMMERCIAL PREFERENCES */}
              <section className="space-y-4">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  C. Services &amp; Commercial Preferences
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold mb-1">Main Services / Products Offered *</label>
                    <input type="text" required value={mainServices} onChange={(e) => setMainServices(e.target.value)} placeholder="e.g. Bridal Makeup, Banquet Hall, Mandap Décor" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Service Locations / Areas Served *</label>
                    <input type="text" required value={serviceLocations} onChange={(e) => setServiceLocations(e.target.value)} placeholder="e.g. Delhi NCR, Patna, Pan-India" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Typical Package / Price Range *</label>
                    <input type="text" required value={priceRange} onChange={(e) => setPriceRange(e.target.value)} placeholder="e.g. ₹25,000 – ₹3,00,000" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">Discount / Value-Added Offer (if any)</label>
                    <input type="text" value={discountOffer} onChange={(e) => setDiscountOffer(e.target.value)} placeholder="e.g. 10% special discount for Aashirwaad families" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-extrabold text-[#8B1E3F]">
                    Interested in (Tick All That Apply)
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

              {/* PORTFOLIO & GALLERY PHOTOS UPLOAD */}
              <section className="space-y-3 bg-[#FFFDF9] border border-[#C59B27]/50 rounded-2xl p-5">
                <div className="flex items-center gap-2 text-[#8B1E3F]">
                  <Camera className="w-5 h-5" />
                  <h2 className="font-cinzel text-base sm:text-lg font-extrabold">
                    Upload Portfolio / Venue Gallery Photographs (Up to 6 Photos)
                  </h2>
                </div>
                <p className="text-xs text-[#5C433B]">
                  Showcase your real work — bridal makeup looks, decorated mandaps, banquet hall setups, catering spreads, jewellery, or wedding photography so families can see your quality directly.
                </p>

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
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handlePortfolioUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </section>

              {/* SECTION D: ADDITIONAL INFORMATION */}
              <section className="space-y-2">
                <h2 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] border-b border-[#E8D7C3] pb-2">
                  D. Additional Information
                </h2>
                <label className="block text-xs font-bold mb-1">Anything else you would like us to know:</label>
                <textarea rows={3} value={additionalInfo} onChange={(e) => setAdditionalInfo(e.target.value)} placeholder="Share awards, notable events, special packages, or collaboration ideas..." className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
              </section>

              {/* SECTION E: DECLARATION & CONSENT */}
              <section className="space-y-3 bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-5">
                <h2 className="font-cinzel text-base font-extrabold text-[#8B1E3F]">
                  E. Declaration &amp; Consent
                </h2>
                <p className="text-xs text-[#2B1B17] leading-relaxed">
                  I confirm that the information provided is accurate to the best of my knowledge. I understand that submitting this form expresses interest only and does not create a binding partnership. Any listing fees, advertising charges, discounts, campaign deliverables, data handling and other terms will be agreed separately in writing. I consent to being contacted by AASHIRWAAD MATRIMONY regarding vendor collaboration.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="block text-xs font-bold mb-1">Authorised Name *</label>
                    <input type="text" required value={authorisedName} onChange={(e) => setAuthorisedName(e.target.value)} placeholder="Full name of authorised signatory" className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3.5 py-2 text-sm text-[#2B1B17]" />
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
              </section>

              <button
                type="submit"
                className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm shadow-md inline-flex items-center justify-center gap-2 cursor-pointer transition"
              >
                <ShieldCheck className="w-4 h-4 text-[#F5D68E]" />
                <span>Submit Vendor Partnership &amp; Portfolio Registration</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
