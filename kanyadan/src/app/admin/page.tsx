"use client";

import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Store,
  Building2,
  Calendar,
  CreditCard,
  HeartHandshake,
  HelpCircle,
  BookOpen,
  ShieldAlert,
  Shield,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Plus,
  Pencil,
  Trash2,
  CheckCircle2,
  XCircle,
  Download,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import {
  getMatrimonyApi,
  postMatrimonyApi,
  patchMatrimonyApi,
  deleteMatrimonyApi,
} from "@/lib/api-client";

const ADMIN_EMAILS = [
  "admin@aashirwaadmatrimony.in",
  "aashirwadmatrimonial76@gmail.com",
];
const ADMIN_PASS = "Aashirwaad@2026";
const ADMIN_SESSION_KEY = "aashirwaad_admin_logged_in";

type SectionId =
  | "dashboard"
  | "profiles"
  | "vendors"
  | "directory"
  | "events"
  | "payments"
  | "donations"
  | "queries"
  | "magazine"
  | "moderation";

const DEFAULT_EVENTS = [
  {
    id: "evt-delhi-jan",
    title: "Royal Family & Matchmaking Meetup — Delhi NCR",
    date: "Sunday, 18 January 2027",
    time: "11:00 AM – 4:00 PM",
    venue: "Luxury 5-Star Banquet Hall, Aerocity / South Delhi",
    city: "Delhi NCR",
    fee: 3000,
    soldOut: true,
  },
  {
    id: "evt-gurgaon-feb",
    title: "Elite & VIP Family Introduction High-Tea — Gurgaon",
    date: "Saturday, 7 February 2027",
    time: "3:00 PM – 7:00 PM",
    venue: "Premier Golf & Club Business Lounge, DLF Gurgaon",
    city: "Gurgaon",
    fee: 4500,
    soldOut: true,
  },
  {
    id: "evt-chandigarh-feb",
    title: "North India Dignified Matchmaking Conclave — Chandigarh",
    date: "Sunday, 22 February 2027",
    time: "11:30 AM – 4:30 PM",
    venue: "Grand Heritage Hotel Hall, Sector 17, Chandigarh",
    city: "Chandigarh",
    fee: 5000,
    soldOut: true,
  },
];

const DEFAULT_ARTICLES = [
  {
    id: "art-1",
    category: "Red Flags & Green Flags",
    title: "Red Flags & Green Flags in Matrimonial Matchmaking",
    subtitle: "Recognising genuine compatibility and early warning signs.",
    status: "Published",
  },
  {
    id: "art-2",
    category: "First Date Diaries",
    title: "Your First Matrimonial Date: What to Ask and What to Avoid",
    subtitle: "Practical conversation starters without making it feel like an interview.",
    status: "Published",
  },
  {
    id: "art-3",
    category: "Before You Say Yes",
    title: "25 Questions to Ask Before You Decide to Get Married",
    subtitle: "A practical compatibility guide for couples and families.",
    status: "Published",
  },
];

