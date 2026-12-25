"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  User,
  Camera,
  Heart,
  Bookmark,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Lock,
  Unlock,
  Bell,
  Eye,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SAMPLE_MATCH_PROFILES } from "@/lib/matches-data";

interface MemberProfile {
  profileId: string;
  firstName: string;
  lastName: string;
  gender: string;
  profileFor: string;
  mobileNumber: string;
  email: string;
  religion: string;
  motherTongue: string;
  stateCity: string;
  highestEducation: string;
  workAs: string;
  familyBackground: string;
  partnerPreferences: string;
  aboutMe: string;
  familyPhotoUrl?: string;
  familyPhotoConsentOnly?: boolean;
  screeningStatus?: string;
}

interface ConnectionRequest {
  id: string;
  fromCode: string;
  fromSummary: string;
  city: string;
  status: "Pending" | "Accepted" | "Declined";
}

interface AdminControlledMessage {
  id: string;
  toCode: string;
  text: string;
  adminStatus: "Pending Admin Approval" | "Approved" | "Blocked";
  sentAt: string;
}

const DEFAULT_PROFILE: MemberProfile = {
  profileId: "AW-MEMBER",
  firstName: "Member",
  lastName: "Profile",
  gender: "Female",
  profileFor: "Myself",
  mobileNumber: "",
  email: "",
  religion: "Hindu",
  motherTongue: "Hindi",
  stateCity: "Delhi NCR",
  highestEducation: "MBA / Graduate",
  workAs: "Working Professional",
  familyBackground: "Respectable nuclear family",
  partnerPreferences: "Well-educated, family-oriented life partner",
  aboutMe: "Warm, grounded, and looking for a meaningful lifelong relationship.",
  familyPhotoConsentOnly: true,
  screeningStatus: "Under Screening",
};

const DEFAULT_REQUESTS: ConnectionRequest[] = [
  {
    id: "REQ-101",
    fromCode: "AW-2041",
    fromSummary: "29 Yrs • MBA • Senior Analyst",
    city: "Gurugram, Delhi NCR",
    status: "Pending",
  },
  {
    id: "REQ-102",
    fromCode: "AW-2088",
    fromSummary: "31 Yrs • B.Tech • Software Lead",
    city: "Noida, Delhi NCR",
    status: "Pending",
  },
];

