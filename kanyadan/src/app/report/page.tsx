"use client";

import { useState } from "react";
import { Flag, CheckCircle2, ShieldAlert } from "lucide-react";
import { postMatrimonyApi } from "@/lib/api-client";

export default function ReportPage() {
  const [profileCode, setProfileCode] = useState("");
  const [incidentType, setIncidentType] = useState("Fake / Misleading Profile");
  const [reporterName, setReporterName] = useState("");
  const [reporterContact, setReporterContact] = useState("");
  const [details, setDetails] = useState("");
  const [ticketId, setTicketId] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `AW-RPT-${Math.floor(100000 + Math.random() * 900000)}`;
    const report = {
      id,
      profileCode: profileCode || "Not Specified",
      incidentType,
      reporterName,
      reporterContact,
      details,
      status: "Under Investigation",
      createdAt: new Date().toLocaleString("en-IN"),
    };
    try {
      const list = JSON.parse(localStorage.getItem("aashirwaad_incident_reports") || "[]");
      list.unshift(report);
      localStorage.setItem("aashirwaad_incident_reports", JSON.stringify(list));
    } catch {}
    void postMatrimonyApi("/reports", {
      reporterMobile: reporterContact,
      targetProfileCode: profileCode || "Not Specified",
      reason: `[${incidentType}] ${details} (Reporter: ${reporterName})`,
    });
    setTicketId(id);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-1.5 bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] text-xs font-extrabold uppercase tracking-wider px-4 py-1 rounded-full">
            <ShieldAlert className="w-3.5 h-3.5" />
            Trust &amp; Safety Desk
          </span>
          <h1 className="font-cinzel text-3xl sm:text-4xl font-extrabold text-[#8B1E3F]">
            Report a Profile or Incident
          </h1>
          <p className="text-sm text-[#5C433B]">
            Your safety is our highest priority. All reports are reviewed confidentially by our Admin &amp; Grievance Desk.
          </p>
        </div>

        <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 sm:p-8 shadow-sm">
          {ticketId ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#8B1E3F] mx-auto" />
              <h2 className="font-cinzel text-2xl font-bold">Report Logged Confidentially</h2>
              <p className="text-sm text-[#5C433B]">
                Safety Ticket ID: <strong className="font-mono text-[#8B1E3F]">{ticketId}</strong>. Our Trust &amp; Safety team will investigate and take action promptly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setTicketId("");
                  setProfileCode("");
                  setDetails("");
                }}
                className="bg-[#8B1E3F] text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Submit Another Report
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Profile ID (if applicable)</label>
                  <input type="text" value={profileCode} onChange={(e) => setProfileCode(e.target.value)} placeholder="e.g. AW-1025" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Incident Type *</label>
                  <select value={incidentType} onChange={(e) => setIncidentType(e.target.value)} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]">
                    <option>Fake / Misleading Profile</option>
                    <option>Inappropriate Messages / Harassment</option>
                    <option>Financial Request / Scam Attempt</option>
                    <option>Unauthorized Photo / Privacy Breach</option>
                    <option>Commercial Broker / Agent</option>
                    <option>Other Safety Concern</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Your Name *</label>
                  <input type="text" required value={reporterName} onChange={(e) => setReporterName(e.target.value)} placeholder="Your name" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Your Mobile / Email *</label>
                  <input type="text" required value={reporterContact} onChange={(e) => setReporterContact(e.target.value)} placeholder="Mobile or email" className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Describe What Happened *</label>
                <textarea rows={4} required value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Provide dates, details, or any helpful information..." className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
              </div>
              <button type="submit" className="w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3 rounded-xl text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition">
                <Flag className="w-4 h-4" />
                <span>Submit Safety Report</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
