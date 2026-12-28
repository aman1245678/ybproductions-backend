import Link from "next/link";
import { ShieldCheck, ArrowLeft } from "lucide-react";

const CLAUSES = [
  {
    title: "1. LEGAL IDENTITY & OWNERSHIP",
    body: [
      "Aashirwaad Matrimony is an initiative of YB Productions, a sole proprietorship, engaged in providing matrimonial matchmaking facilities and associated wedding-related services through its online platform.",
      "References to \"Aashirwaad Matrimony\", \"we\", \"our\" or \"us\" in these terms shall mean the Aashirwaad Matrimony platform operated by YB Productions.",
    ],
  },
  {
    title: "2. REGISTRATION & ELIGIBILITY",
    body: [
      "Registration is open to individuals legally eligible to marry under applicable Indian laws.",
      "Candidates may register personally or through authorised family members, subject to the candidate's knowledge and consent.",
      "All information submitted must be genuine, accurate and complete. The platform reserves the right to reject applications containing misleading, incomplete or fraudulent information.",
    ],
  },
  {
    title: "3. MULTI-LEVEL PROFILE VERIFICATION",
    body: [
      "Aashirwaad Matrimony follows a multi-stage verification mechanism comprising:",
    ],
    bullets: [
      "OTP-based verification of registered mobile numbers and email addresses.",
      "Submission of prescribed identity and supporting documents, including Aadhaar, wherever applicable.",
      "Video conferencing with an authorised representative.",
      "Capture of a live photograph for internal identity verification.",
      "Examination of submitted documents and profile information.",
      "Final scrutiny and approval by our verification team.",
    ],
    footer:
      "Verified Stamp: A profile will be eligible to receive the VERIFIED STAMP only after successfully completing the prescribed verification process and obtaining approval from our team. The VERIFIED STAMP indicates completion of our prescribed verification checks. It must not be interpreted as a guarantee of the candidate's character, background, financial position, marital intentions or future conduct.",
  },
  {
    title: "4. DOCUMENT SECURITY & LIVE PHOTOGRAPH PRIVACY",
    body: [
      "Documents submitted by candidates, including Aadhaar scans, are intended for internal verification by authorised personnel. Aashirwaad Matrimony undertakes that:",
    ],
    bullets: [
      "Full Aadhaar scans submitted for verification will not be displayed publicly.",
      "Access to submitted identity documents will be restricted to authorised personnel and permitted verification purposes.",
      "Where Aadhaar-related information is required to be displayed as part of a profile, only appropriately masked information may be considered, without exposing the full Aadhaar number.",
      "Live photographs captured during video conferencing are exclusively intended for internal dual verification and profile authentication.",
      "Such live verification photographs will not be displayed publicly as profile photographs.",
    ],
    footer:
      "All personal information and verification documents shall be handled in accordance with our Privacy Policy and applicable laws.",
  },
  {
    title: "5. ₹100 VERIFICATION PAYMENT",
    body: [
      "A nominal payment of ₹100 (Rupees One Hundred Only) is required as part of the registration and financial authentication process. This amount is intended to facilitate verification of the candidate's UPI or bank-account linkage.",
      "Importantly, the entire ₹100 amount paid towards this verification process will be adjusted against the candidate's first subscription payment. It is therefore an advance adjustment towards the first paid membership subscription and not an additional charge over and above that subscription.",
      "The payment and adjustment shall be reflected through the prescribed payment mechanism.",
    ],
  },
  {
    title: "6. MEMBERSHIP & TIME-BOUND SUBSCRIPTIONS",
    body: [
      "Aashirwaad Matrimony offers different membership and subscription plans to suit the requirements of candidates. The applicable subscription plans, duration, charges, features and facilities are explained on the website.",
    ],
    bullets: [
      "Every subscription is time-bound.",
      "Access to paid facilities will remain available for the applicable subscription period.",
      "Membership benefits will depend upon the selected subscription category.",
      "Members are responsible for reviewing the subscription duration and benefits before making payment.",
      "Renewal, cancellation and refund conditions shall be governed by the separately published Membership and Refund Policy.",
    ],
    footer:
      "Completion of profile verification alone does not automatically confer access to all paid facilities.",
  },
  {
    title: "7. CONSENT-BASED CHAT & WITHDRAWAL OF CONSENT",
    body: [
      "Aashirwaad Matrimony follows a mutual-consent-based communication system.",
    ],
    bullets: [
      "Direct chat facilities are enabled only when both prospective candidates independently click the prescribed CONSENT button.",
      "Neither party is obligated to provide consent.",
      "Either party may withdraw their consent at any time through the prescribed facility.",
      "Upon withdrawal of consent, further chat communication between the concerned parties will be disabled in accordance with the platform's functionality.",
      "Withdrawal of consent does not automatically erase previously exchanged communications or information that must be retained for legitimate security, dispute-resolution or legal purposes.",
    ],
    footer:
      "Members are expected to respect the privacy and decisions of other candidates.",
  },
  {
    title: "8. REPORT A PROFILE / REPORT AN INCIDENT",
    body: [
      "To promote responsible and safe matrimonial interactions, Aashirwaad Matrimony provides members with a facility to report suspicious profiles, inappropriate behaviour or any incident involving a violation of platform rules. Members may use this facility to report matters including:",
    ],
    bullets: [
      "Fake or misleading profiles.",
      "Identity misrepresentation.",
      "Harassment or inappropriate communication.",
      "Unauthorised use of photographs or personal information.",
      "Fraudulent requests or suspicious financial demands.",
      "Misuse of chat or other platform facilities.",
      "Any other conduct that violates our Terms of Service.",
    ],
    footer:
      "All reports will be subject to review by our team. Depending upon the nature and seriousness of the complaint, appropriate action may include seeking clarification, restricting communication, suspending the profile or permanently terminating the account. Where warranted, matters may also be referred to the appropriate authorities.",
  },
  {
    title: "9. PROFILE ACCURACY & MEMBER RESPONSIBILITY",
    body: [
      "Members are responsible for ensuring that their profiles contain truthful and updated information. Misrepresentation relating to age, education, profession, income, marital status, family background or other material particulars is prohibited.",
      "Members must not upload fake photographs, impersonate another individual or use documents without proper authority and consent.",
    ],
  },
  {
    title: "10. SHORTLISTING, INTEREST NOTIFICATIONS & REMINDERS",
    body: ["Our platform may provide notifications relating to:"],
    bullets: [
      "The number of members who have shortlisted a candidate's profile.",
      "Pending shortlisted matches.",
      "Potential matrimonial interests.",
      "Reminders to review profiles and take further action.",
    ],
    footer:
      "These facilities are intended to encourage active participation and help members avoid overlooking potential matrimonial opportunities. Shortlisting notifications are indicative of platform activity and do not constitute a confirmed matrimonial commitment or acceptance.",
  },
  {
    title: "11. INSTANT COMPATIBILITY METER",
    body: [
      "The Instant Compatibility Meter provides an indicative compatibility assessment based on the questionnaire responses submitted by candidates.",
      "The assessment is intended as an additional reference point and does not guarantee the success of a matrimonial alliance or marriage. Members are advised to exercise independent judgement and consider personal interaction, mutual understanding and family expectations before making decisions.",
    ],
  },
  {
    title: "12. WEDDING CATEGORIES & BUDGET FILTERS",
    body: ["The platform provides four wedding preference categories:"],
    bullets: [
      "REGULAR WEDDING.",
      "PREMIUM WEDDING.",
      "SIMPLE WEDDING.",
      "COMMUNITY/GROUP WEDDING.",
    ],
    footer:
      "Estimated wedding-budget filters are provided to facilitate the discovery of families with broadly similar expectations. Aashirwaad Matrimony does not promote or encourage dowry in any form.",
  },
  {
    title: "13. ASTROLOGY & MARRIAGE COUNSELLING",
    body: [
      "The platform may facilitate pre-scheduled astrology consultations and marriage counselling through associated professionals. These services are intended for guidance and support. No particular result or outcome is guaranteed.",
    ],
  },
  {
    title: "14. WEDDING MANAGEMENT & VENDOR SERVICES",
    body: [
      "Aashirwaad Matrimony provides a platform for discovering wedding-related service providers, including event planners, makeup artists, decorators, photographers, music bands, caterers and other professionals.",
      "Vendor information and estimated prices are provided to assist members in exploring available services. Unless specifically agreed otherwise, Aashirwaad Matrimony acts as a facilitator and is not directly responsible for the independent services delivered by third-party vendors. Members are advised to verify credentials, quotations, service commitments and contractual arrangements before engaging any vendor.",
    ],
  },
  {
    title: "15. VENDOR REGISTRATION & APPROVAL",
    body: [
      "Individuals, professionals and businesses may apply for registration as wedding service providers. All applications are subject to scrutiny and approval by our team.",
      "Approved vendors may be showcased on the platform. Such approval does not constitute an unconditional guarantee of their service quality, performance or reliability. Vendors must ensure that their business information, credentials, service descriptions and pricing are genuine and updated.",
    ],
  },
  {
    title: "16. EDUCATIONAL INSTITUTIONS & OLD ASSOCIATIONS",
    body: [
      "Candidates are encouraged to mention the names of their schools, colleges, universities and professional institutions. This may facilitate the discovery of common educational backgrounds, alumni associations and old acquaintances, potentially enabling candidates to reconnect with individuals from their earlier social or academic circles. No guarantee is made that any particular acquaintance will be registered or available on the platform.",
    ],
  },
  {
    title: "17. PRIVACY & PERSONAL INFORMATION",
    body: [
      "Personal information, photographs, identity documents and other submitted information will be handled in accordance with our Privacy Policy and applicable Indian laws. Members agree to provide information only for legitimate registration and matrimonial purposes and must not misuse the personal information of other members.",
    ],
  },
  {
    title: "18. PROHIBITED ACTIVITIES",
    body: [
      "Members shall not use the platform for fraudulent registrations, impersonation, harassment, financial scams, unauthorised commercial solicitation, distribution of unlawful content or misuse of another member's personal information. Violation of these conditions may result in restriction, suspension or termination of membership.",
    ],
  },
  {
    title: "19. SUSPENSION & TERMINATION",
    body: [
      "Aashirwaad Matrimony reserves the right to suspend, restrict or deactivate profiles in cases of suspected fraud, misrepresentation, violation of platform policies or other activities prejudicial to the safety and interests of members. Where appropriate, members may be asked to provide clarification or additional documents.",
    ],
  },
  {
    title: "20. PAYMENTS, CANCELLATION & REFUNDS",
    body: [
      "Subscription payments, verification payments and other applicable charges shall be disclosed before payment. The ₹100 verification payment shall be adjusted against the first subscription as described in Clause 5. All other cancellation and refund matters shall be governed by the separately published Refund and Cancellation Policy and applicable consumer protection laws.",
    ],
  },
  {
    title: "21. LIMITATION OF RESPONSIBILITY",
    body: [
      "Aashirwaad Matrimony makes reasonable efforts to promote genuine registrations and responsible matrimonial interactions. However, verification is not an absolute guarantee of the identity, character, background, financial circumstances or intentions of any individual. The platform does not guarantee:",
    ],
    bullets: [
      "Availability of a suitable matrimonial match.",
      "Compatibility or success of a prospective alliance.",
      "Accuracy of information beyond the verification checks performed.",
      "Quality or performance of independently engaged vendors.",
      "Any particular outcome from astrology or counselling services.",
    ],
    footer:
      "Members are advised to conduct appropriate independent checks and exercise due diligence before making matrimonial commitments. Nothing in these terms shall exclude liability that cannot lawfully be excluded under applicable law.",
  },
  {
    title: "22. INTELLECTUAL PROPERTY",
    body: [
      "All logos, trademarks, designs, graphics, website content and proprietary material belonging to Aashirwaad Matrimony or its licensors shall remain their intellectual property. Unauthorised reproduction, distribution or commercial exploitation is prohibited.",
    ],
  },
  {
    title: "23. MODIFICATION OF SERVICES & TERMS",
    body: [
      "Aashirwaad Matrimony reserves the right to modify or introduce features, membership plans, services and operational procedures from time to time. Revised terms will be published on the website with the applicable effective date.",
    ],
  },
  {
    title: "24. GRIEVANCE REDRESSAL",
    body: [
      "For complaints, privacy-related requests, verification issues or other service-related grievances, members may contact:",
      "Grievance Officer: Grievance & Compliance Desk, Aashirwaad Matrimony (YB Productions) | Official Email: aashirwadmatrimonial76@gmail.com | Operations Hubs: New Delhi & Patna, India.",
      "Grievances shall be handled in accordance with applicable legal requirements.",
    ],
  },
  {
    title: "25. GOVERNING LAW & JURISDICTION",
    body: [
      "These terms shall be governed by the laws of India. Subject to applicable statutory rights and remedies, disputes shall be subject to the jurisdiction of competent courts at New Delhi, India.",
    ],
  },
  {
    title: "26. ACCEPTANCE OF TERMS",
    body: [
      "By registering on or using Aashirwaad Matrimony, members acknowledge that they have read, understood and agreed to these Terms of Service and the applicable policies of the platform. Where separate consent is required for the processing of personal information or use of particular facilities, such consent shall be obtained through the prescribed mechanism.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B1E3F] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
          <div className="flex items-center gap-2 text-[#8B1E3F] pt-2">
            <ShieldCheck className="w-6 h-6" />
            <span className="text-xs font-extrabold uppercase tracking-widest">
              Official Legal Policy
            </span>
          </div>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#8B1E3F]">
            Aashirwaad Matrimony — Terms of Service &amp; Conditions of Use
          </h1>
          <p className="text-xs sm:text-sm text-[#5C433B] italic">
            Operated by YB Productions (Sole Proprietorship)
          </p>
        </div>

        <div className="space-y-4">
          {CLAUSES.map((clause) => (
            <section
              key={clause.title}
              className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-2.5"
            >
              <h2 className="font-cinzel font-bold text-base sm:text-lg text-[#8B1E3F]">
                {clause.title}
              </h2>
              {clause.body.map((p, idx) => (
                <p key={idx} className="text-xs sm:text-sm text-[#2B1B17] leading-relaxed">
                  {p}
                </p>
              ))}
              {clause.bullets && (
                <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#5C433B]">
                  {clause.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {clause.footer && (
                <p className="text-xs sm:text-sm text-[#5C433B] leading-relaxed pt-1 border-t border-[#F4EAE0]">
                  {clause.footer}
                </p>
              )}
            </section>
          ))}
        </div>

        <div className="bg-[#F9F2E8] border border-[#C59B27]/50 rounded-2xl p-6 text-center space-y-1">
          <p className="font-cinzel font-extrabold text-base text-[#8B1E3F]">
            AASHIRWAAD MATRIMONY
          </p>
          <p className="text-xs italic text-[#5C433B]">An Initiative of YB Productions</p>
          <p className="text-xs sm:text-sm font-bold text-[#2B1B17] pt-1">
            Building Trust. Facilitating Compatibility. Bringing Families Together.
          </p>
        </div>
      </div>
    </div>
  );
}
