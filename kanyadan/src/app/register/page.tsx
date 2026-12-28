"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  ShieldCheck, 
  Lock, 
  ArrowRight, 
  ArrowLeft, 
  User, 
  Heart, 
  CheckCircle2, 
  Smartphone, 
  Mail, 
  Building2, 
  GraduationCap, 
  Briefcase, 
  Calendar, 
  Clock, 
  Sparkles,
  Info,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";
import { postMatrimonyApi } from "@/lib/api-client";

function RegisterContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Multi-step tracker: 0: Mobile+OTP, 1: Profile For & Gender, 2: Name/DOB/Email, 3: Religion/Location, 4: Lifestyle, 5: Education, 6: Career & Income, 7: Under Screening Success
  const [currentStep, setCurrentStep] = useState(0);

  // Mobile & OTP state
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [isMobileVerified, setIsMobileVerified] = useState(false);
  const [otpError, setOtpError] = useState("");

  // Step 1: Profile For & Gender
  const [profileFor, setProfileFor] = useState("Myself");
  const [gender, setGender] = useState("Female");
  const [candidateConsent, setCandidateConsent] = useState(false);
  const [consentError, setConsentError] = useState("");
  const [draftSavedAt, setDraftSavedAt] = useState<string>("");

  // Additional Profile Depth (Family, Partner Preferences, About Me)
  const [familyBackground, setFamilyBackground] = useState("");
  const [partnerPreferences, setPartnerPreferences] = useState("");
  const [aboutMe, setAboutMe] = useState("");

  // Photos + Identity Verification (Aadhaar / Govt ID)
  const [uploadedPhotos, setUploadedPhotos] = useState<string[]>([]);
  const [idProofType, setIdProofType] = useState("Aadhaar Card");
  const [idProofNumber, setIdProofNumber] = useState("");
  const [idProofFileName, setIdProofFileName] = useState("");

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 3 - uploadedPhotos.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedPhotos((prev) => [...prev, String(reader.result || "")].slice(0, 3));
      };
      reader.readAsDataURL(file);
    });
  };

  // Step 2: Name, DOB, Email
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dobDay, setDobDay] = useState("15");
  const [dobMonth, setDobMonth] = useState("06");
  const [dobYear, setDobYear] = useState("1998");
  const [email, setEmail] = useState("");

  // Step 3: Religion, Community, Location
  const [religion, setReligion] = useState("Hindu");
  const [motherTongue, setMotherTongue] = useState("Hindi");
  const [caste, setCaste] = useState("");
  const [country, setCountry] = useState("India");
  const [stateCity, setStateCity] = useState("Delhi NCR");

  // Step 4: Personal Lifestyle & Appearance
  const [maritalStatus, setMaritalStatus] = useState("Never Married");
  const [height, setHeight] = useState("5' 5\" (165 cm)");
  const [diet, setDiet] = useState("Veg");

  // Step 5: Education
  const [highestEducation, setHighestEducation] = useState("B.Tech / B.E.");
  const [collegeName, setCollegeName] = useState("");

  // Step 6: Career, Income & Wedding Budget
  const [workWith, setWorkWith] = useState("Private Sector");
  const [workAs, setWorkAs] = useState("Software Professional");
  const [companyName, setCompanyName] = useState("");
  const [incomeType, setIncomeType] = useState<"Yearly" | "Monthly">("Yearly");
  const [incomeMin, setIncomeMin] = useState("₹10 Lakh");
  const [incomeMax, setIncomeMax] = useState("₹20 Lakh");
  const [weddingBudgetMin, setWeddingBudgetMin] = useState("₹10 Lakhs");
  const [weddingBudgetMax, setWeddingBudgetMax] = useState("₹25 Lakhs");
  const [dignityConsent, setDignityConsent] = useState(false);

  // Auto-fill from URL params if coming from HomePage search bar
  useEffect(() => {
    const qLookingFor = searchParams.get("lookingFor");
    const qReligion = searchParams.get("religion");
    const qMotherTongue = searchParams.get("motherTongue");
    const qZone = searchParams.get("zone");

    if (qLookingFor) {
      setGender(qLookingFor === "Bride" || qLookingFor === "Woman" ? "Female" : "Male");
    }
    if (qZone === "regular" || qZone === "vip") {
      setDignityConsent(true);
    }
    if (qReligion && qReligion !== "All Religions") {
      setReligion(qReligion);
    }
    if (qMotherTongue && qMotherTongue !== "Any") {
      setMotherTongue(qMotherTongue);
    }
  }, [searchParams]);

  // Restore saved registration draft from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("aashirwaad_register_draft");
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d.mobileNumber) setMobileNumber(d.mobileNumber);
      if (d.profileFor) setProfileFor(d.profileFor);
      if (d.gender) setGender(d.gender);
      if (typeof d.candidateConsent === "boolean") setCandidateConsent(d.candidateConsent);
      if (d.firstName) setFirstName(d.firstName);
      if (d.lastName) setLastName(d.lastName);
      if (d.email) setEmail(d.email);
      if (d.religion) setReligion(d.religion);
      if (d.motherTongue) setMotherTongue(d.motherTongue);
      if (d.caste) setCaste(d.caste);
      if (d.stateCity) setStateCity(d.stateCity);
      if (d.highestEducation) setHighestEducation(d.highestEducation);
      if (d.collegeName) setCollegeName(d.collegeName);
      if (d.workAs) setWorkAs(d.workAs);
      if (d.companyName) setCompanyName(d.companyName);
      if (d.familyBackground) setFamilyBackground(d.familyBackground);
      if (d.partnerPreferences) setPartnerPreferences(d.partnerPreferences);
      if (d.aboutMe) setAboutMe(d.aboutMe);
      if (typeof d.currentStep === "number" && d.currentStep > 0 && d.currentStep < 7) {
        setCurrentStep(d.currentStep);
      }
      if (d.savedAt) setDraftSavedAt(d.savedAt);
    } catch {}
  }, []);

  // Auto-save draft whenever key fields change (before final submission)
  useEffect(() => {
    if (currentStep === 7) return;
    if (!mobileNumber && !firstName && !email) return;
    try {
      const savedAt = new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
      localStorage.setItem(
        "aashirwaad_register_draft",
        JSON.stringify({
          currentStep,
          mobileNumber,
          profileFor,
          gender,
          candidateConsent,
          firstName,
          lastName,
          email,
          religion,
          motherTongue,
          caste,
          stateCity,
          highestEducation,
          collegeName,
          workAs,
          companyName,
          familyBackground,
          partnerPreferences,
          aboutMe,
          savedAt,
        })
      );
      setDraftSavedAt(savedAt);
    } catch {}
  }, [
    currentStep,
    mobileNumber,
    profileFor,
    gender,
    candidateConsent,
    firstName,
    lastName,
    email,
    religion,
    motherTongue,
    caste,
    stateCity,
    highestEducation,
    collegeName,
    workAs,
    companyName,
    familyBackground,
    partnerPreferences,
    aboutMe,
  ]);

  const handleClearDraft = () => {
    try {
      localStorage.removeItem("aashirwaad_register_draft");
    } catch {}
    setDraftSavedAt("");
    setCurrentStep(0);
    setMobileNumber("");
    setFirstName("");
    setLastName("");
    setEmail("");
    setFamilyBackground("");
    setPartnerPreferences("");
    setAboutMe("");
    setCandidateConsent(false);
  };

  // Profile Completeness % calculation
  const completenessFields = [
    mobileNumber.length >= 10,
    Boolean(profileFor),
    Boolean(firstName.trim()),
    Boolean(lastName.trim()),
    Boolean(email.trim()),
    Boolean(religion),
    Boolean(stateCity.trim()),
    Boolean(highestEducation),
    Boolean(workAs.trim()),
    Boolean(familyBackground.trim()),
    Boolean(partnerPreferences.trim()),
    Boolean(aboutMe.trim()),
  ];
  const completenessPercent = Math.round(
    (completenessFields.filter(Boolean).length / completenessFields.length) * 100
  );

  // Handle Mobile Number Continue (Direct to Step 1 without OTP; manual verification disclaimer shown)
  const handleContinueFromMobile = () => {
    if (!mobileNumber || mobileNumber.length < 10) {
      setOtpError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setOtpError("");
    setIsMobileVerified(true);
    setCurrentStep(1);
  };

  // Handle Final Submit
  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `AW-${Math.floor(100000 + Math.random() * 900000)}`;
    const savedProfile = {
      profileId: generatedId,
      firstName: firstName || "Member",
      lastName: lastName || "",
      gender,
      profileFor,
      mobileNumber,
      email,
      religion,
      motherTongue,
      stateCity,
      highestEducation,
      workAs,
      familyBackground,
      partnerPreferences,
      aboutMe,
      uploadedPhotosCount: uploadedPhotos.length,
      idProofType,
      idProofNumber,
      idProofFileName,
      familyPhotoConsentOnly: true,
      screeningStatus: "Under Screening",
      createdAt: new Date().toLocaleString("en-IN"),
    };
    try {
      localStorage.removeItem("aashirwaad_register_draft");
      localStorage.setItem("aashirwaad_my_profile", JSON.stringify(savedProfile));
      const all = JSON.parse(localStorage.getItem("aashirwaad_all_profiles") || "[]");
      all.unshift(savedProfile);
      localStorage.setItem("aashirwaad_all_profiles", JSON.stringify(all));
    } catch {}
    void postMatrimonyApi("/profiles", {
      mobileNumber,
      profileFor,
      candidateConsent,
      gender,
      firstName: firstName || "Member",
      lastName: lastName || "",
      dob: `${dobYear}-${dobMonth}-${dobDay}`,
      email,
      religion,
      motherTongue,
      caste,
      country,
      stateCity,
      maritalStatus,
      height,
      diet,
      highestEducation,
      collegeName,
      workWith,
      workAs,
      companyName,
      incomeType,
      incomeMin,
      incomeMax,
      weddingBudgetMin,
      weddingBudgetMax,
      familyBackground,
      partnerPreferences,
      aboutMe,
      dignityConsent,
      zone: "regular",
    });
    setDraftSavedAt("");
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    setCurrentStep(7); // Show screening confirmation
  };

  const profileForOptions = [
    "Myself",
    "My Son",
    "My Daughter",
    "My Brother",
    "My Sister",
    "My Friend",
    "My Relative"
  ];

  const maritalStatusOptions = [
    "Never Married",
    "Divorced",
    "Widowed",
    "Awaiting Divorce",
    "Annulled"
  ];

  const dietOptions = [
    "Veg",
    "Non-Veg",
    "Occasionally Non-Veg",
    "Eggetarian",
    "Jain",
    "Vegan"
  ];

  const incomeMinOptions = [
    "No Income",
    "₹2 Lakh",
    "₹3 Lakh",
    "₹5 Lakh",
    "₹7.5 Lakh",
    "₹10 Lakh",
    "₹15 Lakh",
    "₹20 Lakh",
    "₹30 Lakh",
    "₹50 Lakh",
    "₹75 Lakh",
    "₹1 Crore",
  ];

  const incomeMaxOptions = [
    "₹3 Lakh",
    "₹5 Lakh",
    "₹7.5 Lakh",
    "₹10 Lakh",
    "₹15 Lakh",
    "₹20 Lakh",
    "₹30 Lakh",
    "₹50 Lakh",
    "₹75 Lakh",
    "₹1 Crore",
    "₹2 Crore+",
  ];

  const weddingBudgetMinOptions = [
    "₹2 Lakhs",
    "₹5 Lakhs",
    "₹8 Lakhs",
    "₹10 Lakhs",
    "₹15 Lakhs",
    "₹20 Lakhs",
    "₹30 Lakhs",
    "₹50 Lakhs",
    "₹75 Lakhs",
    "₹1 Crore",
  ];

  const weddingBudgetMaxOptions = [
    "₹5 Lakhs",
    "₹10 Lakhs",
    "₹15 Lakhs",
    "₹20 Lakhs",
    "₹25 Lakhs",
    "₹35 Lakhs",
    "₹50 Lakhs",
    "₹75 Lakhs",
    "₹1 Crore",
    "₹2 Crore+",
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-white font-sans flex flex-col justify-between">
      
      {/* =========================================================================
          TOP PROGRESS BAR / HEADER
      ========================================================================== */}
      <div className="bg-white border-b border-[#E8D7C3] py-3.5 px-4 sm:px-8 sticky top-0 z-30 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <img 
              src="/aashirwaad-matrimony/logo-royal.svg" 
              alt="AASHIRWAAD Matrimony" 
              className="h-10 sm:h-11 w-auto object-contain"
            />
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#F9F2E8] text-[#8B1E3F] border border-[#DFCBB5]">
              Registration Desk
            </span>
          </Link>

          {currentStep > 0 && currentStep < 7 && (
            <div className="flex items-center gap-3 text-xs font-medium text-[#7A5E54]">
              {draftSavedAt && (
                <button
                  type="button"
                  onClick={handleClearDraft}
                  title="Clear saved draft"
                  className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[#8B1E3F] bg-[#FFFDF9] border border-[#E8D7C3] px-2.5 py-1 rounded-full hover:border-[#8B1E3F] transition cursor-pointer"
                >
                  <span>Draft Saved ({draftSavedAt})</span>
                  <span className="text-[#7A5E54]">• Clear</span>
                </button>
              )}
              <div className="flex items-center gap-2">
                <span>Step {currentStep}/6 • {completenessPercent}%</span>
                <div className="w-20 sm:w-28 h-2 bg-[#F9F2E8] rounded-full overflow-hidden border border-[#E8D7C3]">
                  <div 
                    className="h-full bg-[#8B1E3F] transition-all duration-300" 
                    style={{ width: `${Math.max((currentStep / 6) * 100, completenessPercent)}%` }}
                  />
                </div>
              </div>
            </div>
          )}

          {currentStep === 7 && (
            <span className="text-xs font-bold text-[#8B1E3F] bg-[#F9F2E8] px-3 py-1 rounded-full border border-[#DFCBB5]">
              ✓ Registration Completed
            </span>
          )}
        </div>
      </div>

      {/* =========================================================================
          MAIN CONTAINER (SHAADI.COM STEPPING FORM)
      ========================================================================== */}
      <main className="max-w-xl w-full mx-auto p-4 sm:p-6 my-auto">
        <div className="hero-card-rise bg-white rounded-2xl shadow-xl border border-[#E8D7C3] p-6 sm:p-8">

          {/* =====================================================================
              STEP 0: MOBILE NUMBER & VERIFICATION DISCLAIMER (DIRECT TO STEP 1)
          ====================================================================== */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 bg-[#F9F2E8] text-[#8B1E3F] rounded-full flex items-center justify-center mx-auto mb-3 border border-[#DFCBB5]">
                  <Smartphone className="w-7 h-7" />
                </div>
                <h2 className="text-2xl font-bold text-[#2B1B17]">
                  Enter Mobile Number
                </h2>
                <p className="text-xs sm:text-sm text-[#7A5E54] mt-1">
                  Enter your active mobile number to begin creating your matrimonial profile.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#5C433B] mb-1.5">
                    Mobile Number *
                  </label>
                  <div className="flex rounded-xl border border-[#DFCBB5] overflow-hidden focus-within:ring-2 focus-within:ring-[#FF8917]">
                    <span className="bg-[#F9F2E8] px-3.5 py-3 text-sm font-semibold text-[#2B1B17] border-r border-[#DFCBB5] flex items-center">
                      +91 (India)
                    </span>
                    <input 
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="Enter 10-digit mobile number"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ""))}
                      className="w-full px-4 py-3 text-base font-semibold text-[#2B1B17] bg-white placeholder:text-[#9A8178] focus:outline-none"
                    />
                  </div>
                  {otpError && (
                    <p className="text-xs text-[#8B1E3F] mt-1.5 font-medium">{otpError}</p>
                  )}
                </div>

                {/* Clear Profile Verification Disclaimer */}
                <div className="bg-[#FFFDF9] border border-[#E2CEB8] rounded-xl p-3.5 text-xs text-[#2B1B17] flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#8B1E3F] shrink-0 mt-0.5" />
                  <p className="leading-relaxed text-[11px] sm:text-xs">
                    <strong className="text-[#8B1E3F]">Verification Disclaimer:</strong> Your mobile number and submitted details will be verified by our Aashirwaad Matrimony screening desk. <strong>Your profile will be made public and visible to matches only after verification is completed.</strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleContinueFromMobile}
                  className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Continue to Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="border-t border-[#E8D7C3] pt-4 flex items-center justify-center gap-3 text-[11px] text-[#7A5E54]">
                <span className="flex items-center gap-1">
                  <Lock className="w-3 h-3 text-[#8B1E3F]" /> End-to-end encrypted
                </span>
                <span>•</span>
                <span>Zero spam guarantee</span>
              </div>
            </div>
          )}

          {/* =====================================================================
              STEP 1: THIS PROFILE IS FOR & GENDER (SHAADI.COM SCREENSHOT 8)
          ====================================================================== */}
          {currentStep === 1 && (
            <div className="space-y-6">
              
              <div className="text-center">
                <div className="w-12 h-12 bg-[#F9F2E8] text-[#8B1E3F] rounded-full flex items-center justify-center mx-auto mb-2">
                  <User className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-[#2B1B17]">
                  Create Profile
                </h2>
                <p className="text-xs text-[#7A5E54] mt-0.5">
                  Choose whether you are creating your own profile or creating it for someone else
                </p>
              </div>

              {/* Two Clean Registration Routes: Self-Registration vs Created by Someone Else */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setProfileFor("Myself");
                    setConsentError("");
                  }}
                  className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
                    profileFor === "Myself"
                      ? "bg-[#8B1E3F] border-[#8B1E3F] text-white shadow-md"
                      : "bg-[#F9F2E8] border-[#E8D7C3] text-[#2B1B17] hover:border-[#8B1E3F]/60"
                  }`}
                >
                  <p className={`text-sm font-extrabold ${profileFor === "Myself" ? "text-[#F5D68E]" : "text-[#8B1E3F]"}`}>
                    Self-Registration
                  </p>
                  <p className={`text-[11px] mt-0.5 ${profileFor === "Myself" ? "text-white/90" : "text-[#5C433B]"}`}>
                    Bride or groom creating their own profile
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (profileFor === "Myself") setProfileFor("My Son");
                  }}
                  className={`p-4 rounded-2xl border-2 text-left transition cursor-pointer ${
                    profileFor !== "Myself"
                      ? "bg-[#8B1E3F] border-[#8B1E3F] text-white shadow-md"
                      : "bg-[#F9F2E8] border-[#E8D7C3] text-[#2B1B17] hover:border-[#8B1E3F]/60"
                  }`}
                >
                  <p className={`text-sm font-extrabold ${profileFor !== "Myself" ? "text-[#F5D68E]" : "text-[#8B1E3F]"}`}>
                    Created by Someone Else
                  </p>
                  <p className={`text-[11px] mt-0.5 ${profileFor !== "Myself" ? "text-white/90" : "text-[#5C433B]"}`}>
                    Parent, sibling, friend, or relative (with consent)
                  </p>
                </button>
              </div>

              {/* Relationship Pills — Shown cleanly when Created by Someone Else */}
              {profileFor !== "Myself" && (
                <div className="space-y-2">
                  <label className="block text-center text-[11px] font-bold uppercase tracking-wider text-[#7A5E54]">
                    Select Relationship to Candidate
                  </label>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {profileForOptions.filter((opt) => opt !== "Myself").map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setProfileFor(opt)}
                        className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border cursor-pointer ${
                          profileFor === opt
                            ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-sm"
                            : "bg-[#F9F2E8] text-[#2B1B17] border-[#E8D7C3] hover:border-[#8B1E3F]/50"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Mandatory Candidate Consent when Parent/Guardian registers */}
              {profileFor !== "Myself" && (
                <div className="bg-[#FFFDF9] border border-[#E2CEB8] rounded-xl p-3.5 space-y-1.5">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={candidateConsent}
                      onChange={(e) => {
                        setCandidateConsent(e.target.checked);
                        if (e.target.checked) setConsentError("");
                      }}
                      className="mt-0.5 h-4 w-4 accent-[#8B1E3F] rounded"
                    />
                    <span className="text-xs text-[#2B1B17] leading-relaxed">
                      <strong>Candidate Consent Required:</strong> I confirm that this profile is being created with the adult candidate&apos;s full knowledge and permission to publish their information.
                    </span>
                  </label>
                  {consentError && (
                    <p className="text-[11px] text-red-400 pl-6 font-semibold">
                      {consentError}
                    </p>
                  )}
                </div>
              )}

              {/* Gender Section */}
              <div className="pt-2">
                <label className="block text-center text-xs font-bold uppercase tracking-wider text-[#7A5E54] mb-2">
                  Gender
                </label>
                <div className="flex gap-4 justify-center">
                  {["Male", "Female"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`px-8 py-2.5 rounded-full text-sm font-semibold transition-all border cursor-pointer ${
                        gender === g
                          ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-sm"
                          : "bg-[#F9F2E8] text-[#2B1B17] border-[#E8D7C3] hover:border-[#8B1E3F]/45"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>

              {/* Genuine seekers warning alert */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs text-amber-900 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed text-[11px] sm:text-xs">
                  <strong>Notice:</strong> This platform is built exclusively for genuine match seekers. Your progress is auto-saved so you can complete your profile anytime.
                </p>
              </div>

              {/* Continue Button */}
              <button
                type="button"
                onClick={() => {
                  if (profileFor !== "Myself" && !candidateConsent) {
                    setConsentError("Please confirm candidate consent before continuing.");
                    return;
                  }
                  setCurrentStep(2);
                }}
                className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Continue to Step 2</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>
          )}

          {/* =====================================================================
              STEP 2: NAME, DATE OF BIRTH & EMAIL (SHAADI.COM STEP 2)
          ====================================================================== */}
          {currentStep === 2 && (
            <div className="space-y-5">
              
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2B1B17]">
                  Basic Information
                </h2>
                <p className="text-xs text-[#7A5E54] mt-1">
                  Tell us who is seeking a life partner
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sharma"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Date of Birth Dropdowns */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Date of Birth *
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <select
                    value={dobDay}
                    onChange={(e) => setDobDay(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  >
                    {Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0")).map((d) => (
                      <option key={d} value={d}>Day: {d}</option>
                    ))}
                  </select>

                  <select
                    value={dobMonth}
                    onChange={(e) => setDobMonth(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  >
                    {[
                      { val: "01", name: "Jan" }, { val: "02", name: "Feb" }, { val: "03", name: "Mar" },
                      { val: "04", name: "Apr" }, { val: "05", name: "May" }, { val: "06", name: "Jun" },
                      { val: "07", name: "Jul" }, { val: "08", name: "Aug" }, { val: "09", name: "Sep" },
                      { val: "10", name: "Oct" }, { val: "11", name: "Nov" }, { val: "12", name: "Dec" }
                    ].map((m) => (
                      <option key={m.val} value={m.val}>{m.name}</option>
                    ))}
                  </select>

                  <select
                    value={dobYear}
                    onChange={(e) => setDobYear(e.target.value)}
                    className="px-3 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  >
                    {Array.from({ length: 45 }, (_, i) => String(2005 - i)).map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                />
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="w-1/3 border border-[#DFCBB5] hover:bg-[#F9F2E8] text-[#2B1B17] font-semibold py-3 rounded-xl text-sm transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="w-2/3 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-3 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-1.5"
                >
                  <span>Continue to Step 3</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =====================================================================
              STEP 3: RELIGION, COMMUNITY & LOCATION (SHAADI.COM STEP 3)
          ====================================================================== */}
          {currentStep === 3 && (
            <div className="space-y-5">
              
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2B1B17]">
                  Religion &amp; Location
                </h2>
                <p className="text-xs text-[#7A5E54] mt-1">
                  Helps prospective matches find you by culture and city
                </p>
              </div>

              {/* Religion Dropdown */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Religion *
                </label>
                <select
                  value={religion}
                  onChange={(e) => setReligion(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                >
                  <option value="Hindu">Hindu</option>
                  <option value="Muslim">Muslim</option>
                  <option value="Sikh">Sikh</option>
                  <option value="Christian">Christian</option>
                  <option value="Jain">Jain</option>
                  <option value="Buddhist">Buddhist</option>
                  <option value="Parsi">Parsi</option>
                  <option value="Jewish">Jewish</option>
                  <option value="Spiritual / Other">Spiritual / Other</option>
                </select>
              </div>

              {/* Mother Tongue / Community */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Mother Tongue / Community *
                </label>
                <select
                  value={motherTongue}
                  onChange={(e) => setMotherTongue(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                >
                  <option value="Hindi">Hindi</option>
                  <option value="Punjabi">Punjabi</option>
                  <option value="Bengali">Bengali</option>
                  <option value="Marathi">Marathi</option>
                  <option value="Telugu">Telugu</option>
                  <option value="Tamil">Tamil</option>
                  <option value="Gujarati">Gujarati</option>
                  <option value="Urdu">Urdu</option>
                  <option value="Kannada">Kannada</option>
                  <option value="Malayalam">Malayalam</option>
                  <option value="Odia">Odia</option>
                  <option value="Marwari">Marwari</option>
                  <option value="Bhojpuri">Bhojpuri</option>
                  <option value="Assamese">Assamese</option>
                  <option value="English">English</option>
                </select>
              </div>

              {/* Caste / Subcaste (Optional) */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Sub-caste / Gotra (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Brahmin, Rajput, Kayastha, etc."
                  value={caste}
                  onChange={(e) => setCaste(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                />
              </div>

              {/* Living In */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    Country Living In *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  >
                    <option value="India">India</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="UAE">United Arab Emirates</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    City / State *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Delhi NCR, Patna, Mumbai"
                    value={stateCity}
                    onChange={(e) => setStateCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(2)}
                  className="w-1/3 border border-[#DFCBB5] hover:bg-[#F9F2E8] text-[#2B1B17] font-semibold py-3 rounded-xl text-sm transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="w-2/3 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-3 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-1.5"
                >
                  <span>Continue to Step 4</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =====================================================================
              STEP 4: LIFESTYLE, MARITAL STATUS & HEIGHT (SHAADI.COM STEP 4)
          ====================================================================== */}
          {currentStep === 4 && (
            <div className="space-y-5">
              
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2B1B17]">
                  Lifestyle &amp; Physical Info
                </h2>
                <p className="text-xs text-[#7A5E54] mt-1">
                  Preferences that help match compatible habits
                </p>
              </div>

              {/* Marital Status */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-2">
                  Marital Status *
                </label>
                <div className="flex flex-wrap gap-2">
                  {maritalStatusOptions.map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setMaritalStatus(status)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition border ${
                        maritalStatus === status
                          ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-sm"
                          : "bg-[#F9F2E8] text-[#2B1B17] border-[#E8D7C3] hover:bg-[#F9F2E8]"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Height Selection */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Height *
                </label>
                <select
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                >
                  <option value="4' 10&quot; (147 cm)">4&apos; 10&quot; (147 cm)</option>
                  <option value="5' 0&quot; (152 cm)">5&apos; 0&quot; (152 cm)</option>
                  <option value="5' 2&quot; (157 cm)">5&apos; 2&quot; (157 cm)</option>
                  <option value="5' 4&quot; (162 cm)">5&apos; 4&quot; (162 cm)</option>
                  <option value="5' 5&quot; (165 cm)">5&apos; 5&quot; (165 cm)</option>
                  <option value="5' 7&quot; (170 cm)">5&apos; 7&quot; (170 cm)</option>
                  <option value="5' 8&quot; (172 cm)">5&apos; 8&quot; (172 cm)</option>
                  <option value="5' 10&quot; (177 cm)">5&apos; 10&quot; (177 cm)</option>
                  <option value="6' 0&quot; (182 cm)">6&apos; 0&quot; (182 cm)</option>
                  <option value="6' 2&quot; (187 cm)">6&apos; 2&quot; (187 cm)</option>
                </select>
              </div>

              {/* Diet Pills */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-2">
                  Diet Preference *
                </label>
                <div className="flex flex-wrap gap-2">
                  {dietOptions.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDiet(d)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition border ${
                        diet === d
                          ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-sm"
                          : "bg-[#F9F2E8] text-[#2B1B17] border-[#E8D7C3] hover:bg-[#F9F2E8]"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(3)}
                  className="w-1/3 border border-[#DFCBB5] hover:bg-[#F9F2E8] text-[#2B1B17] font-semibold py-3 rounded-xl text-sm transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(5)}
                  className="w-2/3 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-3 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-1.5"
                >
                  <span>Continue to Step 5</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =====================================================================
              STEP 5: EDUCATION DETAILS (SHAADI.COM STEP 5)
          ====================================================================== */}
          {currentStep === 5 && (
            <div className="space-y-5">
              
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2B1B17]">
                  Education Details
                </h2>
                <p className="text-xs text-[#7A5E54] mt-1">
                  Add highest degree and institution details
                </p>
              </div>

              {/* Highest Qualification */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Highest Qualification *
                </label>
                <select
                  value={highestEducation}
                  onChange={(e) => setHighestEducation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                >
                  <option value="B.Tech / B.E.">B.Tech / B.E. / Engineering</option>
                  <option value="MBA / PGDM">MBA / PGDM / Management</option>
                  <option value="MBBS / MD / Dental">MBBS / MD / Medicine</option>
                  <option value="CA / CS / CFA">CA / CS / CFA / Finance</option>
                  <option value="B.Com / M.Com">B.Com / M.Com</option>
                  <option value="B.Sc / M.Sc">B.Sc / M.Sc</option>
                  <option value="B.A. / M.A.">B.A. / M.A. / Humanities</option>
                  <option value="Doctorate / Ph.D.">Doctorate / Ph.D.</option>
                  <option value="Law / LL.B. / LL.M.">Law / LL.B. / LL.M.</option>
                  <option value="Diploma / Polytechnic">Diploma</option>
                  <option value="Higher Secondary / School">Higher Secondary / School</option>
                </select>
              </div>

              {/* College / University Name */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  College / University Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Delhi University, IIT, NIT, BIT, etc."
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                />
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(4)}
                  className="w-1/3 border border-[#DFCBB5] hover:bg-[#F9F2E8] text-[#2B1B17] font-semibold py-3 rounded-xl text-sm transition"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentStep(6)}
                  className="w-2/3 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-3 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-1.5"
                >
                  <span>Continue to Step 6</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* =====================================================================
              STEP 6: CAREER, INCOME & DIGNITY PLEDGE (OPTIONAL)
          ====================================================================== */}
          {currentStep === 6 && (
            <form onSubmit={handleFinalSubmit} className="space-y-5">
              
              <div className="text-center">
                <h2 className="text-2xl font-bold text-[#2B1B17]">
                  Career &amp; Income
                </h2>
                <p className="text-xs text-[#7A5E54] mt-1">
                  Final step: Share professional background &amp; confirm pledge
                </p>
              </div>

              {/* Working With (Dropdown) */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Working With *
                </label>
                <select
                  value={workWith}
                  onChange={(e) => setWorkWith(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm text-[#2B1B17] bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                >
                  <option value="Private Sector">Private Company / Corporate</option>
                  <option value="Government / PSU">Government / Public Sector (PSU)</option>
                  <option value="Civil Services / Defense">Civil Services / Defense Forces</option>
                  <option value="Business / Entrepreneur">Business Owner / Self-Employed</option>
                  <option value="Healthcare / Medical">Healthcare / Hospital / Clinic</option>
                  <option value="Education / Academia">School / College / University</option>
                  <option value="Banking & Finance">Banking / Financial Services</option>
                  <option value="NGO / Social Sector">NGO / Non-Profit</option>
                  <option value="Not Working">Not Working / Homemaker / Preparing for Exams</option>
                </select>
              </div>

              {/* Working As / Profession (Dropdown) */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Working As *
                </label>
                <select
                  value={workAs}
                  onChange={(e) => setWorkAs(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm text-[#2B1B17] bg-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                >
                  <option value="Software Professional">Software / IT Professional</option>
                  <option value="Doctor / Medical Professional">Doctor / Medical Professional</option>
                  <option value="Engineer">Engineer (Civil / Mechanical / Electrical)</option>
                  <option value="Chartered Accountant / Finance">CA / CS / Finance &amp; Banking</option>
                  <option value="Manager / Corporate Executive">Manager / Corporate Executive</option>
                  <option value="Business Owner / Entrepreneur">Business Owner / Entrepreneur</option>
                  <option value="Government Officer">Government Officer / IAS / IPS / PCS</option>
                  <option value="Lawyer / Legal">Lawyer / Legal Advisor</option>
                  <option value="Teacher / Professor">Teacher / Professor / Academic</option>
                  <option value="Architect / Designer">Architect / Interior / Creative Designer</option>
                  <option value="Marketing / Media">Marketing / Media / PR Professional</option>
                  <option value="Defence Personnel">Defence / Armed Forces</option>
                  <option value="Homemaker / Student">Homemaker / Pursuing Higher Studies</option>
                  <option value="Other">Other Profession</option>
                </select>
              </div>

              {/* Company Name */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                  Company Name (Kept Confidential)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Infosys, TCS, HDFC, Govt of India, etc."
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#DFCBB5] text-sm focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                />
              </div>

              {/* Annual Income Range (Min & Max Boxes) */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#2B1B17]">
                    Annual Income Range (Min – Max) *
                  </label>
                  <div className="flex items-center text-[11px] bg-[#F9F2E8] p-0.5 rounded-lg border border-[#E8D7C3]">
                    <button
                      type="button"
                      onClick={() => setIncomeType("Yearly")}
                      className={`px-2 py-0.5 rounded-md font-semibold transition ${
                        incomeType === "Yearly" ? "bg-white text-[#8B1E3F] shadow-xs" : "text-[#7A5E54]"
                      }`}
                    >
                      Yearly
                    </button>
                    <button
                      type="button"
                      onClick={() => setIncomeType("Monthly")}
                      className={`px-2 py-0.5 rounded-md font-semibold transition ${
                        incomeType === "Monthly" ? "bg-white text-[#8B1E3F] shadow-xs" : "text-[#7A5E54]"
                      }`}
                    >
                      Monthly
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#7A5E54] mb-1">
                      Minimum Range
                    </span>
                    <select
                      value={incomeMin}
                      onChange={(e) => setIncomeMin(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                    >
                      {incomeMinOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#7A5E54] mb-1">
                      Maximum Range
                    </span>
                    <select
                      value={incomeMax}
                      onChange={(e) => setIncomeMax(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                    >
                      {incomeMaxOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* What is your Wedding Budget? (Min Lakhs – Max Lakhs) */}
              <div>
                <label className="block text-xs font-bold text-[#2B1B17] mb-1.5">
                  What is your Wedding Budget? (Min – Max Lakhs) *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#7A5E54] mb-1">
                      Minimum Budget
                    </span>
                    <select
                      value={weddingBudgetMin}
                      onChange={(e) => setWeddingBudgetMin(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                    >
                      {weddingBudgetMinOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#7A5E54] mb-1">
                      Maximum Budget
                    </span>
                    <select
                      value={weddingBudgetMax}
                      onChange={(e) => setWeddingBudgetMax(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#DFCBB5] text-sm bg-white text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                    >
                      {weddingBudgetMaxOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Family Background, Partner Preferences & About Me */}
              <div className="space-y-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    Family Background (Parents, Siblings &amp; Values)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Father (Govt Officer), Mother (Homemaker), 1 Younger Sister"
                    value={familyBackground}
                    onChange={(e) => setFamilyBackground(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F2E8] border border-[#DFCBB5] text-sm text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    Partner Preferences (Age, Education, Profession, City)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Well-educated, family-oriented professional in Delhi NCR"
                    value={partnerPreferences}
                    onChange={(e) => setPartnerPreferences(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F9F2E8] border border-[#DFCBB5] text-sm text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#2B1B17] mb-1">
                    About Me (Short Personal Introduction)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Share a brief introduction about personality, interests, and marriage outlook..."
                    value={aboutMe}
                    onChange={(e) => setAboutMe(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F9F2E8] border border-[#DFCBB5] text-sm text-white focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                  />
                </div>
              </div>

              {/* UPLOAD PHOTOS + TEAM-RESERVED CROSSED SQUARE */}
              <div className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 space-y-3">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8B1E3F]">
                    Upload Candidate &amp; Family Photos
                  </h3>
                  <p className="text-[11px] text-[#5C433B] mt-0.5">
                    Upload up to 3 photos. The crossed square on the right is reserved for <strong>1 photo uploaded by our Aashirwaad Screening Team</strong>.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[0, 1, 2].map((slot) => (
                    <div
                      key={slot}
                      className="aspect-square rounded-xl border-2 border-dashed border-[#DFCBB5] bg-[#F9F2E8] flex items-center justify-center overflow-hidden relative"
                    >
                      {uploadedPhotos[slot] ? (
                        <img
                          src={uploadedPhotos[slot]}
                          alt={`Uploaded photo ${slot + 1}`}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <label className="w-full h-full flex flex-col items-center justify-center text-center p-2 cursor-pointer hover:bg-[#F3E6D6] transition">
                          <span className="text-lg font-bold text-[#8B1E3F]">+</span>
                          <span className="text-[10px] font-semibold text-[#5C433B]">
                            Photo {slot + 1}
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  ))}

                  {/* BLANK SQUARE WITH DIAGONAL CROSS — RESERVED FOR AASHIRWAAD TEAM */}
                  <div
                    title="Reserved for photo uploaded by Aashirwaad Screening Team"
                    className="aspect-square rounded-xl border-2 border-[#8B1E3F]/50 bg-white relative flex flex-col items-center justify-center p-2 text-center overflow-hidden"
                  >
                    <svg
                      viewBox="0 0 100 100"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full text-[#8B1E3F]/25 pointer-events-none"
                    >
                      <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="2.5" />
                      <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="2.5" />
                    </svg>
                    <span className="relative z-10 bg-white/90 px-1.5 py-0.5 rounded text-[9px] font-extrabold text-[#8B1E3F] leading-tight">
                      Team Photo Slot
                    </span>
                    <span className="relative z-10 bg-white/85 px-1 rounded text-[8px] text-[#5C433B] mt-0.5 leading-tight">
                      Uploaded by our team
                    </span>
                  </div>
                </div>
              </div>

              {/* IDENTITY PROOF (AADHAAR / GOVERNMENT ID) */}
              <div className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 space-y-3">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#8B1E3F]">
                    Identity Proof (Aadhaar / Government ID) *
                  </h3>
                  <p className="text-[11px] text-[#5C433B] mt-0.5">
                    Required to keep Aashirwaad Matrimony genuine &amp; safe. Kept strictly confidential — never shown publicly.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#2B1B17] mb-1">ID Document Type *</label>
                    <select
                      value={idProofType}
                      onChange={(e) => setIdProofType(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#DFCBB5] bg-white text-xs font-semibold text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                    >
                      <option value="Aadhaar Card">Aadhaar Card</option>
                      <option value="PAN Card">PAN Card</option>
                      <option value="Passport">Passport</option>
                      <option value="Driving Licence">Driving Licence</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-[#2B1B17] mb-1">
                      {idProofType} Number (or Last 4 Digits) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. XXXX-XXXX-4821"
                      value={idProofNumber}
                      onChange={(e) => setIdProofNumber(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-[#DFCBB5] bg-white text-xs font-semibold text-[#2B1B17] focus:ring-2 focus:ring-[#8B1E3F] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#2B1B17] mb-1">
                    Upload {idProofType} Copy (Image / PDF)
                  </label>
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => setIdProofFileName(e.target.files?.[0]?.name || "")}
                    className="w-full text-xs text-[#5C433B] file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-[#8B1E3F] file:text-white file:font-bold file:cursor-pointer bg-white border border-[#DFCBB5] rounded-xl p-1.5"
                  />
                  {idProofFileName && (
                    <p className="text-[10px] text-emerald-700 font-semibold mt-1">
                      ✓ Attached: {idProofFileName}
                    </p>
                  )}
                </div>
              </div>

              {/* OPTIONAL Dignity & Equality Pledge Checkbox */}
              <div className="bg-[#F9F2E8] border border-[#E2CEB8] rounded-xl p-3.5 space-y-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dignityConsent}
                    onChange={(e) => setDignityConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#8B1E3F] rounded border-[#E2CEB8] focus:ring-[#8B1E3F]"
                  />
                  <span className="text-xs text-[#2B1B17] leading-relaxed">
                    <strong>Dignity &amp; Equality Pledge (Optional):</strong> I commit to honoring mutual dignity, equality, and transparent family values.
                  </span>
                </label>
                <p className="text-[11px] text-[#8B1E3F] pl-6 leading-snug">
                  ✨ Spotlight Benefit: Profiles opting for the Dignity Pledge are featured at the top of our platform every week!
                </p>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(5)}
                  className="w-1/3 border border-[#DFCBB5] hover:bg-[#F9F2E8] text-[#2B1B17] font-semibold py-3 rounded-xl text-sm transition cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Complete Registration</span>
                </button>
              </div>

            </form>
          )}

          {/* =====================================================================
              STEP 7: SCREENING / CONFIRMATION PAGE (MATCHES USER'S SCREENSHOT)
          ====================================================================== */}
          {currentStep === 7 && (
            <div className="space-y-6 text-center">
              
              <div className="w-16 h-16 bg-amber-50 text-amber-600 border border-amber-300 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <Clock className="w-8 h-8 animate-pulse" />
              </div>

              <div>
                <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full mb-2">
                  Profile Under Screening
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#2B1B17]">
                  Thank you for registering with us!
                </h2>
                <p className="text-xs sm:text-sm text-[#5C433B] mt-2 max-w-md mx-auto leading-relaxed">
                  Your profile has been created successfully. Our verification desk is screening the credentials to ensure community safety. You will receive an SMS confirmation once approved.
                </p>
              </div>

              {/* Summary Card */}
              <div className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-xl p-4 text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Profile ID</span>
                  <span className="font-bold text-white">AW-{Math.floor(100000 + Math.random() * 900000)}</span>
                </div>
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Candidate Name</span>
                  <span className="font-bold text-white">{firstName || "Aman"} {lastName || "Kumar"} ({gender})</span>
                </div>
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Profile Created For</span>
                  <span className="font-semibold text-[#2B1B17]">{profileFor}</span>
                </div>
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Religion &amp; Community</span>
                  <span className="font-semibold text-[#2B1B17]">{religion} ({motherTongue})</span>
                </div>
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Location</span>
                  <span className="font-semibold text-[#2B1B17]">{stateCity}, {country}</span>
                </div>
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Education &amp; Profession</span>
                  <span className="font-semibold text-[#2B1B17]">{highestEducation} • {workAs}</span>
                </div>
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Annual Income Range</span>
                  <span className="font-semibold text-[#2B1B17]">{incomeMin} – {incomeMax}</span>
                </div>
                <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                  <span className="text-[#7A5E54] font-medium">Wedding Budget</span>
                  <span className="font-semibold text-[#2B1B17]">{weddingBudgetMin} – {weddingBudgetMax}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A5E54] font-medium">Dignity Pledge Status</span>
                  {dignityConsent ? (
                    <span className="font-bold text-[#8B1E3F] flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Active (Weekly Featured Eligible)
                    </span>
                  ) : (
                    <span className="text-[#7A5E54]">—</span>
                  )}
                </div>
              </div>

              {/* Next Steps CTA */}
              <div className="space-y-3 pt-2">
                <Link
                  href="/account"
                  className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-3.5 rounded-xl text-sm transition shadow-md flex items-center justify-center gap-2"
                >
                  <span>Go to My Account Dashboard (Upload Family Photo &amp; Matches)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/plans"
                  className="w-full bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold py-3 rounded-xl text-sm transition shadow-sm flex items-center justify-center gap-2"
                >
                  <span>Choose Membership Plan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/"
                  className="w-full block border border-[#8B1E3F]/35 hover:bg-[#F9F2E8] text-[#2B1B17] font-semibold py-3 rounded-xl text-sm transition"
                >
                  Return to Home Page
                </Link>
              </div>

            </div>
          )}

        </div>
      </main>

      {/* =========================================================================
          FOOTER TRUST BADGES (MATCHES SHAADI.COM FOOTER IN SCREENSHOT)
      ========================================================================== */}
      <footer className="py-6 border-t border-[#E8D7C3] bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-xs font-bold text-[#2B1B17] mb-3 uppercase tracking-wider">
            Why register on Aashirwaad Matrimony?
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-[#F9F2E8] text-[#8B1E3F] flex items-center justify-center mb-1">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-[#2B1B17]">Screened Profiles</span>
              <span className="text-[10px] text-[#7A5E54]">Multi-step trust checks</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center mb-1">
                <Heart className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-[#2B1B17]">Mutual Dignity</span>
              <span className="text-[10px] text-[#7A5E54]">Mutual equality pledge</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mb-1">
                <Lock className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-[#2B1B17]">100% Privacy</span>
              <span className="text-[10px] text-[#7A5E54]">Full control over details</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center mb-1">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-[#2B1B17]">Screened Profiles</span>
              <span className="text-[10px] text-[#7A5E54]">No marriage brokers</span>
            </div>

          </div>
        </div>
      </footer>

    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#FFFDF9] flex items-center justify-center text-[#5C433B] text-sm">
        Loading Registration Desk...
      </div>
    }>
      <RegisterContent />
    </Suspense>
  );
}
