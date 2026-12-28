import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Video,
  CheckCircle2,
  Gauge,
  HeartHandshake,
  Lock,
  Building2,
} from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Top Hero Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-1.5 bg-[#F9F2E8] border border-[#C59B27]/45 text-[#8B1E3F] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            How It Works
          </span>
          <h1 className="font-cinzel text-3xl sm:text-5xl font-extrabold text-[#8B1E3F] leading-tight">
            A Trusted Journey Towards Finding Your Perfect Life Partner
          </h1>
          <p className="text-sm sm:text-base text-[#5C433B] leading-relaxed">
            At <strong>Aashirwaad Matrimony</strong>, we believe that finding a life partner is one of the most important decisions of one&apos;s life. Our endeavour is to make this journey more secure, transparent, meaningful and convenient through a carefully designed matrimonial platform that goes beyond conventional matchmaking.
          </p>
          <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
            Our registration and verification process has been designed to ensure authenticity, safeguard the privacy of our members and facilitate meaningful matrimonial connections.
          </p>
        </div>

        {/* PART A – REGISTRATION & PROFILE APPROVAL */}
        <section className="space-y-5">
          <div className="border-b border-[#E8D7C3] pb-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C59B27]">
              Part A
            </span>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#8B1E3F]">
              Registration &amp; Profile Approval for Matrimonial Seekers
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#8B1E3F] text-[#F5D68E] font-cinzel font-black text-sm flex items-center justify-center shrink-0">
                  01
                </span>
                <h3 className="font-bold text-base text-[#2B1B17]">
                  Step 1: Basic Registration &amp; Document Submission
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                The candidate begins by registering on the Aashirwaad Matrimony platform through a simple Basic Enquiry Form. At this stage, the applicant is required to provide essential personal, family, educational and professional information, along with uploading the prescribed mandatory documents for verification.
              </p>
            </div>

            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#8B1E3F] text-[#F5D68E] font-cinzel font-black text-sm flex items-center justify-center shrink-0">
                  02
                </span>
                <h3 className="font-bold text-base text-[#2B1B17]">
                  Step 2: Submission of Profile for Verification
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                Once the registration details and supporting documents have been submitted, the candidate&apos;s profile is forwarded to our verification team for scrutiny and approval. Our team examines the information provided to establish the authenticity and completeness of the application.
              </p>
            </div>

            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#8B1E3F] text-[#F5D68E] font-cinzel font-black text-sm flex items-center justify-center shrink-0">
                  03
                </span>
                <h3 className="font-bold text-base text-[#2B1B17] flex items-center gap-1.5">
                  <span>Step 3: Personal Verification Through Video Conference</span>
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                As an additional safeguard against identity misrepresentation and the use of misleading or fake photographs, one of our authorised representatives will connect with the applicant through a scheduled video conference. During this interaction, a live photograph of the candidate will be captured for profile authentication. This additional layer of verification helps us promote greater confidence and transparency among our registered members.
              </p>
            </div>

            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 shadow-2xs space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#8B1E3F] text-[#F5D68E] font-cinzel font-black text-sm flex items-center justify-center shrink-0">
                  04
                </span>
                <h3 className="font-bold text-base text-[#2B1B17]">
                  Step 4: Profile Approval &amp; Activation of Membership
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                Upon successful completion of the verification process and approval by our team, the candidate&apos;s profile becomes eligible for activation. The candidate can then access and utilise the matchmaking facilities and other services available under the selected membership plan or subscription package.
              </p>
            </div>
          </div>
        </section>

        {/* PART B – INTELLIGENT MATCHMAKING & UNIQUE PLATFORM FEATURES */}
        <section className="space-y-5">
          <div className="border-b border-[#E8D7C3] pb-3">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C59B27]">
              Part B
            </span>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#8B1E3F]">
              Intelligent Matchmaking &amp; Unique Platform Features
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] mt-1">
              At Aashirwaad Matrimony, we understand that compatibility extends beyond personal preferences. Social background, family expectations, lifestyle and financial considerations can also play an important role in matrimonial decisions.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-2">
              <h3 className="font-bold text-base text-[#8B1E3F]">
                1. Wedding Categories &amp; Budget-Based Match Filters
              </h3>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                We have classified weddings into four distinct categories, along with an estimated wedding-budget filter. This enables candidates and their families to explore matrimonial profiles that are more aligned with their social preferences, lifestyle expectations and anticipated wedding expenditure. Our objective is to make the search process more relevant, practical and comfortable for both families.
              </p>
            </div>

            <div className="bg-[#F9F2E8] border border-[#C59B27]/50 rounded-2xl p-6 space-y-2">
              <h3 className="font-bold text-base text-[#8B1E3F] flex items-center gap-2">
                <Gauge className="w-5 h-5 text-[#C59B27]" />
                <span>2. INSTANT COMPATIBILITY METER – A Distinctive Feature</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#2B1B17] leading-relaxed">
                One of the most distinctive features of Aashirwaad Matrimony is our <strong>INSTANT COMPATIBILITY METER</strong>. Based on the responses submitted by candidates in a structured questionnaire, the platform generates an indicative compatibility assessment to help individuals understand their probable areas of compatibility. This feature serves as an additional reference point while evaluating prospective matches and encourages more informed matrimonial decisions. It is intended as a guidance tool and not as a guarantee of marital compatibility.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-2">
                <h3 className="font-bold text-base text-[#8B1E3F]">
                  3. Pre-Scheduled Astrology Consultation
                </h3>
                <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                  For individuals and families who value astrological guidance while making matrimonial decisions, we provide the facility of pre-scheduled astrology consultations.
                </p>
              </div>

              <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-2">
                <h3 className="font-bold text-base text-[#8B1E3F]">
                  4. Professional Marriage Counselling
                </h3>
                <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                  Recognising that a successful marriage requires understanding, communication and mutual adjustment, Aashirwaad Matrimony also offers access to marriage counselling services to help prospective couples and families navigate important aspects of married life.
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-3">
              <h3 className="font-bold text-base text-[#8B1E3F]">
                5. End-to-End Wedding Management Services
              </h3>
              <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed">
                Our vision extends beyond matchmaking. Aashirwaad Matrimony also aims to simplify the wedding planning journey by providing access to an integrated wedding services platform. Members can explore and connect with wedding-related service providers through convenient filters based on estimated pricing and service requirements, including:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#2B1B17]">
                {[
                  "Wedding and event planners.",
                  "Bridal and groom makeup artists.",
                  "Music bands, DJs and entertainment providers.",
                  "Wedding decorators and designers.",
                  "Photography and videography professionals.",
                  "Caterers and other wedding-related service providers.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#8B1E3F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#5C433B]">
                This integrated approach enables families to explore suitable service providers and plan their celebrations under one platform.
              </p>
            </div>
          </div>
        </section>

        {/* PART C – SECURITY, PRIVACY & FINANCIAL AUTHENTICATION */}
        <section className="bg-gradient-to-br from-[#8B1E3F] to-[#65132C] text-white rounded-3xl p-6 sm:p-8 space-y-4 shadow-md">
          <div className="flex items-center gap-2 text-[#F5D68E]">
            <Lock className="w-5 h-5" />
            <span className="text-xs font-extrabold uppercase tracking-widest">
              Part C – Security, Privacy &amp; Financial Authentication
            </span>
          </div>
          <h2 className="font-cinzel text-2xl sm:text-3xl font-bold">
            A Small Verification Payment for an Additional Layer of Trust
          </h2>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            At Aashirwaad Matrimony, the security and authenticity of our members are among our highest priorities. As part of our registration and verification framework, candidates are required to make a nominal online payment of <strong>₹100 (Rupees One Hundred Only)</strong> through the prescribed payment facility.
          </p>
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
            This payment is intended to establish and authenticate the applicant&apos;s UPI or bank-account linkage as part of our verification process. <strong>Importantly, the entire ₹100 amount paid towards this verification process will be adjusted against the candidate&apos;s first subscription payment.</strong>
          </p>
          <p className="text-xs sm:text-sm text-[#F5D68E] font-semibold">
            By introducing this additional verification measure, we aim to discourage fraudulent registrations, improve accountability and create a safer and more trustworthy environment for individuals and families seeking matrimonial alliances.
          </p>
        </section>

        {/* PART D – REGISTRATION FOR WEDDING SERVICE PROVIDERS & VENDORS */}
        <section className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 space-y-5 shadow-2xs">
          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#C59B27]">
              Part D – Registration for Wedding Service Providers &amp; Vendors
            </span>
            <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-[#8B1E3F]">
              An Opportunity for Individuals and Businesses to Become Our Associate Partners
            </h2>
            <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed pt-1">
              Aashirwaad Matrimony is not limited to individuals seeking matrimonial alliances. We also welcome individuals, professionals, businesses and organisations offering wedding-related products and services to register on our platform — including event management companies, wedding planners, makeup artists, decorators, caterers, photographers, videographers, entertainment providers and other wedding professionals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: "1",
                title: "Submit an Application",
                desc: "Complete the vendor registration form and provide the requisite business, professional and contact details.",
              },
              {
                num: "2",
                title: "Submit Supporting Documents",
                desc: "Provide relevant business credentials, service information, portfolio and other documents required for verification.",
              },
              {
                num: "3",
                title: "Verification by Our Team",
                desc: "Our team reviews the submitted information, credentials and supporting documents to assess authenticity and suitability.",
              },
              {
                num: "4",
                title: "Approval & Listing",
                desc: "Upon approval, the vendor's profile is showcased on the Aashirwaad Matrimony platform for prospective clients and families.",
              },
            ].map((step) => (
              <div key={step.num} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 space-y-1.5">
                <span className="w-7 h-7 rounded-lg bg-[#8B1E3F] text-[#F5D68E] text-xs font-black flex items-center justify-center">
                  {step.num}
                </span>
                <h3 className="font-bold text-sm text-[#2B1B17]">{step.title}</h3>
                <p className="text-xs text-[#5C433B] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2">
            <Link
              href="/partner-register"
              className="inline-flex items-center gap-2 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition"
            >
              <Building2 className="w-4 h-4 text-[#F5D68E]" />
              <span>Register as a Wedding Service Provider / Vendor</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* CLOSING PHILOSOPHY BANNER */}
        <section className="bg-[#F9F2E8] border border-[#C59B27]/50 rounded-3xl p-6 sm:p-8 text-center space-y-3">
          <h2 className="font-cinzel text-2xl sm:text-3xl font-extrabold text-[#8B1E3F]">
            Aashirwaad Matrimony – More Than a Matrimonial Platform
          </h2>
          <p className="text-sm text-[#5C433B] max-w-3xl mx-auto leading-relaxed">
            We are building an integrated ecosystem that brings together verified matrimonial profiles, intelligent matchmaking, compatibility assessment, astrology consultation, marriage counselling and comprehensive wedding management services.
          </p>
          <p className="font-cinzel text-sm sm:text-base font-extrabold text-[#2B1B17] pt-1">
            Authenticity in Profiles. Intelligence in Matchmaking. Transparency in Services. Trust in Relationships.
          </p>
          <p className="text-xs sm:text-sm font-bold text-[#8B1E3F]">
            Aashirwaad Matrimony – Where Relationships Begin and Celebrations Come Together.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <Link
              href="/register"
              className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm inline-flex items-center gap-1.5 transition"
            >
              <span>Create Your Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/plans"
              className="bg-white border border-[#8B1E3F]/35 hover:border-[#8B1E3F] text-[#8B1E3F] font-bold px-6 py-3 rounded-xl text-xs sm:text-sm transition"
            >
              View Membership Plans
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