export default function MemberAccountPage() {
  const [activeTab, setActiveTab] = useState<
    "profile" | "matches" | "wishlist" | "requests" | "messages" | "chat"
  >("profile");

  const [profile, setProfile] = useState<MemberProfile>(DEFAULT_PROFILE);
  const [saveToast, setSaveToast] = useState("");
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [shortlistedByCount, setShortlistedByCount] = useState<number>(4);
  const [requests, setRequests] = useState<ConnectionRequest[]>(DEFAULT_REQUESTS);
  const [notifications, setNotifications] = useState<string[]>([]);

  // Message Centre (Controlled by Admin)
  const [messages, setMessages] = useState<AdminControlledMessage[]>([]);
  const [msgToCode, setMsgToCode] = useState("AW-2041");
  const [msgText, setMsgText] = useState("");

  // Consent-Gated ChatBox
  const [chatConsentGranted, setChatConsentGranted] = useState(false);
  const [chatMessages, setChatMessages] = useState<
    { sender: "You" | "Match"; text: string; time: string }[]
  >([
    {
      sender: "Match",
      text: "Namaste! Thank you for accepting our connection request. Looking forward to our families speaking.",
      time: "10:15 AM",
    },
  ]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("aashirwaad_my_profile");
      if (savedProfile) setProfile({ ...DEFAULT_PROFILE, ...JSON.parse(savedProfile) });

      const sl = JSON.parse(localStorage.getItem("aashirwaad_shortlisted") || "[]");
      if (Array.isArray(sl)) setShortlistedIds(sl);

      const savedReqs = JSON.parse(localStorage.getItem("aashirwaad_connection_requests") || "null");
      if (Array.isArray(savedReqs)) setRequests(savedReqs);

      const savedMsgs = JSON.parse(localStorage.getItem("aashirwaad_admin_messages") || "[]");
      if (Array.isArray(savedMsgs)) setMessages(savedMsgs);

      const consent = localStorage.getItem("aashirwaad_chat_consent") === "true";
      setChatConsentGranted(consent);

      const slBy = Number(localStorage.getItem("aashirwaad_shortlisted_by_count") || "4");
      setShortlistedByCount(slBy);
    } catch {}
  }, []);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem("aashirwaad_my_profile", JSON.stringify(profile));
      const all = JSON.parse(localStorage.getItem("aashirwaad_all_profiles") || "[]");
      const idx = all.findIndex((p: any) => p.profileId === profile.profileId);
      if (idx >= 0) all[idx] = profile;
      else all.unshift(profile);
      localStorage.setItem("aashirwaad_all_profiles", JSON.stringify(all));
    } catch {}
    setSaveToast("Profile updated & synced successfully!");
    setTimeout(() => setSaveToast(""), 3500);
  };

  const handleFamilyPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const updated = {
        ...profile,
        familyPhotoUrl: String(reader.result || ""),
        familyPhotoConsentOnly: true,
      };
      setProfile(updated);
      try {
        localStorage.setItem("aashirwaad_my_profile", JSON.stringify(updated));
      } catch {}
      setSaveToast("Family photo uploaded (protected: visible ONLY upon your consent).");
      setTimeout(() => setSaveToast(""), 4000);
    };
    reader.readAsDataURL(file);
  };

  const toggleWishlist = (id: string) => {
    setShortlistedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem("aashirwaad_shortlisted", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleRequestAction = (reqId: string, action: "Accepted" | "Declined") => {
    const target = requests.find((r) => r.id === reqId);
    const updated = requests.map((r) => (r.id === reqId ? { ...r, status: action } : r));
    setRequests(updated);
    try {
      localStorage.setItem("aashirwaad_connection_requests", JSON.stringify(updated));
    } catch {}
    if (target) {
      setNotifications((prev) => [
        `Notification sent to ${target.fromCode}: Connection request ${action}.`,
        ...prev,
      ]);
    }
  };

  const handleSendAdminMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    const newMsg: AdminControlledMessage = {
      id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      toCode: msgToCode,
      text: msgText.trim(),
      adminStatus: "Pending Admin Approval",
      sentAt: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
    };
    const next = [newMsg, ...messages];
    setMessages(next);
    setMsgText("");
    try {
      localStorage.setItem("aashirwaad_admin_messages", JSON.stringify(next));
    } catch {}
  };

  const handleGrantConsent = () => {
    setChatConsentGranted(true);
    try {
      localStorage.setItem("aashirwaad_chat_consent", "true");
    } catch {}
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !chatConsentGranted) return;
    setChatMessages((prev) => [
      ...prev,
      {
        sender: "You",
        text: chatInput.trim(),
        time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setChatInput("");
  };

  const wishlistedProfiles = SAMPLE_MATCH_PROFILES.filter((p) =>
    shortlistedIds.includes(p.id)
  );

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Account Header & Live Shortlist Counter */}
        <div className="bg-gradient-to-r from-[#8B1E3F] to-[#65132C] text-white rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-md">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider bg-white/15 text-[#F5D68E] px-3 py-0.5 rounded-full">
              <Sparkles className="w-3 h-3" />
              Personal Member Account • {profile.profileId}
            </span>
            <h1 className="font-cinzel text-2xl sm:text-3xl font-extrabold">
              Welcome, {profile.firstName} {profile.lastName}
            </h1>
            <p className="text-xs sm:text-sm text-white/85">
              Status: <strong className="text-[#F5D68E]">{profile.screeningStatus || "Under Screening"}</strong> • {profile.stateCity}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">
            <div className="bg-white/10 border border-white/15 rounded-2xl px-3 py-2.5">
              <div className="text-xl sm:text-2xl font-black text-[#F5D68E]">{shortlistedByCount}</div>
              <div className="text-[10px] sm:text-[11px] text-white/85">Shortlisted You</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-2xl px-3 py-2.5">
              <div className="text-xl sm:text-2xl font-black text-white">{shortlistedIds.length}</div>
              <div className="text-[10px] sm:text-[11px] text-white/85">Your Wishlist</div>
            </div>
            <div className="bg-white/10 border border-white/15 rounded-2xl px-3 py-2.5">
              <div className="text-xl sm:text-2xl font-black text-white">
                {requests.filter((r) => r.status === "Pending").length}
              </div>
              <div className="text-[10px] sm:text-[11px] text-white/85">New Requests</div>
            </div>
          </div>
        </div>

        {/* Notifications Banner */}
        {notifications.length > 0 && (
          <div className="bg-[#F9F2E8] border border-[#C59B27]/50 rounded-2xl px-4 py-3 text-xs text-[#2B1B17] flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-semibold">
              <Bell className="w-4 h-4 text-[#8B1E3F] shrink-0" />
              {notifications[0]}
            </span>
            <button type="button" onClick={() => setNotifications([])} className="text-[#8B1E3F] font-bold cursor-pointer">
              Clear
            </button>
          </div>
        )}

        {saveToast && (
          <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl px-4 py-3 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{saveToast}</span>
          </div>
        )}

        {/* Responsive Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[#E8D7C3] pb-3">
          {[
            { id: "profile", label: "Edit Profile & Family Photo", icon: User },
            { id: "matches", label: "Latest Matches", icon: Heart },
            { id: "wishlist", label: `Wishlist (${shortlistedIds.length})`, icon: Bookmark },
            { id: "requests", label: "Connect Requests", icon: Bell },
            { id: "messages", label: "Message Centre (Admin)", icon: ShieldCheck },
            { id: "chat", label: "Consent ChatBox", icon: MessageSquare },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id as any)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                activeTab === t.id
                  ? "bg-[#8B1E3F] text-white shadow-xs"
                  : "bg-white border border-[#E8D7C3] text-[#5C433B] hover:border-[#8B1E3F] hover:text-[#8B1E3F]"
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: EDIT PROFILE + CONSENT-ONLY FAMILY PHOTO */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Family Photo Card */}
            <div className="lg:col-span-4 bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4 h-fit">
              <div className="flex items-center justify-between">
                <h2 className="font-cinzel font-bold text-lg text-[#8B1E3F]">Family Photo</h2>
                <span className="text-[10px] font-extrabold bg-[#F9F2E8] text-[#8B1E3F] border border-[#C59B27]/40 px-2.5 py-0.5 rounded-full">
                  Important
                </span>
              </div>
              <p className="text-xs text-[#5C433B] leading-relaxed">
                Uploading a family photo builds trust with prospective families. It is <strong>private by default</strong> and will be shown to another party <strong>ONLY upon your consent</strong>.
              </p>

              <div className="aspect-[4/3] rounded-2xl bg-[#F9F2E8] border-2 border-dashed border-[#DFCBB5] flex items-center justify-center overflow-hidden relative">
                {profile.familyPhotoUrl ? (
                  <img src={profile.familyPhotoUrl} alt="Family preview" className="w-full h-full object-cover" />
                ) : (
                  <div className="text-center p-4 text-[#7A5E54] space-y-1">
                    <Camera className="w-8 h-8 mx-auto text-[#8B1E3F]" />
                    <p className="text-xs font-bold">No Family Photo Uploaded Yet</p>
                  </div>
                )}
              </div>

              <label className="block w-full text-center bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-2.5 rounded-xl text-xs cursor-pointer transition">
                <span>Upload / Change Family Photo</span>
                <input type="file" accept="image/*" onChange={handleFamilyPhotoUpload} className="hidden" />
              </label>

              <div className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3 flex items-start gap-2 text-[11px] text-[#5C433B]">
                <Lock className="w-4 h-4 text-[#8B1E3F] shrink-0 mt-0.5" />
                <span>
                  <strong>Consent Lock Active:</strong> Hidden from public previews; revealed only when you grant consent.
                </span>
              </div>

              <div className="bg-[#F9F2E8] border border-[#C59B27]/40 rounded-xl p-3 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#2B1B17]">
                  <Eye className="w-4 h-4 text-[#8B1E3F]" />
                  Members who shortlisted you:
                </span>
                <span className="font-black text-[#8B1E3F] text-sm">{shortlistedByCount}</span>
              </div>
            </div>

            {/* Edit Profile Form */}
            <form onSubmit={handleSaveProfile} className="lg:col-span-8 bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
              <h2 className="font-cinzel font-bold text-xl text-[#8B1E3F] border-b border-[#F0E4D6] pb-3">
                Edit / Update Matrimonial Profile
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">First Name</label>
                  <input type="text" value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Last Name</label>
                  <input type="text" value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Mobile Number</label>
                  <input type="tel" value={profile.mobileNumber} onChange={(e) => setProfile({ ...profile, mobileNumber: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Email</label>
                  <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">City / Location</label>
                  <input type="text" value={profile.stateCity} onChange={(e) => setProfile({ ...profile, stateCity: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Education &amp; Profession</label>
                  <input type="text" value={`${profile.highestEducation}`} onChange={(e) => setProfile({ ...profile, highestEducation: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Family Background</label>
                <input type="text" value={profile.familyBackground} onChange={(e) => setProfile({ ...profile, familyBackground: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Partner Preferences</label>
                <input type="text" value={profile.partnerPreferences} onChange={(e) => setProfile({ ...profile, partnerPreferences: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">About Me</label>
                <textarea rows={3} value={profile.aboutMe} onChange={(e) => setProfile({ ...profile, aboutMe: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]" />
              </div>
              <button type="submit" className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-6 py-3 rounded-xl text-sm shadow-sm cursor-pointer transition">
                Save Profile Changes
              </button>
            </form>
          </div>
        )}

        {/* TAB 2: LATEST MATCHES */}
        {activeTab === "matches" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">Latest Compatible Matches</h2>
              <Link href="/matches" className="text-xs font-bold text-[#8B1E3F] hover:underline">
                Open Full Search Filters →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SAMPLE_MATCH_PROFILES.slice(0, 6).map((p) => {
                const saved = shortlistedIds.includes(p.id);
                return (
                  <div key={p.id} className="bg-white border border-[#E8D7C3] rounded-2xl p-5 space-y-3 shadow-2xs">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-[#8B1E3F]">{p.code}</span>
                      <span className="bg-[#F9F2E8] text-[#8B1E3F] px-2.5 py-0.5 rounded-full font-bold text-[10px]">
                        {p.gender} • {p.age} Yrs
                      </span>
                    </div>
                    <div className="text-xs text-[#5C433B] space-y-1">
                      <p><strong>Location:</strong> {p.city}</p>
                      <p><strong>Community:</strong> {p.religion} • {p.motherTongue}</p>
                      <p><strong>Height:</strong> {p.height}</p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        className={`flex-1 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          saved
                            ? "bg-[#8B1E3F] text-white border-[#8B1E3F]"
                            : "bg-[#F9F2E8] text-[#8B1E3F] border-[#E8D7C3]"
                        }`}
                      >
                        {saved ? "✓ Wishlisted" : "Save to Wishlist"}
                      </button>
                      <Link href="/plans" className="px-3 py-2 rounded-xl bg-[#C59B27] text-[#2B1B17] text-xs font-extrabold">
                        Connect
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: SHORTLISTED PROFILES (WISHLIST) */}
        {activeTab === "wishlist" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
            <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">Your Shortlisted Profiles (Wishlist)</h2>
            {wishlistedProfiles.length === 0 ? (
              <div className="text-center py-8 text-sm text-[#5C433B] space-y-3">
                <p>No profiles saved in your wishlist yet.</p>
                <Link href="/matches" className="inline-block bg-[#8B1E3F] text-white font-bold px-5 py-2.5 rounded-xl text-xs">
                  Browse Matches to Shortlist
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlistedProfiles.map((p) => (
                  <div key={p.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col justify-between gap-3">
                    <div className="text-xs space-y-1">
                      <div className="font-mono font-bold text-[#8B1E3F]">{p.code} • {p.gender} ({p.age} Yrs)</div>
                      <div className="text-[#5C433B]">{p.religion} • {p.motherTongue} • {p.city}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p.id)}
                      className="text-xs font-bold text-red-700 hover:underline text-left cursor-pointer"
                    >
                      Remove from Wishlist
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: ACCEPT OR DECLINE REQUESTS TO CONNECT */}
        {activeTab === "requests" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
            <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">Incoming Connection Requests</h2>
            <p className="text-xs text-[#5C433B]">
              Accept or decline connection requests. A notification is sent to the respective member immediately.
            </p>
            <div className="space-y-3">
              {requests.map((r) => (
                <div key={r.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-[#2B1B17]">
                      Profile {r.fromCode} <span className="text-xs font-normal text-[#6E544B]">• {r.city}</span>
                    </div>
                    <div className="text-xs text-[#5C433B] mt-0.5">{r.fromSummary}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {r.status === "Pending" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleRequestAction(r.id, "Accepted")}
                          className="inline-flex items-center gap-1 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRequestAction(r.id, "Declined")}
                          className="inline-flex items-center gap-1 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Decline
                        </button>
                      </>
                    ) : (
                      <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${r.status === "Accepted" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}`}>
                        {r.status} (Member Notified)
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: MESSAGE CENTRE (CONTROLLED BY ADMIN) */}
        {activeTab === "messages" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-5">
            <div>
              <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">
                Message Centre (Admin-Moderated)
              </h2>
              <p className="text-xs text-[#5C433B] mt-1">
                All Message Centre communications are reviewed and approved by the Aashirwaad Admin Desk before delivery to ensure respectful family conversations.
              </p>
            </div>

            <form onSubmit={handleSendAdminMessage} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <input
                type="text"
                value={msgToCode}
                onChange={(e) => setMsgToCode(e.target.value)}
                placeholder="To Profile ID (e.g. AW-2041)"
                className="sm:col-span-3 bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                value={msgText}
                onChange={(e) => setMsgText(e.target.value)}
                placeholder="Write a respectful message for admin review..."
                className="sm:col-span-7 bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="sm:col-span-2 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold py-2.5 rounded-xl text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Send
              </button>
            </form>

            <div className="space-y-2.5">
              {messages.length === 0 ? (
                <p className="text-xs text-[#7A5E54]">No messages sent yet. Sent messages appear here and in the Admin Moderation Queue.</p>
              ) : (
                messages.map((m) => (
                  <div key={m.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <span className="font-mono font-bold text-[#8B1E3F]">To {m.toCode}</span>{" "}
                      <span className="text-[#7A5E54]">({m.sentAt})</span>
                      <p className="text-[#2B1B17] mt-1">{m.text}</p>
                    </div>
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full shrink-0 ${
                        m.adminStatus === "Approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : m.adminStatus === "Blocked"
                          ? "bg-red-100 text-red-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {m.adminStatus}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 6: CONSENT-GATED CHATBOX */}
        {activeTab === "chat" && (
          <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0E4D6] pb-4">
              <div>
                <h2 className="font-cinzel text-xl font-bold text-[#8B1E3F]">
                  Direct ChatBox (Consent-Gated)
                </h2>
                <p className="text-xs text-[#5C433B]">
                  ChatBox activates ONLY after you press the Consent button below.
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${
                  chatConsentGranted
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-[#F9F2E8] text-[#8B1E3F]"
                }`}
              >
                {chatConsentGranted ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                {chatConsentGranted ? "Consent Granted • Chat Active" : "Locked Until Consent"}
              </span>
            </div>

            {!chatConsentGranted ? (
              <div className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-6 text-center space-y-3">
                <Lock className="w-10 h-10 text-[#8B1E3F] mx-auto" />
                <h3 className="font-bold text-base text-[#2B1B17]">ChatBox is Protected by Mutual Consent</h3>
                <p className="text-xs text-[#5C433B] max-w-md mx-auto">
                  By pressing the Consent button below, you agree to open direct conversation and share consented details with accepted matches.
                </p>
                <button
                  type="button"
                  onClick={handleGrantConsent}
                  className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold px-6 py-3 rounded-xl text-xs shadow-sm cursor-pointer transition"
                >
                  Press Consent Button to Unlock ChatBox
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 h-64 overflow-y-auto space-y-3">
                  {chatMessages.map((cm, idx) => (
                    <div
                      key={idx}
                      className={`flex ${cm.sender === "You" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs ${
                          cm.sender === "You"
                            ? "bg-[#8B1E3F] text-white"
                            : "bg-[#F9F2E8] text-[#2B1B17] border border-[#E8D7C3]"
                        }`}
                      >
                        <p>{cm.text}</p>
                        <span className={`block text-[9px] mt-1 ${cm.sender === "You" ? "text-white/75" : "text-[#7A5E54]"}`}>
                          {cm.sender} • {cm.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSendChat} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                  />
                  <button
                    type="submit"
                    className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