export default function AdminControlRoomPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [section, setSection] = useState<SectionId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [backendSynced, setBackendSynced] = useState(false);
  const [toast, setToast] = useState("");

  // All Manageable Entities
  const [profiles, setProfiles] = useState<any[]>([]);
  const [vendors, setVendors] = useState<any[]>([]);
  const [directoryListings, setDirectoryListings] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>(DEFAULT_EVENTS);
  const [payments, setPayments] = useState<any[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [queries, setQueries] = useState<any[]>([]);
  const [articles, setArticles] = useState<any[]>(DEFAULT_ARTICLES);
  const [messages, setMessages] = useState<any[]>([]);
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [reports, setReports] = useState<any[]>([]);

  // Universal Add / Edit Modal State
  const [modalType, setModalType] = useState<
    null | "profile" | "vendor" | "directory" | "event" | "payment" | "donation" | "article"
  >(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Record<string, any>>({});

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const persist = (key: string, data: any) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch {}
  };

  const loadAll = async () => {
    let localProfiles: any[] = [];
    let localVendors: any[] = [];
    let localPayments: any[] = [];
    let localQueries: any[] = [];
    let localReports: any[] = [];

    try {
      localProfiles = JSON.parse(localStorage.getItem("aashirwaad_all_profiles") || "[]");
      const myP = JSON.parse(localStorage.getItem("aashirwaad_my_profile") || "null");
      if (myP && !localProfiles.some((p: any) => p.profileId === myP.profileId)) {
        localProfiles.unshift(myP);
      }
      localVendors = JSON.parse(localStorage.getItem("aashirwaad_partner_registrations") || "[]");
      localPayments = JSON.parse(localStorage.getItem("aashirwaad_plan_payments") || "[]");
      const bizQ = JSON.parse(localStorage.getItem("aashirwaad_business_queries") || "[]");
      const matQ = JSON.parse(localStorage.getItem("aashirwaad_matchmaking_queries") || "[]");
      localQueries = [...bizQ, ...matQ];
      localReports = JSON.parse(localStorage.getItem("aashirwaad_incident_reports") || "[]");

      setDirectoryListings(JSON.parse(localStorage.getItem("aashirwaad_admin_directory") || "[]"));
      const storedEvents = JSON.parse(localStorage.getItem("aashirwaad_admin_events") || "null");
      if (Array.isArray(storedEvents) && storedEvents.length > 0) setEvents(storedEvents);
      setDonations(JSON.parse(localStorage.getItem("aashirwaad_donations") || "[]"));
      const storedArticles = JSON.parse(localStorage.getItem("aashirwaad_admin_articles") || "null");
      if (Array.isArray(storedArticles) && storedArticles.length > 0) setArticles(storedArticles);
      setMessages(JSON.parse(localStorage.getItem("aashirwaad_admin_messages") || "[]"));
      setShortlistedIds(JSON.parse(localStorage.getItem("aashirwaad_shortlisted") || "[]"));
    } catch {}

    setProfiles(localProfiles);
    setVendors(localVendors);
    setPayments(localPayments);
    setQueries(localQueries);
    setReports(localReports);

    // Sync from Live PostgreSQL Backend
    const overview = await getMatrimonyApi<any>("/admin/overview", {
      "x-admin-key": ADMIN_PASS,
    });
    if (overview?.success) {
      setBackendSynced(true);

      if (Array.isArray(overview.profiles)) {
        const mergedP = [...localProfiles];
        for (const rp of overview.profiles) {
          const code = rp.profile_code;
          if (!mergedP.some((x) => x.profileId === code)) {
            mergedP.push({
              profileId: code,
              firstName: rp.first_name || "",
              lastName: rp.last_name || "",
              gender: rp.gender || "",
              religion: rp.religion || "",
              stateCity: rp.city || "",
              mobileNumber: rp.mobile || "—",
              email: rp.email || "",
              profession: rp.occupation || "",
              screeningStatus: rp.verification_status || "Under Screening",
              source: "Live DB",
            });
          }
        }
        setProfiles(mergedP);
      }

      if (Array.isArray(overview.inquiries)) {
        const mergedV = [...localVendors];
        const mergedQ = [...localQueries];
        for (const inq of overview.inquiries) {
          let details: any = {};
          try {
            details = typeof inq.details === "string" ? JSON.parse(inq.details) : inq.details || {};
          } catch {}
          const isVendor = String(inq.inquiry_type || "").toLowerCase().includes("vendor");
          if (isVendor) {
            const id = details.id || inq.inquiry_code;
            if (!mergedV.some((x) => x.id === id)) {
              mergedV.push({
                id,
                inquiryCode: inq.inquiry_code,
                registrationType: details.registrationType || "Business / Company",
                orgName: details.orgName || details.brandName || inq.full_name,
                fullName: inq.full_name,
                phone: inq.phone,
                email: inq.email || "",
                city: inq.city || "",
                serviceLocations: details.serviceLocations || "",
                travelWillingness: details.travelWillingness || "",
                categories: details.categories || [],
                mainServices: details.mainServices || "",
                priceRange: details.priceRange || "",
                discountOffer: details.discountOffer || "",
                sociallyResponsible: Boolean(details.sociallyResponsible),
                portfolioLinks: details.portfolioLinks || null,
                status: inq.status || "Pending Review",
                createdAt: inq.created_at ? new Date(inq.created_at).toLocaleString("en-IN") : "",
                source: "Live DB",
              });
            }
          } else {
            const id = inq.inquiry_code;
            if (!mergedQ.some((x) => x.id === id)) {
              mergedQ.push({
                id,
                type: inq.inquiry_type || "General Inquiry",
                name: inq.full_name,
                phone: inq.phone,
                email: inq.email || "",
                city: inq.city || "",
                message: details.message || details.question || details.story || JSON.stringify(details),
                status: inq.status || "New",
                createdAt: inq.created_at ? new Date(inq.created_at).toLocaleString("en-IN") : "",
                source: "Live DB",
              });
            }
          }
        }
        setVendors(mergedV);
        setQueries(mergedQ);
      }

      if (Array.isArray(overview.payments)) {
        const mergedPay = [...localPayments];
        for (const p of overview.payments) {
          if (!mergedPay.some((x) => x.paymentId === p.payment_id)) {
            mergedPay.push({
              paymentId: p.payment_id,
              planName: p.plan_name,
              amount: p.amount,
              payerName: p.payer_name,
              payerPhone: p.payer_phone,
              utr: p.utr,
              status: p.status || "Pending Verification",
              paidAt: p.created_at ? new Date(p.created_at).toLocaleString("en-IN") : "",
              source: "Live DB",
            });
          }
        }
        setPayments(mergedPay);
      }

      if (Array.isArray(overview.reports)) {
        const mergedRep = [...localReports];
        for (const r of overview.reports) {
          const rid = `DB-REP-${r.id}`;
          if (!mergedRep.some((x) => x.id === rid)) {
            mergedRep.push({
              id: rid,
              profileCode: r.target_profile_code,
              incidentType: "Safety Report",
              details: r.reason,
              reporterName: r.reporter_mobile,
              status: r.status || "Open",
              source: "Live DB",
            });
          }
        }
        setReports(mergedRep);
      }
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
    if (isAuthenticated) void loadAll();
  }, [isAuthenticated]);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (ADMIN_EMAILS.includes(loginEmail.trim().toLowerCase()) && loginPassword === ADMIN_PASS) {
      setIsAuthenticated(true);
      setLoginError("");
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, "true");
      } catch {}
    } else {
      setLoginError("Invalid Admin ID or Password. Access Denied.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {}
  };

  // --- CRUD HANDLERS ---
  const openAddModal = (type: NonNullable<typeof modalType>) => {
    setModalType(type);
    setEditingId(null);
    if (type === "profile") {
      setFormState({ firstName: "", lastName: "", gender: "Bride", religion: "Hindu", stateCity: "New Delhi", mobileNumber: "", email: "", profession: "", screeningStatus: "Approved" });
    } else if (type === "vendor") {
      setFormState({ registrationType: "Business / Company", orgName: "", fullName: "", phone: "", email: "", city: "New Delhi", serviceLocations: "Delhi NCR", mainServices: "", priceRange: "", status: "Verified Vendor", sociallyResponsible: false });
    } else if (type === "directory") {
      setFormState({ name: "", category: "Venue", city: "New Delhi", priceRange: "₹1,00,000 – ₹5,00,000", phone: "", featured: true });
    } else if (type === "event") {
      setFormState({ title: "", city: "Delhi NCR", venue: "", date: "", time: "11:00 AM – 4:00 PM", fee: 3000, soldOut: false });
    } else if (type === "payment") {
      setFormState({ planName: "GOLD (3 Months)", amount: 5000, payerName: "", payerPhone: "", utr: "", status: "Confirmed" });
    } else if (type === "donation") {
      setFormState({ donorName: "", donorPhone: "", amount: 5100, utr: "", status: "Verified" });
    } else if (type === "article") {
      setFormState({ category: "First Date Diaries", title: "", subtitle: "", status: "Published" });
    }
  };

  const openEditModal = (type: NonNullable<typeof modalType>, item: any, idKey: string) => {
    setModalType(type);
    setEditingId(item[idKey]);
    setFormState({ ...item });
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalType) return;

    if (modalType === "profile") {
      if (editingId) {
        const next = profiles.map((p) => (p.profileId === editingId ? { ...p, ...formState } : p));
        setProfiles(next);
        persist("aashirwaad_all_profiles", next);
        void patchMatrimonyApi(`/admin/profiles/${editingId}`, {
          firstName: formState.firstName,
          lastName: formState.lastName,
          city: formState.stateCity,
          religion: formState.religion,
          verificationStatus: formState.screeningStatus,
        }, { "x-admin-key": ADMIN_PASS });
        showToast("Candidate profile updated.");
      } else {
        const newId = `AW-${Math.floor(10000 + Math.random() * 90000)}`;
        const rec = { profileId: newId, ...formState, createdAt: new Date().toLocaleString("en-IN") };
        const next = [rec, ...profiles];
        setProfiles(next);
        persist("aashirwaad_all_profiles", next);
        void postMatrimonyApi("/profiles", {
          firstName: formState.firstName,
          lastName: formState.lastName,
          gender: formState.gender,
          religion: formState.religion,
          city: formState.stateCity,
          mobile: formState.mobileNumber,
          email: formState.email,
          occupation: formState.profession,
        });
        showToast(`Candidate ${newId} added.`);
      }
    } else if (modalType === "vendor") {
      if (editingId) {
        const next = vendors.map((v) => (v.id === editingId ? { ...v, ...formState } : v));
        setVendors(next);
        persist("aashirwaad_partner_registrations", next);
        void patchMatrimonyApi(`/admin/inquiries/${formState.inquiryCode || editingId}`, { status: formState.status }, { "x-admin-key": ADMIN_PASS });
        showToast("Vendor updated.");
      } else {
        const newId = `AW-VND-${Math.floor(100000 + Math.random() * 900000)}`;
        const rec = { id: newId, ...formState, createdAt: new Date().toLocaleString("en-IN") };
        const next = [rec, ...vendors];
        setVendors(next);
        persist("aashirwaad_partner_registrations", next);
        void postMatrimonyApi("/inquiries", {
          inquiryType: "Vendor Partnership & Registration",
          fullName: formState.fullName || formState.orgName,
          phone: formState.phone,
          email: formState.email,
          city: formState.city,
          details: rec,
        });
        showToast(`Vendor ${newId} added.`);
      }
    } else if (modalType === "directory") {
      if (editingId) {
        const next = directoryListings.map((d) => (d.id === editingId ? { ...d, ...formState } : d));
        setDirectoryListings(next);
        persist("aashirwaad_admin_directory", next);
        showToast("Directory listing updated.");
      } else {
        const rec = { id: `DIR-${Date.now()}`, ...formState };
        const next = [rec, ...directoryListings];
        setDirectoryListings(next);
        persist("aashirwaad_admin_directory", next);
        showToast("Directory listing added.");
      }
    } else if (modalType === "event") {
      if (editingId) {
        const next = events.map((ev) => (ev.id === editingId ? { ...ev, ...formState, fee: Number(formState.fee) } : ev));
        setEvents(next);
        persist("aashirwaad_admin_events", next);
        showToast("Event updated.");
      } else {
        const rec = { id: `EVT-${Date.now()}`, ...formState, fee: Number(formState.fee) };
        const next = [rec, ...events];
        setEvents(next);
        persist("aashirwaad_admin_events", next);
        showToast("Matchmaking event added.");
      }
    } else if (modalType === "payment") {
      if (editingId) {
        const next = payments.map((p) => (p.paymentId === editingId ? { ...p, ...formState, amount: Number(formState.amount) } : p));
        setPayments(next);
        persist("aashirwaad_plan_payments", next);
        void patchMatrimonyApi(`/admin/payments/${editingId}`, { status: formState.status }, { "x-admin-key": ADMIN_PASS });
        showToast("Payment updated.");
      } else {
        const pid = `AW-PAY-${Math.floor(100000 + Math.random() * 900000)}`;
        const rec = { paymentId: pid, ...formState, amount: Number(formState.amount), paidAt: new Date().toLocaleString("en-IN") };
        const next = [rec, ...payments];
        setPayments(next);
        persist("aashirwaad_plan_payments", next);
        showToast(`Payment ${pid} recorded.`);
      }
    } else if (modalType === "donation") {
      if (editingId) {
        const next = donations.map((d) => (d.receiptId === editingId ? { ...d, ...formState, amount: Number(formState.amount) } : d));
        setDonations(next);
        persist("aashirwaad_donations", next);
        showToast("Donation updated.");
      } else {
        const did = `AW-DON-${Math.floor(100000 + Math.random() * 900000)}`;
        const rec = { receiptId: did, ...formState, amount: Number(formState.amount), donatedAt: new Date().toLocaleString("en-IN") };
        const next = [rec, ...donations];
        setDonations(next);
        persist("aashirwaad_donations", next);
        showToast(`Donation ${did} recorded.`);
      }
    } else if (modalType === "article") {
      if (editingId) {
        const next = articles.map((a) => (a.id === editingId ? { ...a, ...formState } : a));
        setArticles(next);
        persist("aashirwaad_admin_articles", next);
        showToast("Article updated.");
      } else {
        const rec = { id: `ART-${Date.now()}`, ...formState };
        const next = [rec, ...articles];
        setArticles(next);
        persist("aashirwaad_admin_articles", next);
        showToast("Article published.");
      }
    }

    setModalType(null);
    setEditingId(null);
  };

  // Delete Handlers
  const deleteProfile = (id: string) => {
    const next = profiles.filter((p) => p.profileId !== id);
    setProfiles(next);
    persist("aashirwaad_all_profiles", next);
    void deleteMatrimonyApi(`/admin/profiles/${id}`, { "x-admin-key": ADMIN_PASS });
    showToast(`Profile ${id} deleted.`);
  };

  const deleteVendor = (v: any) => {
    const next = vendors.filter((x) => x.id !== v.id);
    setVendors(next);
    persist("aashirwaad_partner_registrations", next);
    void deleteMatrimonyApi(`/admin/inquiries/${v.inquiryCode || v.id}`, { "x-admin-key": ADMIN_PASS });
    showToast(`Vendor ${v.id} deleted.`);
  };

  const deleteDirectory = (id: string) => {
    const next = directoryListings.filter((d) => d.id !== id);
    setDirectoryListings(next);
    persist("aashirwaad_admin_directory", next);
    showToast("Directory listing deleted.");
  };

  const deleteEvent = (id: string) => {
    const next = events.filter((e) => e.id !== id);
    setEvents(next);
    persist("aashirwaad_admin_events", next);
    showToast("Event deleted.");
  };

  const deletePayment = (id: string) => {
    const next = payments.filter((p) => p.paymentId !== id);
    setPayments(next);
    persist("aashirwaad_plan_payments", next);
    void deleteMatrimonyApi(`/admin/payments/${id}`, { "x-admin-key": ADMIN_PASS });
    showToast("Payment record deleted.");
  };

  const deleteDonation = (id: string) => {
    const next = donations.filter((d) => d.receiptId !== id);
    setDonations(next);
    persist("aashirwaad_donations", next);
    showToast("Donation deleted.");
  };

  const deleteQuery = (id: string) => {
    const next = queries.filter((q) => q.id !== id);
    setQueries(next);
    persist("aashirwaad_business_queries", next);
    void deleteMatrimonyApi(`/admin/inquiries/${id}`, { "x-admin-key": ADMIN_PASS });
    showToast("Query deleted.");
  };

  const deleteArticle = (id: string) => {
    const next = articles.filter((a) => a.id !== id);
    setArticles(next);
    persist("aashirwaad_admin_articles", next);
    showToast("Article deleted.");
  };

  const deleteReport = (id: string) => {
    const next = reports.filter((r) => r.id !== id);
    setReports(next);
    persist("aashirwaad_incident_reports", next);
    showToast("Report deleted.");
  };

  const deleteMessage = (id: string) => {
    const next = messages.filter((m) => m.id !== id);
    setMessages(next);
    persist("aashirwaad_admin_messages", next);
    showToast("Message deleted.");
  };

  // CSV Export helper
  const exportCsv = (rows: any[], filename: string) => {
    if (!rows.length) {
      showToast("No records to export.");
      return;
    }
    const keys = Object.keys(rows[0]).filter((k) => typeof rows[0][k] !== "object");
    const csv = [
      keys.join(","),
      ...rows.map((r) =>
        keys.map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filename}.csv`);
  };

  const q = searchQuery.trim().toLowerCase();
  const filteredProfiles = useMemo(
    () =>
      profiles.filter((p) => {
        const matchQ = !q || JSON.stringify(p).toLowerCase().includes(q);
        const matchS = statusFilter === "All" || (p.screeningStatus || "Under Screening") === statusFilter;
        return matchQ && matchS;
      }),
    [profiles, q, statusFilter]
  );

  const filteredVendors = useMemo(
    () =>
      vendors.filter((v) => {
        const matchQ = !q || JSON.stringify(v).toLowerCase().includes(q);
        const matchS = statusFilter === "All" || (v.status || "Pending Review") === statusFilter;
        return matchQ && matchS;
      }),
    [vendors, q, statusFilter]
  );

  const filteredQueries = useMemo(
    () => queries.filter((item) => !q || JSON.stringify(item).toLowerCase().includes(q)),
    [queries, q]
  );

  const totalRevenue = useMemo(
    () =>
      payments.reduce((acc, p) => acc + (Number(p.amount) || 0), 0) +
      donations.reduce((acc, d) => acc + (Number(d.amount) || 0), 0),
    [payments, donations]
  );

  const navItems: { id: SectionId; label: string; icon: any; count?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "profiles", label: "Candidates", icon: Users, count: profiles.length },
    { id: "vendors", label: "Vendors & Partners", icon: Store, count: vendors.length },
    { id: "directory", label: "Wedding Directory", icon: Building2, count: directoryListings.length },
    { id: "events", label: "Matchmaking Events", icon: Calendar, count: events.length },
    { id: "payments", label: "Payments", icon: CreditCard, count: payments.length },
    { id: "donations", label: "Donations", icon: HeartHandshake, count: donations.length },
    { id: "queries", label: "Queries & Support", icon: HelpCircle, count: queries.length },
    { id: "magazine", label: "Editor's Specials", icon: BookOpen, count: articles.length },
    { id: "moderation", label: "Moderation & Safety", icon: ShieldAlert, count: messages.length + reports.length },
  ];

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-[85vh] bg-[#FFFDF9] text-[#2B1B17] flex items-center justify-center px-4 py-12 font-sans">
        <div className="w-full max-w-md bg-white border border-[#E8D7C3] rounded-3xl p-7 sm:p-8 shadow-2xl space-y-6">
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
              Restricted exclusively to Aashirwaad Matrimony administrators. General public access is not permitted.
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1">Admin ID / Email *</label>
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
              <label className="block text-xs font-bold mb-1">Admin Password *</label>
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
              Sign In to Admin Control Room
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F3EE] text-[#2B1B17] font-sans flex relative">
      {/* LEFT SIDEBAR (Desktop Fixed + Mobile Drawer) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-[#2A0914] text-white flex flex-col justify-between shadow-2xl transition-transform duration-200 shrink-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full overflow-y-auto">
          {/* Sidebar Brand */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#F5D68E]" />
                <span className="font-cinzel font-extrabold text-sm tracking-wide text-[#F5D68E]">
                  ADMIN CONTROL ROOM
                </span>
              </div>
              <p className="text-[10px] text-white/60 mt-1">
                Aashirwaad Matrimony • {backendSynced ? "Live DB Connected" : "Local Mode"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Nav Links */}
          <nav className="p-3 space-y-1 flex-1">
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSection(item.id);
                    setSearchQuery("");
                    setStatusFilter("All");
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-[#8B1E3F] text-white shadow-md border border-[#F5D68E]/30"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <item.icon className={`w-4 h-4 ${active ? "text-[#F5D68E]" : "text-white/60"}`} />
                    <span>{item.label}</span>
                  </span>
                  {item.count !== undefined && (
                    <span
                      className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                        active ? "bg-[#C59B27] text-[#2B1B17]" : "bg-white/10 text-white/80"
                      }`}
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          <div className="p-4 border-t border-white/10 space-y-2">
            <button
              type="button"
              onClick={() => void loadAll()}
              className="w-full flex items-center justify-center gap-2 bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold py-2 rounded-xl text-xs cursor-pointer transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Sync Live Database</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-red-600/80 text-white font-bold py-2 rounded-xl text-xs cursor-pointer transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 bg-white border-b border-[#E8D7C3] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg bg-[#F9F2E8] text-[#8B1E3F] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-cinzel text-lg sm:text-xl font-extrabold text-[#8B1E3F]">
                {navItems.find((n) => n.id === section)?.label}
              </h1>
              <p className="text-[11px] text-[#7A5E54]">
                Complete Website Management — Add, Edit, Approve &amp; Delete
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {section !== "dashboard" && (
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#7A5E54] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search records..."
                  className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F] w-44 sm:w-56"
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => void loadAll()}
              className="inline-flex items-center gap-1.5 bg-[#F9F2E8] hover:bg-[#8B1E3F] text-[#8B1E3F] hover:text-white border border-[#E2CEB8] font-bold px-3 py-1.5 rounded-xl text-xs cursor-pointer transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </header>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 bg-[#2A0914] text-[#F5D68E] border border-[#C59B27] px-4 py-2.5 rounded-xl shadow-2xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* CONTENT BODY */}
        <main className="p-4 sm:p-6 lg:p-8 space-y-6">
          {/* 1. DASHBOARD OVERVIEW */}
          {section === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { label: "Candidates", val: profiles.length, target: "profiles" as SectionId, icon: Users },
                  { label: "Vendors & Artists", val: vendors.length, target: "vendors" as SectionId, icon: Store },
                  { label: "Directory Listings", val: directoryListings.length, target: "directory" as SectionId, icon: Building2 },
                  { label: "Scheduled Events", val: events.length, target: "events" as SectionId, icon: Calendar },
                  { label: "Total Revenue", val: `₹${totalRevenue.toLocaleString("en-IN")}`, target: "payments" as SectionId, icon: CreditCard },
                  { label: "Queries & Support", val: queries.length, target: "queries" as SectionId, icon: HelpCircle },
                  { label: "Donations", val: donations.length, target: "donations" as SectionId, icon: HeartHandshake },
                  { label: "Editor's Specials", val: articles.length, target: "magazine" as SectionId, icon: BookOpen },
                  { label: "Messages Queue", val: messages.length, target: "moderation" as SectionId, icon: ShieldAlert },
                  { label: "Safety Reports", val: reports.length, target: "moderation" as SectionId, icon: ShieldAlert },
                ].map((k) => (
                  <button
                    key={k.label}
                    type="button"
                    onClick={() => setSection(k.target)}
                    className="bg-white border border-[#E8D7C3] hover:border-[#8B1E3F] rounded-2xl p-4 text-left shadow-2xs hover:shadow-md transition cursor-pointer"
                  >
                    <k.icon className="w-4 h-4 text-[#8B1E3F] mb-2" />
                    <div className="text-2xl font-black text-[#8B1E3F]">{k.val}</div>
                    <div className="text-[11px] font-bold text-[#5C433B] mt-0.5">{k.label}</div>
                  </button>
                ))}
              </div>

              {/* Quick Actions Panel */}
              <div className="bg-white border border-[#E8D7C3] rounded-2xl p-6 space-y-4 shadow-2xs">
                <h2 className="font-cinzel text-base font-extrabold text-[#8B1E3F]">Quick Actions — Add &amp; Manage Website Data</h2>
                <div className="flex flex-wrap gap-2.5">
                  <button type="button" onClick={() => openAddModal("profile")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Add Candidate
                  </button>
                  <button type="button" onClick={() => openAddModal("vendor")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Add Vendor
                  </button>
                  <button type="button" onClick={() => openAddModal("directory")} className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Add Directory Venue
                  </button>
                  <button type="button" onClick={() => openAddModal("event")} className="bg-[#C59B27] hover:bg-[#B2891E] text-[#2B1B17] font-extrabold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Add Matchmaking Event
                  </button>
                  <button type="button" onClick={() => openAddModal("article")} className="bg-white border border-[#8B1E3F] text-[#8B1E3F] font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Publish Editor&apos;s Special
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* 2. CANDIDATE PROFILES (FULL CRUD) */}
          {section === "profiles" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-1.5 text-xs font-bold text-[#2B1B17]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Under Screening">Under Screening</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => exportCsv(profiles, "aashirwaad-candidates")} className="bg-[#F9F2E8] border border-[#E2CEB8] text-[#8B1E3F] font-bold px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Download className="w-3.5 h-3.5" /> Export CSV
                  </button>
                  <button type="button" onClick={() => openAddModal("profile")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Add Candidate
                  </button>
                </div>
              </div>

              {filteredProfiles.length === 0 ? (
                <p className="text-xs text-[#7A5E54] py-6 text-center">No candidate profiles found. Click &ldquo;+ Add Candidate&rdquo; or register on /register.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-[#F9F2E8] text-[#8B1E3F] uppercase text-[10px]">
                        <th className="p-3 rounded-l-xl">Profile ID</th>
                        <th className="p-3">Candidate Name</th>
                        <th className="p-3">Gender / Religion</th>
                        <th className="p-3">City &amp; Mobile</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 rounded-r-xl text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0E4D6]">
                      {filteredProfiles.map((p) => (
                        <tr key={p.profileId} className="hover:bg-[#FFFDF9]">
                          <td className="p-3 font-mono font-bold text-[#8B1E3F]">{p.profileId}</td>
                          <td className="p-3 font-bold text-[#2B1B17]">{p.firstName} {p.lastName}</td>
                          <td className="p-3 text-[#5C433B]">{p.gender} • {p.religion}</td>
                          <td className="p-3 text-[#5C433B]">{p.stateCity} • {p.mobileNumber || "—"}</td>
                          <td className="p-3">
                            <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${p.screeningStatus === "Approved" ? "bg-emerald-100 text-emerald-900" : p.screeningStatus === "Rejected" ? "bg-red-100 text-red-900" : "bg-amber-100 text-amber-900"}`}>
                              {p.screeningStatus || "Under Screening"}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => {
                                const next = profiles.map((x) => (x.profileId === p.profileId ? { ...x, screeningStatus: "Approved" } : x));
                                setProfiles(next);
                                persist("aashirwaad_all_profiles", next);
                                void patchMatrimonyApi(`/admin/profiles/${p.profileId}`, { verificationStatus: "Approved" }, { "x-admin-key": ADMIN_PASS });
                                showToast("Profile approved.");
                              }}
                              className="bg-emerald-700 text-white px-2.5 py-1 rounded-lg font-bold cursor-pointer"
                            >
                              Approve
                            </button>
                            <button type="button" onClick={() => openEditModal("profile", p, "profileId")} className="bg-[#F9F2E8] text-[#8B1E3F] p-1.5 rounded-lg inline-flex cursor-pointer" title="Edit">
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button type="button" onClick={() => deleteProfile(p.profileId)} className="bg-red-50 text-red-700 p-1.5 rounded-lg inline-flex cursor-pointer" title="Delete">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* 3. VENDORS & BUSINESS PARTNERS (FULL CRUD) */}
          {section === "vendors" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-1.5 text-xs font-bold text-[#2B1B17]"
                >
                  <option value="All">All Statuses</option>
                  <option value="Pending Review">Pending Review</option>
                  <option value="Verified Vendor">Verified Vendor</option>
                  <option value="Rejected">Rejected</option>
                </select>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => exportCsv(vendors, "aashirwaad-vendors")} className="bg-[#F9F2E8] border border-[#E2CEB8] text-[#8B1E3F] font-bold px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Download className="w-3.5 h-3.5" /> Export CSV
                  </button>
                  <button type="button" onClick={() => openAddModal("vendor")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                    <Plus className="w-3.5 h-3.5" /> Add Vendor
                  </button>
                </div>
              </div>

              {filteredVendors.length === 0 ? (
                <p className="text-xs text-[#7A5E54] py-6 text-center">No vendors found. Submit a test form on /partner-register or click &ldquo;+ Add Vendor&rdquo;.</p>
              ) : (
                <div className="space-y-3">
                  {filteredVendors.map((v) => (
                    <div key={v.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 space-y-2.5 text-xs">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono font-extrabold text-[#8B1E3F]">{v.id}</span>
                            <span className="bg-[#F9F2E8] border border-[#E2CEB8] px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                              {v.registrationType || "Business / Company"}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${v.status === "Verified Vendor" ? "bg-emerald-100 text-emerald-900" : v.status === "Rejected" ? "bg-red-100 text-red-900" : "bg-amber-100 text-amber-900"}`}>
                              {v.status || "Pending Review"}
                            </span>
                            {v.sociallyResponsible && (
                              <span className="bg-[#8B1E3F] text-[#F5D68E] px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                                Socially Responsible Partner
                              </span>
                            )}
                          </div>
                          <div className="text-sm font-bold text-[#2B1B17]">
                            {v.orgName || v.fullName} <span className="text-xs font-normal text-[#5C433B]">({v.fullName})</span>
                          </div>
                          <div className="text-[#5C433B]">
                            {v.phone} • {v.email || "—"} • {v.city} {v.travelWillingness ? `• Travel: ${v.travelWillingness}` : ""}
                          </div>
                          <div className="text-[#5C433B]">
                            Services: <strong>{v.mainServices || v.detail || "—"}</strong> {v.priceRange ? `• Price: ${v.priceRange}` : ""}
                          </div>
                          {v.portfolioLinks?.instagramUrl && (
                            <a href={v.portfolioLinks.instagramUrl} target="_blank" rel="noreferrer" className="text-[#8B1E3F] font-bold inline-flex items-center gap-1 hover:underline mr-3">
                              Instagram <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              const next = vendors.map((x) => (x.id === v.id ? { ...x, status: "Verified Vendor" } : x));
                              setVendors(next);
                              persist("aashirwaad_partner_registrations", next);
                              void patchMatrimonyApi(`/admin/inquiries/${v.inquiryCode || v.id}`, { status: "Verified Vendor" }, { "x-admin-key": ADMIN_PASS });
                              showToast("Vendor verified.");
                            }}
                            className="bg-emerald-700 text-white font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                          >
                            Verify
                          </button>
                          <button type="button" onClick={() => openEditModal("vendor", v, "id")} className="bg-[#F9F2E8] text-[#8B1E3F] p-1.5 rounded-lg cursor-pointer" title="Edit">
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button type="button" onClick={() => deleteVendor(v)} className="bg-red-50 text-red-700 p-1.5 rounded-lg cursor-pointer" title="Delete">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      {v.portfolioPhotos?.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {v.portfolioPhotos.map((src: string, idx: number) => (
                            <img key={idx} src={src} alt="Portfolio" className="w-16 h-14 object-cover rounded-lg border border-[#E8D7C3]" />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. WEDDING MANAGEMENT DIRECTORY (FULL CRUD) */}
          {section === "directory" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#5C433B]">Add, edit, feature, or delete Wedding Management Directory venues &amp; service listings.</p>
                <button type="button" onClick={() => openAddModal("directory")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Plus className="w-3.5 h-3.5" /> Add Listing
                </button>
              </div>
              {directoryListings.length === 0 ? (
                <p className="text-xs text-[#7A5E54] py-6 text-center">No custom directory listings yet. Click &ldquo;+ Add Listing&rdquo; to publish a venue or vendor.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {directoryListings.map((d) => (
                    <div key={d.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex justify-between items-start gap-3 text-xs">
                      <div className="space-y-1">
                        <span className="text-[10px] font-extrabold uppercase text-[#8B1E3F] bg-[#F9F2E8] px-2 py-0.5 rounded-full">{d.category}</span>
                        <div className="text-sm font-bold text-[#2B1B17]">{d.name}</div>
                        <div className="text-[#5C433B]">{d.city} • {d.priceRange} • {d.phone}</div>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => openEditModal("directory", d, "id")} className="bg-[#F9F2E8] text-[#8B1E3F] p-1.5 rounded-lg cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => deleteDirectory(d.id)} className="bg-red-50 text-red-700 p-1.5 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 5. MATCHMAKING EVENTS (FULL CRUD + TOGGLE SOLD OUT) */}
          {section === "events" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#5C433B]">Manage Matchmaking Meetups — update per-guest fees, venues, dates, or toggle Open / SOLD OUT.</p>
                <button type="button" onClick={() => openAddModal("event")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Plus className="w-3.5 h-3.5" /> Add Event
                </button>
              </div>
              <div className="space-y-3">
                {events.map((ev) => (
                  <div key={ev.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-[#2B1B17]">{ev.title}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${ev.soldOut ? "bg-red-100 text-red-800" : "bg-emerald-100 text-emerald-900"}`}>
                          {ev.soldOut ? "SOLD OUT" : "OPEN"}
                        </span>
                      </div>
                      <div className="text-[#5C433B]">{ev.date} ({ev.time}) • {ev.venue} • <strong className="text-[#8B1E3F]">₹{Number(ev.fee).toLocaleString("en-IN")} / guest</strong></div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          const next = events.map((x) => (x.id === ev.id ? { ...x, soldOut: !x.soldOut } : x));
                          setEvents(next);
                          persist("aashirwaad_admin_events", next);
                          showToast(`Event marked ${!ev.soldOut ? "SOLD OUT" : "OPEN"}.`);
                        }}
                        className="bg-[#F9F2E8] border border-[#E2CEB8] text-[#8B1E3F] font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                      >
                        {ev.soldOut ? "Mark Open" : "Mark Sold Out"}
                      </button>
                      <button type="button" onClick={() => openEditModal("event", ev, "id")} className="bg-[#F9F2E8] text-[#8B1E3F] p-1.5 rounded-lg cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                      <button type="button" onClick={() => deleteEvent(ev.id)} className="bg-red-50 text-red-700 p-1.5 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. PAYMENTS (FULL CRUD + SCREENSHOT VIEWER) */}
          {section === "payments" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex justify-between items-center flex-wrap gap-2">
                <button type="button" onClick={() => exportCsv(payments, "aashirwaad-payments")} className="bg-[#F9F2E8] border border-[#E2CEB8] text-[#8B1E3F] font-bold px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
                <button type="button" onClick={() => openAddModal("payment")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Plus className="w-3.5 h-3.5" /> Record Manual Payment
                </button>
              </div>
              {payments.length === 0 ? (
                <p className="text-xs text-[#7A5E54] py-6 text-center">No UPI payments recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {payments.map((p) => (
                    <div key={p.paymentId} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col sm:flex-row justify-between gap-3 text-xs">
                      <div className="space-y-1">
                        <div className="font-bold text-[#8B1E3F]">{p.paymentId} • {p.planName} — ₹{Number(p.amount).toLocaleString("en-IN")}</div>
                        <div>{p.payerName} • {p.payerPhone} • UTR: <span className="font-mono font-bold">{p.utr}</span></div>
                        <div className="text-[#7A5E54]">Status: <strong>{p.status}</strong> • {p.paidAt}</div>
                        {p.paymentScreenshot && p.paymentScreenshot.startsWith("data:image") && (
                          <img src={p.paymentScreenshot} alt="Payment Proof" className="mt-2 w-24 h-20 object-cover rounded-lg border border-[#E8D7C3]" />
                        )}
                      </div>
                      <div className="flex items-start gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const next = payments.map((x) => (x.paymentId === p.paymentId ? { ...x, status: "Confirmed" } : x));
                            setPayments(next);
                            persist("aashirwaad_plan_payments", next);
                            void patchMatrimonyApi(`/admin/payments/${p.paymentId}`, { status: "Confirmed" }, { "x-admin-key": ADMIN_PASS });
                            showToast("Payment confirmed.");
                          }}
                          className="bg-emerald-700 text-white font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                        >
                          Confirm
                        </button>
                        <button type="button" onClick={() => openEditModal("payment", p, "paymentId")} className="bg-[#F9F2E8] text-[#8B1E3F] p-1.5 rounded-lg cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => deletePayment(p.paymentId)} className="bg-red-50 text-red-700 p-1.5 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 7. DONATIONS (FULL CRUD) */}
          {section === "donations" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#5C433B]">Manage Donate for a Cause / Community Wedding contributions.</p>
                <button type="button" onClick={() => openAddModal("donation")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Plus className="w-3.5 h-3.5" /> Add Offline Donation
                </button>
              </div>
              {donations.length === 0 ? (
                <p className="text-xs text-[#7A5E54] py-6 text-center">No donations recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {donations.map((d) => (
                    <div key={d.receiptId} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex justify-between items-center gap-3 text-xs">
                      <div>
                        <div className="font-bold text-[#8B1E3F]">{d.receiptId} • ₹{Number(d.amount).toLocaleString("en-IN")}</div>
                        <div>{d.donorName} • {d.donorPhone} • UTR: <span className="font-mono">{d.utr}</span></div>
                      </div>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => openEditModal("donation", d, "receiptId")} className="bg-[#F9F2E8] text-[#8B1E3F] p-1.5 rounded-lg cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                        <button type="button" onClick={() => deleteDonation(d.receiptId)} className="bg-red-50 text-red-700 p-1.5 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 8. QUERIES & SUPPORT */}
          {section === "queries" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#5C433B]">Business, Matchmaking, AstroConnect, Counselling &amp; Refund Requests.</p>
                <button type="button" onClick={() => exportCsv(queries, "aashirwaad-queries")} className="bg-[#F9F2E8] border border-[#E2CEB8] text-[#8B1E3F] font-bold px-3.5 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Download className="w-3.5 h-3.5" /> Export CSV
                </button>
              </div>
              {filteredQueries.length === 0 ? (
                <p className="text-xs text-[#7A5E54] py-6 text-center">No queries submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {filteredQueries.map((item) => (
                    <div key={item.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex flex-col sm:flex-row justify-between gap-3 text-xs">
                      <div className="space-y-1">
                        <div className="font-bold text-[#8B1E3F]">{item.id} • {item.type || item.service || item.category} • [{item.status || "New"}]</div>
                        <div><strong>{item.name}</strong> • {item.phone} • {item.city || "—"}</div>
                        <div className="text-[#5C433B]">{item.message}</div>
                      </div>
                      <div className="flex items-start gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            const next = queries.map((x) => (x.id === item.id ? { ...x, status: "Resolved" } : x));
                            setQueries(next);
                            persist("aashirwaad_business_queries", next);
                            void patchMatrimonyApi(`/admin/inquiries/${item.id}`, { status: "Resolved" }, { "x-admin-key": ADMIN_PASS });
                            showToast("Query marked resolved.");
                          }}
                          className="bg-emerald-700 text-white font-bold px-2.5 py-1.5 rounded-lg cursor-pointer"
                        >
                          Resolve
                        </button>
                        <button type="button" onClick={() => deleteQuery(item.id)} className="bg-red-50 text-red-700 p-1.5 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 9. EDITOR'S SPECIALS / MAGAZINE CMS */}
          {section === "magazine" && (
            <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 sm:p-6 space-y-4 shadow-2xs">
              <div className="flex justify-between items-center">
                <p className="text-xs text-[#5C433B]">Manage Editor&apos;s Specials magazine articles — publish, edit, or delete stories.</p>
                <button type="button" onClick={() => openAddModal("article")} className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-4 py-2 rounded-xl text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Plus className="w-3.5 h-3.5" /> Publish Article
                </button>
              </div>
              <div className="space-y-3">
                {articles.map((art) => (
                  <div key={art.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-4 flex justify-between items-start gap-3 text-xs">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold uppercase text-[#8B1E3F] bg-[#F9F2E8] px-2.5 py-0.5 rounded-full">{art.category}</span>
                      <div className="text-sm font-bold text-[#2B1B17]">{art.title}</div>
                      <div className="text-[#5C433B]">{art.subtitle}</div>
                    </div>
                    <div className="flex gap-1.5 shrink-0">
                      <button type="button" onClick={() => openEditModal("article", art, "id")} className="bg-[#F9F2E8] text-[#8B1E3F] p-1.5 rounded-lg cursor-pointer"><Pencil className="w-3.5 h-3.5" /></button>
                      <button type="button" onClick={() => deleteArticle(art.id)} className="bg-red-50 text-red-700 p-1.5 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. MODERATION, SHORTLISTS & SAFETY REPORTS */}
          {section === "moderation" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 space-y-3 shadow-2xs">
                <h2 className="font-cinzel text-base font-extrabold text-[#8B1E3F]">Message Centre Queue ({messages.length})</h2>
                {messages.length === 0 ? (
                  <p className="text-xs text-[#7A5E54]">No messages awaiting moderation.</p>
                ) : (
                  messages.map((m) => (
                    <div key={m.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3 text-xs flex justify-between gap-2">
                      <div>
                        <div className="font-bold text-[#8B1E3F]">To {m.toCode} • [{m.adminStatus}]</div>
                        <p className="mt-0.5">{m.text}</p>
                      </div>
                      <div className="flex gap-1 shrink-0 items-start">
                        <button type="button" onClick={() => { const next = messages.map((x) => (x.id === m.id ? { ...x, adminStatus: "Approved" } : x)); setMessages(next); persist("aashirwaad_admin_messages", next); showToast("Message approved."); }} className="bg-emerald-700 text-white px-2 py-1 rounded-lg font-bold cursor-pointer">Approve</button>
                        <button type="button" onClick={() => deleteMessage(m.id)} className="bg-red-50 text-red-700 p-1 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="bg-white border border-[#E8D7C3] rounded-2xl p-5 space-y-3 shadow-2xs">
                <h2 className="font-cinzel text-base font-extrabold text-[#8B1E3F]">Reported Profiles &amp; Incidents ({reports.length})</h2>
                {reports.length === 0 ? (
                  <p className="text-xs text-[#7A5E54]">No safety reports filed.</p>
                ) : (
                  reports.map((r) => (
                    <div key={r.id} className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3 text-xs flex justify-between gap-2">
                      <div>
                        <div className="font-bold text-[#8B1E3F]">{r.id} • Target: {r.profileCode} • [{r.status}]</div>
                        <p className="text-[#5C433B] mt-0.5">{r.details}</p>
                      </div>
                      <div className="flex gap-1 shrink-0 items-start">
                        <button type="button" onClick={() => { const next = reports.map((x) => (x.id === r.id ? { ...x, status: "Resolved" } : x)); setReports(next); persist("aashirwaad_incident_reports", next); showToast("Report resolved."); }} className="bg-[#8B1E3F] text-white px-2 py-1 rounded-lg font-bold cursor-pointer">Resolve</button>
                        <button type="button" onClick={() => deleteReport(r.id)} className="bg-red-50 text-red-700 p-1 rounded-lg cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                  ))
                )}
                <div className="pt-3 border-t border-[#E8D7C3]">
                  <div className="text-xs font-bold text-[#8B1E3F] mb-1.5">Saved Shortlist IDs ({shortlistedIds.length})</div>
                  <div className="flex flex-wrap gap-1.5">
                    {shortlistedIds.length === 0 ? (
                      <span className="text-[11px] text-[#7A5E54]">None yet</span>
                    ) : (
                      shortlistedIds.map((id) => (
                        <span key={id} className="bg-[#F9F2E8] border border-[#C59B27]/40 text-[#8B1E3F] font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full">{id}</span>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* UNIVERSAL ADD / EDIT MODAL */}
      {modalType && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto" onClick={() => setModalType(null)}>
          <div className="bg-white border border-[#E8D7C3] rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 my-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#E8D7C3] pb-3">
              <h3 className="font-cinzel text-lg font-extrabold text-[#8B1E3F] capitalize">
                {editingId ? `Edit ${modalType}` : `Add New ${modalType}`}
              </h3>
              <button type="button" onClick={() => setModalType(null)} className="text-[#7A5E54] hover:text-[#8B1E3F] cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveModal} className="space-y-3 text-xs">
              {modalType === "profile" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <input required placeholder="First Name *" value={formState.firstName || ""} onChange={(e) => setFormState({ ...formState, firstName: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input required placeholder="Last Name *" value={formState.lastName || ""} onChange={(e) => setFormState({ ...formState, lastName: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <select value={formState.gender || "Bride"} onChange={(e) => setFormState({ ...formState, gender: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]">
                      <option value="Bride">Bride</option>
                      <option value="Groom">Groom</option>
                    </select>
                    <input placeholder="Religion" value={formState.religion || ""} onChange={(e) => setFormState({ ...formState, religion: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input placeholder="City / State" value={formState.stateCity || ""} onChange={(e) => setFormState({ ...formState, stateCity: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input required placeholder="Mobile Number *" value={formState.mobileNumber || ""} onChange={(e) => setFormState({ ...formState, mobileNumber: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  </div>
                  <select value={formState.screeningStatus || "Approved"} onChange={(e) => setFormState({ ...formState, screeningStatus: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]">
                    <option value="Under Screening">Under Screening</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </>
              )}

              {modalType === "vendor" && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <input required placeholder="Brand / Artist Name *" value={formState.orgName || ""} onChange={(e) => setFormState({ ...formState, orgName: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input required placeholder="Contact Person *" value={formState.fullName || ""} onChange={(e) => setFormState({ ...formState, fullName: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input required placeholder="Phone *" value={formState.phone || ""} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input placeholder="Email" value={formState.email || ""} onChange={(e) => setFormState({ ...formState, email: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input placeholder="City" value={formState.city || ""} onChange={(e) => setFormState({ ...formState, city: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                    <input placeholder="Starting Price / Range" value={formState.priceRange || ""} onChange={(e) => setFormState({ ...formState, priceRange: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  </div>
                  <input placeholder="Main Services Offered" value={formState.mainServices || ""} onChange={(e) => setFormState({ ...formState, mainServices: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <select value={formState.status || "Verified Vendor"} onChange={(e) => setFormState({ ...formState, status: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]">
                    <option value="Pending Review">Pending Review</option>
                    <option value="Verified Vendor">Verified Vendor</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </>
              )}

              {modalType === "directory" && (
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Venue / Listing Name *" value={formState.name || ""} onChange={(e) => setFormState({ ...formState, name: e.target.value })} className="col-span-2 bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="Category (e.g. Venue, Decor)" value={formState.category || ""} onChange={(e) => setFormState({ ...formState, category: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="City" value={formState.city || ""} onChange={(e) => setFormState({ ...formState, city: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input placeholder="Price Range" value={formState.priceRange || ""} onChange={(e) => setFormState({ ...formState, priceRange: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input placeholder="Contact Phone" value={formState.phone || ""} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                </div>
              )}

              {modalType === "event" && (
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Event Title *" value={formState.title || ""} onChange={(e) => setFormState({ ...formState, title: e.target.value })} className="col-span-2 bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="Venue *" value={formState.venue || ""} onChange={(e) => setFormState({ ...formState, venue: e.target.value })} className="col-span-2 bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="Date *" value={formState.date || ""} onChange={(e) => setFormState({ ...formState, date: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input placeholder="Time" value={formState.time || ""} onChange={(e) => setFormState({ ...formState, time: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input placeholder="City" value={formState.city || ""} onChange={(e) => setFormState({ ...formState, city: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required type="number" placeholder="Fee Per Guest (₹)" value={formState.fee || 3000} onChange={(e) => setFormState({ ...formState, fee: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                </div>
              )}

              {modalType === "payment" && (
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Plan Name *" value={formState.planName || ""} onChange={(e) => setFormState({ ...formState, planName: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required type="number" placeholder="Amount (₹) *" value={formState.amount || 0} onChange={(e) => setFormState({ ...formState, amount: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="Payer Name *" value={formState.payerName || ""} onChange={(e) => setFormState({ ...formState, payerName: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="Payer Phone *" value={formState.payerPhone || ""} onChange={(e) => setFormState({ ...formState, payerPhone: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="UPI UTR *" value={formState.utr || ""} onChange={(e) => setFormState({ ...formState, utr: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <select value={formState.status || "Confirmed"} onChange={(e) => setFormState({ ...formState, status: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]">
                    <option value="Pending Verification">Pending Verification</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              )}

              {modalType === "donation" && (
                <div className="grid grid-cols-2 gap-3">
                  <input required placeholder="Donor Name *" value={formState.donorName || ""} onChange={(e) => setFormState({ ...formState, donorName: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="Donor Phone *" value={formState.donorPhone || ""} onChange={(e) => setFormState({ ...formState, donorPhone: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required type="number" placeholder="Amount (₹) *" value={formState.amount || 0} onChange={(e) => setFormState({ ...formState, amount: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input placeholder="UTR / Receipt Ref" value={formState.utr || ""} onChange={(e) => setFormState({ ...formState, utr: e.target.value })} className="bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                </div>
              )}

              {modalType === "article" && (
                <div className="space-y-3">
                  <input required placeholder="Category (e.g. First Date Diaries)" value={formState.category || ""} onChange={(e) => setFormState({ ...formState, category: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <input required placeholder="Article Headline *" value={formState.title || ""} onChange={(e) => setFormState({ ...formState, title: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                  <textarea rows={3} placeholder="Subtitle / Summary" value={formState.subtitle || ""} onChange={(e) => setFormState({ ...formState, subtitle: e.target.value })} className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3 py-2 text-[#2B1B17]" />
                </div>
              )}

              <div className="flex justify-end gap-2 pt-3 border-t border-[#E8D7C3]">
                <button type="button" onClick={() => setModalType(null)} className="px-4 py-2 rounded-xl border border-[#DFCBB5] font-bold text-[#5C433B] cursor-pointer">
                  Cancel
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold cursor-pointer">
                  {editingId ? "Save Changes" : "Create Record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
