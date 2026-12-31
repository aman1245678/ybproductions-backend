"use client";

import { useEffect, useState } from "react";
import {
  Shield,
  Users,
  Bookmark,
  MessageSquare,
  HelpCircle,
  CreditCard,
  Flag,
  CheckCircle2,
  XCircle,
  HeartHandshake,
  Store,
  Lock,
  LogOut,
  ExternalLink,
} from "lucide-react";
import { getMatrimonyApi } from "@/lib/api-client";

const ADMIN_EMAILS = [
  "admin@aashirwaadmatrimony.in",
  "aashirwadmatrimonial76@gmail.com",
];
const ADMIN_PASS = "Aashirwaad@2026";
const ADMIN_SESSION_KEY = "aashirwaad_admin_logged_in";

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [tab, setTab] = useState<
    "vendors" | "profiles" | "shortlists" | "messages" | "queries" | "payments" | "reports"
  >("vendors");

  const [profiles, setProfiles] = useState<any[]>([]);
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [bizQueries, setBizQueries] = useState<any[]>([]);
  const [matQueries, setMatQueries] = useState<any[]>([]);
  const [partners, setPartners] = useState<any[]>([]);
  const [payments, setPayments] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [backendSynced, setBackendSynced] = useState(false);

  const loadAll = async () => {
    let localPartners: any[] = [];
    try {
      const allP = JSON.parse(localStorage.getItem("aashirwaad_all_profiles") || "[]");
      const myP = JSON.parse(localStorage.getItem("aashirwaad_my_profile") || "null");
      if (myP && !allP.some((p: any) => p.profileId === myP.profileId)) {
        allP.unshift(myP);
      }
      setProfiles(allP);
      setShortlistedIds(JSON.parse(localStorage.getItem("aashirwaad_shortlisted") || "[]"));
      setRequests(JSON.parse(localStorage.getItem("aashirwaad_connection_requests") || "[]"));
      setMessages(JSON.parse(localStorage.getItem("aashirwaad_admin_messages") || "[]"));
      setBizQueries(JSON.parse(localStorage.getItem("aashirwaad_business_queries") || "[]"));
      setMatQueries(JSON.parse(localStorage.getItem("aashirwaad_matchmaking_queries") || "[]"));
      localPartners = JSON.parse(localStorage.getItem("aashirwaad_partner_registrations") || "[]");
      setPartners(localPartners);
      setPayments(JSON.parse(localStorage.getItem("aashirwaad_plan_payments") || "[]"));
      setDonations(JSON.parse(localStorage.getItem("aashirwaad_donations") || "[]"));
      setReports(JSON.parse(localStorage.getItem("aashirwaad_incident_reports") || "[]"));
    } catch {}

    // Also pull live PostgreSQL profiles & inquiries so both Candidates & Vendors submitted anywhere show up here
    const [remoteInquiries, remoteProfiles] = await Promise.all([
      getMatrimonyApi<{ inquiries?: any[] }>("/inquiries", {
        "x-admin-key": ADMIN_PASS,
      }),
      getMatrimonyApi<{ profiles?: any[] }>("/profiles"),
    ]);

    if (remoteProfiles?.profiles && Array.isArray(remoteProfiles.profiles)) {
      setBackendSynced(true);
      setProfiles((prev) => {
        const mergedP = [...prev];
        for (const rp of remoteProfiles.profiles!) {
          const code = rp.profile_code || rp.profileCode;
          if (!mergedP.some((lp) => lp.profileId === code)) {
            mergedP.push({
              profileId: code,
              firstName: rp.first_name || "",
              lastName: rp.last_name || "",
              gender: rp.gender || "",
              religion: rp.religion || "",
              stateCity: rp.city || "",
              mobileNumber: rp.mobile || "—",
              screeningStatus: rp.verification_status || "Under Screening",
            });
          }
        }
        return mergedP;
      });
    }

    const remote = remoteInquiries;
    if (remote?.inquiries && Array.isArray(remote.inquiries)) {
      setBackendSynced(true);
      const remoteVendors = remote.inquiries
        .filter((inq) => String(inq.inquiry_type || "").toLowerCase().includes("vendor"))
        .map((inq) => {
          let details: any = {};
          try {
            details = typeof inq.details === "string" ? JSON.parse(inq.details) : inq.details || {};
          } catch {}
          return {
            id: details.id || inq.inquiry_code,
            registrationType: details.registrationType || "Business / Company",
            role: details.role || details.categories?.[0] || "Wedding Vendor",
            fullName: inq.full_name,
            orgName: details.orgName || details.brandName || "",
            phone: inq.phone,
            email: inq.email || details.email || "",
            city: inq.city || details.city || "",
            serviceLocations: details.serviceLocations || "",
            travelWillingness: details.travelWillingness || "",
            experience: details.experience || details.yearsInBusiness || "",
            categories: details.categories || [],
            mainServices: details.mainServices || "",
            priceRange: details.priceRange || "",
            discountOffer: details.discountOffer || "",
            interestedIn: details.interestedIn || [],
            leadPreferences: details.leadPreferences || null,
            portfolioLinks: details.portfolioLinks || null,
            sociallyResponsible: Boolean(details.sociallyResponsible),
            socialOfferNote: details.socialOfferNote || "",
            detail: details.detail || details.mainServices || "",
            status: inq.status || details.status || "Pending Review",
            verifiedVendor: details.verifiedVendor || inq.status === "Verified Vendor",
            createdAt: inq.created_at
              ? new Date(inq.created_at).toLocaleString("en-IN")
              : details.createdAt || "",
            source: "Live Database",
          };
        });

      const merged = [...localPartners];
      for (const rv of remoteVendors) {
        if (!merged.some((lp) => lp.id === rv.id || (lp.phone === rv.phone && lp.orgName === rv.orgName))) {
          merged.push(rv);
        }
      }
      setPartners(merged);
    }
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "true") {
        setIsAuthenticated(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      void loadAll();
    }
  }, [isAuthenticated]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedEmail = loginEmail.trim().toLowerCase();
    if (ADMIN_EMAILS.includes(normalizedEmail) && loginPassword === ADMIN_PASS) {
      setIsAuthenticated(true);
      setLoginError("");
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      } catch {}
    } else {
      setLoginError("Invalid Admin ID or Password. Please check your credentials.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {}
  };

  const updatePartnerStatus = (partnerId: string, status: "Verified Vendor" | "Rejected") => {
    const next = partners.map((p) =>
      p.id === partnerId ? { ...p, status, verifiedVendor: status === "Verified Vendor" } : p
    );
    setPartners(next);
    try {
      localStorage.setItem("aashirwaad_partner_registrations", JSON.stringify(next));
    } catch {}
  };

  const updateProfileStatus = (profileId: string, status: string) => {
    const next = profiles.map((p) =>
      p.profileId === profileId ? { ...p, screeningStatus: status } : p
    );
    setProfiles(next);
    try {
      localStorage.setItem("aashirwaad_all_profiles", JSON.stringify(next));
      const myP = JSON.parse(localStorage.getItem("aashirwaad_my_profile") || "null");
      if (myP && myP.profileId === profileId) {
        localStorage.setItem("aashirwaad_my_profile", JSON.stringify({ ...myP, screeningStatus: status }));
      }
    } catch {}
  };

  const updateMessageStatus = (msgId: string, adminStatus: "Approved" | "Blocked") => {
    const next = messages.map((m) => (m.id === msgId ? { ...m, adminStatus } : m));
    setMessages(next);
    try {
      localStorage.setItem("aashirwaad_admin_messages", JSON.stringify(next));
    } catch {}
  };

  const updatePaymentStatus = (paymentId: string, status: string) => {
    const next = payments.map((p) => (p.paymentId === paymentId ? { ...p, status } : p));
    setPayments(next);
    try {
      localStorage.setItem("aashirwaad_plan_payments", JSON.stringify(next));
    } catch {}
  };

  const updateReportStatus = (id: string, status: string) => {
    const next = reports.map((r) => (r.id === id ? { ...r, status } : r));
    setReports(next);
    try {
      localStorage.setItem("aashirwaad_incident_reports", JSON.stringify(next));
    } catch {}
  };

  // ADMIN LOGIN GATE
  if (!isAuthenticated) {
    return (
      <div className="min-h-[82vh] bg-[#FFFDF9] text-[#2B1B17] flex items-center justify-center px-4 py-12 font-sans">
        <div className="w-full max-w-md bg-white border border-[#E8D7C3] rounded-3xl p-7 sm:p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#F9F2E8] border border-[#C59B27]/60 text-[#8B1E3F] flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#C59B27]">
              Reserved — Authorised Administrators Only
            </span>
            <h1 className="font-cinzel text-2xl font-extrabold text-[#8B1E3F]">
              Admin Control Room
            </h1>
            <p className="text-xs text-[#5C433B]">
              This area is reserved exclusively for Aashirwaad Matrimony administrators. General public access is restricted.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#2B1B17] mb-1">Admin ID / Email *</label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@aashirwaadmatrimony.in"
                className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#2B1B17] mb-1">Admin Password *</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
              />
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-800 text-xs font-semibold rounded-xl px-3.5 py-2.5">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3 rounded-xl text-sm shadow-md cursor-pointer transition"
            >
              Sign In to Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#8B1E3F] to-[#5E142B] text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider bg-white/15 text-[#F5D68E] px-3 py-0.5 rounded-full">
              <Shield className="w-3.5 h-3.5" />
              Admin Control Room {backendSynced ? "• Live DB Synced" : ""}
            </span>
            <h1 className="font-cinzel text-2xl sm:text-3xl font-extrabold mt-1">
              Operations, Vendors &amp; Screening Dashboard
            </h1>
            <p className="text-xs text-white/80 mt-0.5">
              Review vendor registrations, verify profiles, moderate messages, and track queries, payments &amp; safety reports.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void loadAll()}
              className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold px-4 py-2.5 rounded-xl text-xs cursor-pointer"
            >
              Refresh Live Data
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white font-bold px-3.5 py-2.5 rounded-xl text-xs cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {[
            { label: "Vendors & Partners", val: partners.length, icon: Store },
            { label: "Registered Profiles", val: profiles.length, icon: Users },
            { label: "Shortlists Saved", val: shortlistedIds.length, icon: Bookmark },
            { label: "Messages Queue", val: messages.length, icon: MessageSquare },
            { label: "Total Queries", val: bizQueries.length + matQueries.length, icon: HelpCircle },
            { label: "Payments + Donations", val: payments.length + donations.length, icon: CreditCard },
            { label: "Safety Reports", val: reports.length, icon: Flag },
          ].map((k) => (
            <div key={k.label} className="bg-white border border-[#E8D7C3] rounded-2xl p-4 shadow-2xs">
              <k.icon className="w-4 h-4 text-[#8B1E3F] mb-1.5" />
              <div className="text-2xl font-black text-[#8B1E3F]">{k.val}</div>
              <div className="text-[11px] font-semibold text-[#5C433B]">{k.label}</div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-[#E8D7C3] pb-3">
          {[
            { id: "vendors", label: `Vendors & Partners (${partners.length})` },
            { id: "profiles", label: `Profiles (${profiles.length})` },
            { id: "shortlists", label: `Shortlists & Requests (${shortlistedIds.length + requests.length})` },
            { id: "messages", label: `Message Moderation (${messages.length})` },
            { id: "queries", label: `Queries (${bizQueries.length + matQueries.length})` },
            { id: "payments", label: `Payments & Donations (${payments.length + donations.length})` },
            { id: "reports", label: `Incident Reports (${reports.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                tab === t.id
                  ? "bg-[#8B1E3F] text-white"
                  : "bg-white border border-[#E8D7C3] text-[#5C433B] hover:border-[#8B1E3F]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 0: VENDORS & BUSINESS PARTNERS */}
        {tab === "vendors" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">
                Vendor &amp; Artist Registrations ({partners.length})
              </h2>
              <span className="text-[11px] text-[#5C433B]">
                Submit a test form at <strong>/partner-register</strong> to see it appear immediately
              </span>
            </div>

            {partners.length === 0 ? (
              <p className="text-xs text-[#7A5E54]">
                No vendor registrations submitted yet. Fill out the Vendor Registration Form and click Refresh Live Data.
              </p>
            ) : (
              <div className="space-y-4">
                {partners.map((p) => (
                  <div
                    key={p.id}
                    className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-5 space-y-3 text-xs"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono font-extrabold text-[#8B1E3F]">{p.id}</span>
                          <span className="bg-[#F9F2E8] border border-[#E2CEB8] text-[#2B1B17] font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                            {p.registrationType || "Business / Company"}
                          </span>
                          <span
                            className={`font-extrabold px-2.5 py-0.5 rounded-full text-[10px] ${
                              p.status === "Verified Vendor"
                                ? "bg-emerald-100 text-emerald-900"
                                : p.status === "Rejected"
                                ? "bg-red-100 text-red-900"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            {p.status || "Pending Review"}
                          </span>
                          {p.sociallyResponsible && (
                            <span className="inline-flex items-center gap-1 bg-[#8B1E3F] text-[#F5D68E] font-bold px-2.5 py-0.5 rounded-full text-[10px]">
                              <HeartHandshake className="w-3 h-3" /> Socially Responsible Partner
                            </span>
                          )}
                        </div>
                        <div className="text-base font-bold text-[#2B1B17]">
                          {p.orgName || p.fullName}{" "}
                          <span className="text-xs font-medium text-[#5C433B]">
                            — Contact: {p.fullName}
                          </span>
                        </div>
                        <div className="text-[#5C433B]">
                          Phone: <strong>{p.phone}</strong> • Email: <strong>{p.email || "—"}</strong> • Base: <strong>{p.city || "—"}</strong>
                        </div>
                        {p.serviceLocations && (
                          <div className="text-[#5C433B]">
                            Service Areas: <strong>{p.serviceLocations}</strong> • Travel: <strong>{p.travelWillingness || "—"}</strong> • Exp: <strong>{p.experience || "—"}</strong>
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updatePartnerStatus(p.id, "Verified Vendor")}
                          className="inline-flex items-center gap-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verify Vendor
                        </button>
                        <button
                          type="button"
                          onClick={() => updatePartnerStatus(p.id, "Rejected")}
                          className="inline-flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" /> Reject
                        </button>
                      </div>
                    </div>

                    {p.categories?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {p.categories.map((cat: string) => (
                          <span key={cat} className="bg-white border border-[#E8D7C3] text-[#8B1E3F] font-semibold px-2.5 py-0.5 rounded-full text-[11px]">
                            {cat}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white border border-[#E8D7C3] rounded-xl p-3 text-[11px]">
                      <div>
                        <span className="text-[#7A5E54] block">Services &amp; Pricing</span>
                        <strong>{p.mainServices || p.detail}</strong>
                        {p.priceRange && <span className="block text-[#8B1E3F] font-bold">{p.priceRange}</span>}
                        {p.discountOffer && <span className="block text-emerald-800">Offer: {p.discountOffer}</span>}
                      </div>
                      <div>
                        <span className="text-[#7A5E54] block">Lead Preferences</span>
                        <span>Budget: <strong>{p.leadPreferences?.budgetRange || "All"}</strong></span>
                        <span className="block">Locations: <strong>{p.leadPreferences?.preferredLocations || p.serviceLocations || "—"}</strong></span>
                        <span className="block">Notice: <strong>{p.leadPreferences?.noticePeriod || "Flexible"}</strong></span>
                      </div>
                      <div>
                        <span className="text-[#7A5E54] block">Portfolio &amp; Verification</span>
                        {p.portfolioLinks?.instagramUrl && (
                          <a href={p.portfolioLinks.instagramUrl} target="_blank" rel="noreferrer" className="text-[#8B1E3F] hover:underline flex items-center gap-1">
                            Instagram <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {p.portfolioLinks?.youtubeVideoUrl && (
                          <a href={p.portfolioLinks.youtubeVideoUrl} target="_blank" rel="noreferrer" className="text-[#8B1E3F] hover:underline flex items-center gap-1">
                            Video / YouTube <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {p.portfolioLinks?.websiteBrochureUrl && (
                          <a href={p.portfolioLinks.websiteBrochureUrl} target="_blank" rel="noreferrer" className="text-[#8B1E3F] hover:underline flex items-center gap-1">
                            Brochure / Site <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {p.verification?.docType && (
                          <span className="block text-[#5C433B] mt-0.5">
                            Doc: {p.verification.docType} {p.verification.docRef ? `(${p.verification.docRef})` : ""}
                          </span>
                        )}
                      </div>
                    </div>

                    {p.portfolioPhotos?.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {p.portfolioPhotos.map((src: string, i: number) => (
                          <img key={i} src={src} alt={`Vendor work ${i + 1}`} className="w-20 h-16 object-cover rounded-lg border border-[#E8D7C3]" />
                        ))}
                      </div>
                    )}

                    {p.socialOfferNote && (
                      <div className="text-[11px] text-[#8B1E3F] bg-[#F9F2E8] px-3 py-1.5 rounded-lg">
                        <strong>Socially Responsible Offer:</strong> {p.socialOfferNote}
                      </div>
                    )}

                    <div className="text-[10px] text-[#7A5E54] flex justify-between">
                      <span>Submitted: {p.createdAt || "—"}</span>
                      {p.source && <span>Source: {p.source}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 1: PROFILES & SCREENING */}
        {tab === "profiles" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">Registered Profiles &amp; Screening</h2>
            {profiles.length === 0 ? (
              <p className="text-xs text-[#7A5E54]">No profiles registered in this browser session yet.</p>
            ) : (
              <div className="space-y-3">
                {profiles.map((p) => (
                  <div key={p.profileId} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="font-bold text-sm text-[#2B1B17]">
                        {p.firstName} {p.lastName}{" "}
                        <span className="font-mono text-xs text-[#8B1E3F]">({p.profileId})</span>
                      </div>
                      <div className="text-[#5C433B]">
                        {p.gender} • {p.religion} • {p.stateCity} • Mobile: {p.mobileNumber || "—"}
                      </div>
                      <div className="text-[#7A5E54]">
                        Status: <strong className="text-[#8B1E3F]">{p.screeningStatus || "Under Screening"}</strong>
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateProfileStatus(p.profileId, "Approved")}
                        className="inline-flex items-center gap-1 bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => updateProfileStatus(p.profileId, "Rejected")}
                        className="inline-flex items-center gap-1 bg-red-600 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" /> Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SHORTLISTS & REQUESTS */}
        {tab === "shortlists" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
              <h2 className="font-cinzel text-lg font-bold text-[#8B1E3F]">Shortlisted Profile IDs ({shortlistedIds.length})</h2>
              {shortlistedIds.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No profiles shortlisted yet.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {shortlistedIds.map((id) => (
                    <span key={id} className="bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] font-mono text-xs font-bold px-3 py-1 rounded-full">
                      {id}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
              <h2 className="font-cinzel text-lg font-bold text-[#8B1E3F]">Connection Requests ({requests.length})</h2>
              {requests.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No connection request activity recorded yet.</p>
              ) : (
                requests.map((r) => (
                  <div key={r.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3 text-xs flex justify-between">
                    <span><strong>{r.fromCode}</strong> ({r.city})</span>
                    <span className="font-bold text-[#8B1E3F]">{r.status}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: MESSAGE CENTRE MODERATION */}
        {tab === "messages" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
            <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">Admin Message Centre Control</h2>
            {messages.length === 0 ? (
              <p className="text-xs text-[#7A5E54]">No member messages awaiting moderation.</p>
            ) : (
              messages.map((m) => (
                <div key={m.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-[#8B1E3F]">To {m.toCode} • {m.sentAt} • [{m.adminStatus}]</div>
                    <p className="text-[#2B1B17] mt-1">{m.text}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button type="button" onClick={() => updateMessageStatus(m.id, "Approved")} className="bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer">
                      Approve
                    </button>
                    <button type="button" onClick={() => updateMessageStatus(m.id, "Blocked")} className="bg-red-600 text-white font-bold px-3 py-1.5 rounded-lg cursor-pointer">
                      Block
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: QUERIES */}
        {tab === "queries" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
              <h2 className="font-cinzel text-lg font-bold text-[#8B1E3F]">Business Queries ({bizQueries.length})</h2>
              {bizQueries.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No business queries submitted yet.</p>
              ) : (
                bizQueries.map((q) => (
                  <div key={q.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3.5 text-xs space-y-1">
                    <div className="font-bold text-[#8B1E3F]">{q.id} • {q.company} ({q.category})</div>
                    <div>{q.name} • {q.phone} • {q.city}</div>
                    <div className="text-[#5C433B]">{q.message}</div>
                  </div>
                ))
              )}
            </div>
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
              <h2 className="font-cinzel text-lg font-bold text-[#8B1E3F]">Matchmaking Queries ({matQueries.length})</h2>
              {matQueries.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No matchmaking queries submitted yet.</p>
              ) : (
                matQueries.map((q) => (
                  <div key={q.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3.5 text-xs space-y-1">
                    <div className="font-bold text-[#8B1E3F]">{q.id} • {q.service}</div>
                    <div>{q.name} ({q.forWhom}) • {q.phone} • {q.city} ({q.preferredTime})</div>
                    <div className="text-[#5C433B]">{q.message}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 5: PAYMENTS & DONATIONS */}
        {tab === "payments" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
              <h2 className="font-cinzel text-lg font-bold text-[#8B1E3F]">Plan &amp; Meetup UPI Payments ({payments.length})</h2>
              {payments.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No UPI payments recorded yet.</p>
              ) : (
                payments.map((p) => (
                  <div key={p.paymentId} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3.5 text-xs flex flex-col sm:flex-row justify-between gap-2">
                    <div>
                      <div className="font-bold text-[#8B1E3F]">{p.paymentId} • {p.planName} (₹{p.amount})</div>
                      <div>{p.payerName} • {p.payerPhone} • UTR: <span className="font-mono">{p.utr}</span></div>
                      <div className="text-[#7A5E54]">Status: <strong>{p.status || "Pending"}</strong></div>
                      {p.paymentScreenshot && p.paymentScreenshot.startsWith("data:image") && (
                        <img
                          src={p.paymentScreenshot}
                          alt="Payment Proof"
                          className="mt-2 w-24 h-20 object-cover rounded-lg border border-[#E8D7C3]"
                        />
                      )}
                    </div>
                    <div className="flex gap-1.5 items-start shrink-0">
                      <button type="button" onClick={() => updatePaymentStatus(p.paymentId, "Confirmed")} className="bg-emerald-700 text-white font-bold px-2.5 py-1 rounded-lg cursor-pointer">
                        Confirm
                      </button>
                      <button type="button" onClick={() => updatePaymentStatus(p.paymentId, "Rejected")} className="bg-red-600 text-white font-bold px-2.5 py-1 rounded-lg cursor-pointer">
                        Reject
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
              <h2 className="font-cinzel text-lg font-bold text-[#8B1E3F] flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-[#C59B27]" />
                Community Wedding Donations ({donations.length})
              </h2>
              {donations.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No donations recorded yet.</p>
              ) : (
                donations.map((d) => (
                  <div key={d.receiptId} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3.5 text-xs space-y-1">
                    <div className="font-bold text-[#8B1E3F]">{d.receiptId} • ₹{d.amount}</div>
                    <div>{d.donorName} • {d.donorPhone} • UTR: <span className="font-mono">{d.utr}</span></div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 6: SAFETY REPORTS */}
        {tab === "reports" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3">
            <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">Reported Profiles &amp; Incidents ({reports.length})</h2>
            {reports.length === 0 ? (
              <p className="text-xs text-[#7A5E54]">No safety reports submitted.</p>
            ) : (
              reports.map((r) => (
                <div key={r.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col sm:flex-row justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-[#8B1E3F]">{r.id} • {r.incidentType} • Target: {r.profileCode}</div>
                    <div className="text-[#5C433B] mt-1">{r.details}</div>
                    <div className="text-[#7A5E54] mt-0.5">Reporter: {r.reporterName} ({r.reporterContact}) • Status: <strong>{r.status}</strong></div>
                  </div>
                  <button
                    type="button"
                    onClick={() => updateReportStatus(r.id, "Resolved")}
                    className="bg-[#8B1E3F] text-white font-bold px-3.5 py-2 rounded-xl h-fit cursor-pointer shrink-0"
                  >
                    Mark Resolved
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
