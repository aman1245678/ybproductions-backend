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
} from "lucide-react";

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<
    "profiles" | "shortlists" | "messages" | "queries" | "payments" | "reports"
  >("profiles");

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

  const loadAll = () => {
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
      setPartners(JSON.parse(localStorage.getItem("aashirwaad_partner_registrations") || "[]"));
      setPayments(JSON.parse(localStorage.getItem("aashirwaad_plan_payments") || "[]"));
      setDonations(JSON.parse(localStorage.getItem("aashirwaad_donations") || "[]"));
      setReports(JSON.parse(localStorage.getItem("aashirwaad_incident_reports") || "[]"));
    } catch {}
  };

  useEffect(() => {
    loadAll();
  }, []);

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

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#8B1E3F] to-[#5E142B] text-white rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider bg-white/15 text-[#F5D68E] px-3 py-0.5 rounded-full">
              <Shield className="w-3.5 h-3.5" />
              Aashirwaad Admin Control Centre
            </span>
            <h1 className="font-cinzel text-2xl sm:text-3xl font-extrabold mt-1">
              Operations, Screening &amp; Moderation Dashboard
            </h1>
            <p className="text-xs text-white/80 mt-0.5">
              Monitor registered profiles, shortlist counts, admin-controlled messages, queries, UPI payments, donations &amp; safety reports.
            </p>
          </div>
          <button
            type="button"
            onClick={loadAll}
            className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold px-4 py-2.5 rounded-xl text-xs cursor-pointer shrink-0"
          >
            Refresh Live Data
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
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
            { id: "profiles", label: `Profiles (${profiles.length})` },
            { id: "shortlists", label: `Shortlists & Requests (${shortlistedIds.length + requests.length})` },
            { id: "messages", label: `Message Moderation (${messages.length})` },
            { id: "queries", label: `Business & Matchmaking Queries (${bizQueries.length + matQueries.length})` },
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

        {/* TAB 1: PROFILES & SCREENING */}
        {tab === "profiles" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">Registered Profiles &amp; Screening</h2>
            {profiles.length === 0 ? (
              <p className="text-xs text-[#7A5E54]">No profiles registered in this browser session yet. Register a profile on /register to see it here immediately.</p>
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
            <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-3 lg:col-span-2">
              <h2 className="font-cinzel text-lg font-bold text-[#8B1E3F]">
                Vendor / Pandit / Counsellor Registrations ({partners.length})
              </h2>
              {partners.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No partner applications submitted yet.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {partners.map((p) => (
                    <div key={p.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3.5 text-xs space-y-1">
                      <div className="font-bold text-[#8B1E3F]">{p.id} • {p.role}</div>
                      <div><strong>{p.fullName}</strong> {p.orgName ? `(${p.orgName})` : ""} • {p.phone} • {p.city}</div>
                      <div className="text-[#5C433B]">{p.detail} • ID: {p.idType}</div>
                    </div>
                  ))}
                </div>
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
