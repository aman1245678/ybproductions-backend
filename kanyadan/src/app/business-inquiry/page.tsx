"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Phone,
  Mail,
  MapPin,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Send,
  Calendar,
  Clock,
  Users,
  Building2,
  Lock,
} from "lucide-react";
import confetti from "canvas-confetti";
import UpiQrCard from "@/components/UpiQrCard";

interface ScheduledEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  city: string;
  fee: number;
  soldOut: boolean;
  audience: string;
}

interface GuestDetail {
  name: string;
  aadhaar: string;
}

const SCHEDULED_MEETUP_EVENTS: ScheduledEvent[] = [
  {
    id: "evt-delhi-jan",
    title: "Royal Family & Matchmaking Meetup — Delhi NCR",
    date: "Sunday, 18 January 2027",
    time: "11:00 AM – 4:00 PM",
    venue: "Luxury 5-Star Banquet Hall, Aerocity / South Delhi",
    city: "Delhi NCR",
    fee: 3000,
    soldOut: true,
    audience: "Screened Brides, Grooms & Parents (All Categories)",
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
    audience: "Professionals, Business Families & NRI Parents",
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
    audience: "Families from Punjab, Haryana, Himachal & Delhi NCR",
  },
];

function BusinessInquiryContent() {
  const searchParams = useSearchParams();
  const venueParam = searchParams.get("venue") || "";
  const locationParam = searchParams.get("location") || "";

  const [mode, setMode] = useState<"EVENT_MEETUP" | "BUSINESS_INQUIRY">(
    venueParam ? "BUSINESS_INQUIRY" : "EVENT_MEETUP"
  );
  const [selectedEvent, setSelectedEvent] = useState<ScheduledEvent>(
    SCHEDULED_MEETUP_EVENTS[0]
  );
  const [attendeeCount, setAttendeeCount] = useState<number>(1);
  const [guests, setGuests] = useState<GuestDetail[]>([{ name: "", aadhaar: "" }]);
  const [utr, setUtr] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    familyOrBusinessName: "",
    phone: "",
    email: "",
    city: "Delhi NCR",
    inquiryPurpose: venueParam
      ? `Directory Inquiry: ${venueParam}`
      : "Vendor / Business Partnership",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<any>(null);

  const totalEventFee = selectedEvent.fee * attendeeCount;

  const handleGuestCountChange = (count: number) => {
    setAttendeeCount(count);
    setGuests((prev) => {
      const next = [...prev];
      while (next.length < count) {
        next.push({ name: "", aadhaar: "" });
      }
      return next.slice(0, count);
    });
  };

  const updateGuest = (idx: number, field: keyof GuestDetail, value: string) => {
    setGuests((prev) =>
      prev.map((g, i) =>
        i === idx
          ? {
              ...g,
              [field]: field === "aadhaar" ? value.replace(/\D/g, "").slice(0, 12) : value,
            }
          : g
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === "EVENT_MEETUP" && selectedEvent.soldOut) return;
    setIsSubmitting(true);

    setTimeout(() => {
      const receipt = {
        inquiryId:
          mode === "EVENT_MEETUP"
            ? `AW-EVT-${Math.floor(100000 + Math.random() * 900000)}`
            : `AW-BIZ-${Math.floor(100000 + Math.random() * 900000)}`,
        mode,
        eventTitle: mode === "EVENT_MEETUP" ? selectedEvent.title : undefined,
        eventVenue: mode === "EVENT_MEETUP" ? selectedEvent.venue : undefined,
        eventDate: mode === "EVENT_MEETUP" ? selectedEvent.date : undefined,
        attendeeCount: mode === "EVENT_MEETUP" ? attendeeCount : undefined,
        guests: mode === "EVENT_MEETUP" ? guests : undefined,
        amountPaid: mode === "EVENT_MEETUP" ? totalEventFee : undefined,
        utr: mode === "EVENT_MEETUP" ? utr : undefined,
        ...formData,
        timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      };

      try {
        const stored = JSON.parse(
          localStorage.getItem("aashirwaad_business_inquiries") || "[]"
        );
        stored.unshift(receipt);
        localStorage.setItem(
          "aashirwaad_business_inquiries",
          JSON.stringify(stored)
        );
      } catch {}

      setSubmittedReceipt(receipt);
      setIsSubmitting(false);
      confetti({ particleCount: 110, spread: 70, origin: { y: 0.6 } });
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#7A5E54] mb-6">
          <Link href="/" className="hover:text-[#8B1E3F] transition">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#8B1E3F] font-semibold">
            Business &amp; Event Inquiry
          </span>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="hero-rise inline-flex items-center gap-2 bg-white border border-[#E2CEB8] text-[#8B1E3F] px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Matchmaking Events &amp; Business Desk</span>
          </div>
          <h1 className="hero-rise-block font-cinzel text-3xl sm:text-4xl font-extrabold text-[#2B1B17] tracking-tight">
            Scheduled Events &amp; Business Inquiry
          </h1>
          <p className="hero-rise-block text-[#5C433B] text-sm sm:text-base mt-2 max-w-2xl mx-auto">
            Explore our hosted face-to-face family matchmaking meetups (ticket pricing varies by city and venue arrangements per guest) or submit a business &amp; vendor partnership inquiry.
          </p>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          <button
            type="button"
            onClick={() => setMode("EVENT_MEETUP")}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer border ${
              mode === "EVENT_MEETUP"
                ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-md"
                : "bg-white text-[#2B1B17] border-[#DFCBB5] hover:border-[#8B1E3F]"
            }`}
          >
            Scheduled Matchmaking Events (Attend &amp; Pay)
          </button>
          <button
            type="button"
            onClick={() => setMode("BUSINESS_INQUIRY")}
            className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer border ${
              mode === "BUSINESS_INQUIRY"
                ? "bg-[#8B1E3F] text-white border-[#8B1E3F] shadow-md"
                : "bg-white text-[#2B1B17] border-[#DFCBB5] hover:border-[#8B1E3F]"
            }`}
          >
            Business &amp; Vendor Partnership Inquiry
          </button>
        </div>

        {submittedReceipt ? (
          /* Confirmation Receipt */
          <div className="hero-card-rise bg-white border border-[#8B1E3F]/35 rounded-3xl p-8 sm:p-10 shadow-xl max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-[#8B1E3F]/10 text-[#8B1E3F] rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <span className="inline-block bg-[#FFFDF9] text-[#8B1E3F] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-full border border-[#E2CEB8] mb-2">
              {submittedReceipt.mode === "EVENT_MEETUP"
                ? "Event Pass Registration Received"
                : "Business Inquiry Registered"}
            </span>
            <h2 className="text-2xl font-bold text-[#2B1B17]">
              Thank You, {submittedReceipt.fullName}!
            </h2>
            <p className="text-sm text-[#5C433B] mt-1.5 mb-6">
              Our desk has recorded your submission and will confirm on{" "}
              <strong>{submittedReceipt.phone}</strong> shortly.
            </p>

            <div className="bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-5 text-left text-xs sm:text-sm space-y-2.5 mb-6">
              <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                <span className="text-[#7A5E54]">Reference ID:</span>
                <span className="font-mono font-bold text-[#8B1E3F]">
                  {submittedReceipt.inquiryId}
                </span>
              </div>
              {submittedReceipt.eventTitle && (
                <>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2 gap-3">
                    <span className="text-[#7A5E54]">Selected Event:</span>
                    <span className="font-semibold text-[#2B1B17] text-right">
                      {submittedReceipt.eventTitle}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2 gap-3">
                    <span className="text-[#7A5E54]">Event Venue:</span>
                    <span className="font-semibold text-[#2B1B17] text-right">
                      {submittedReceipt.eventVenue}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                    <span className="text-[#7A5E54]">Event Date:</span>
                    <span className="font-semibold text-[#2B1B17]">
                      {submittedReceipt.eventDate}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                    <span className="text-[#7A5E54]">
                      Total Payable ({submittedReceipt.attendeeCount} Guest{submittedReceipt.attendeeCount > 1 ? "s" : ""}):
                    </span>
                    <span className="font-bold text-[#8B1E3F]">
                      ₹{submittedReceipt.amountPaid.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                    <span className="text-[#7A5E54]">UPI UTR / Ref:</span>
                    <span className="font-mono text-[#2B1B17]">
                      {submittedReceipt.utr}
                    </span>
                  </div>
                </>
              )}
              <div className="flex justify-between">
                <span className="text-[#7A5E54]">Submitted At:</span>
                <span className="text-[#5C433B]">
                  {submittedReceipt.timestamp}
                </span>
              </div>
            </div>

            <button
              onClick={() => setSubmittedReceipt(null)}
              className="smooth-btn bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold px-6 py-2.5 rounded-full text-xs cursor-pointer transition"
            >
              Submit Another Registration / Inquiry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Left 2 Cols */}
            <div className="lg:col-span-2 space-y-6">
              {mode === "EVENT_MEETUP" ? (
                <>
                  {/* Scheduled Events Selector Cards */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-sm font-bold uppercase tracking-wider text-[#8B1E3F]">
                        1. Scheduled Matchmaking Events
                      </h2>
                      <span className="text-[11px] font-semibold text-[#7A5E54]">
                        Ticket fee depends on city &amp; venue hosting cost
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-3.5">
                      {SCHEDULED_MEETUP_EVENTS.map((evt) => {
                        const isSelected = selectedEvent.id === evt.id;
                        return (
                          <button
                            key={evt.id}
                            type="button"
                            onClick={() => setSelectedEvent(evt)}
                            className={`text-left rounded-2xl p-5 border transition cursor-pointer ${
                              isSelected
                                ? "bg-[#F9F2E8] border-[#8B1E3F] ring-2 ring-[#C59B27]/40 shadow-md"
                                : "bg-white border-[#E8D7C3] hover:border-[#8B1E3F]/60"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#8B1E3F]/10 text-[#8B1E3F] border border-[#E2CEB8]">
                                    {evt.city}
                                  </span>
                                  {evt.soldOut && (
                                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-300">
                                      SOLD OUT
                                    </span>
                                  )}
                                </div>
                                <h3 className="text-base font-bold text-[#2B1B17] mt-2">
                                  {evt.title}
                                </h3>
                              </div>
                              <div className="text-left sm:text-right shrink-0">
                                <div className="font-cinzel text-xl font-black text-[#8B1E3F]">
                                  ₹{evt.fee.toLocaleString("en-IN")}
                                </div>
                                <div className="text-[10px] text-[#7A5E54] font-semibold">
                                  per guest
                                </div>
                              </div>
                            </div>

                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#5C433B]">
                              <div className="flex items-center gap-1.5">
                                <Calendar className="w-3.5 h-3.5 text-[#8B1E3F] shrink-0" />
                                <span>{evt.date}</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5 text-[#8B1E3F] shrink-0" />
                                <span>{evt.time}</span>
                              </div>
                              <div className="flex items-center gap-1.5 sm:col-span-2">
                                <MapPin className="w-3.5 h-3.5 text-[#8B1E3F] shrink-0" />
                                <span>{evt.venue}</span>
                              </div>
                              <div className="flex items-center gap-1.5 sm:col-span-2 text-[#7A5E54]">
                                <Users className="w-3.5 h-3.5 text-[#8B1E3F] shrink-0" />
                                <span>{evt.audience}</span>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Event Registration + UPI QR Payment Form */}
                  <form
                    onSubmit={handleSubmit}
                    className="bg-white border border-[#DFCBB5] rounded-3xl p-6 sm:p-7 shadow-lg space-y-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8D7C3] pb-3">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#8B1E3F]">
                        2. Attendee Details &amp; Event Fee Payment
                      </h3>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[#5C433B] font-semibold">Total Number of Guests:</span>
                        <select
                          value={attendeeCount}
                          onChange={(e) => handleGuestCountChange(Number(e.target.value))}
                          className="bg-[#F9F2E8] border border-[#E2CEB8] rounded-lg px-2.5 py-1 text-[#2B1B17] font-bold"
                        >
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Guest" : "Guests"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {selectedEvent.soldOut && (
                      <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-red-900">
                        <Lock className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-extrabold uppercase tracking-wider text-red-800">
                            Sold Out — Registrations Closed for This Event
                          </p>
                          <p className="mt-0.5 text-red-800/90">
                            All seats for <strong>{selectedEvent.title}</strong> are currently full. Booking is disabled until new event dates are announced.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Event Venue & Event Date (for venue-wise payment segregation) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F9F2E8] border border-[#E8D7C3] rounded-2xl p-4">
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8B1E3F] mb-1">
                          Event Venue
                        </span>
                        <input
                          type="text"
                          readOnly
                          value={selectedEvent.venue}
                          className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#2B1B17]"
                        />
                      </div>
                      <div>
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-[#8B1E3F] mb-1">
                          Event Date
                        </span>
                        <input
                          type="text"
                          readOnly
                          value={`${selectedEvent.date} (${selectedEvent.time})`}
                          className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3.5 py-2 text-xs font-semibold text-[#2B1B17]"
                        />
                      </div>
                    </div>

                    {/* Primary Contact Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                          Primary Contact Full Name *
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="Candidate / Parent Name"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                        />
                      </div>
                      <div>
                        <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                          Mobile Number (WhatsApp) *
                        </span>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          placeholder="10-digit mobile number"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              phone: e.target.value.replace(/\D/g, ""),
                            })
                          }
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                        />
                      </div>
                      <div>
                        <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                          Email Address
                        </span>
                        <input
                          type="email"
                          placeholder="e.g. family@gmail.com"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                        />
                      </div>
                      <div>
                        <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                          City
                        </span>
                        <input
                          type="text"
                          placeholder="e.g. Delhi NCR"
                          value={formData.city}
                          onChange={(e) =>
                            setFormData({ ...formData, city: e.target.value })
                          }
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                        />
                      </div>
                    </div>

                    {/* Dynamic Guest Names & Aadhaar Numbers */}
                    <div className="space-y-3 pt-2 border-t border-[#E8D7C3]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#8B1E3F]">
                          Guest Details (Name &amp; Aadhaar Required for Entry)
                        </span>
                        <span className="text-xs font-bold text-[#2B1B17] bg-[#F9F2E8] border border-[#E2CEB8] px-3 py-1 rounded-full">
                          ₹{selectedEvent.fee.toLocaleString("en-IN")} × {attendeeCount}{" "}
                          {attendeeCount === 1 ? "Guest" : "Guests"} ={" "}
                          <span className="text-[#8B1E3F]">
                            ₹{totalEventFee.toLocaleString("en-IN")}
                          </span>
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {guests.map((guest, idx) => (
                          <div
                            key={idx}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#FFFDF9] border border-[#E8D7C3] rounded-2xl p-3.5"
                          >
                            <div>
                              <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                                Guest {idx + 1} Full Name *
                              </span>
                              <input
                                type="text"
                                required
                                placeholder={`Enter Guest ${idx + 1} full name`}
                                value={guest.name}
                                onChange={(e) => updateGuest(idx, "name", e.target.value)}
                                className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                              />
                            </div>
                            <div>
                              <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                                Guest {idx + 1} Aadhaar Number (12 Digits) *
                              </span>
                              <input
                                type="text"
                                required
                                inputMode="numeric"
                                maxLength={12}
                                placeholder="12-digit Aadhaar number"
                                value={guest.aadhaar}
                                onChange={(e) => updateGuest(idx, "aadhaar", e.target.value)}
                                className="w-full bg-white border border-[#DFCBB5] rounded-xl px-3 py-2 text-sm text-[#2B1B17] font-mono focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Yashvi Bagga Productions Bank UPI QR */}
                    <UpiQrCard
                      amount={totalEventFee}
                      purpose={`${selectedEvent.title} | ${selectedEvent.venue} | ${selectedEvent.date} (${attendeeCount} ${attendeeCount === 1 ? "Guest" : "Guests"})`}
                      utr={utr}
                      onUtrChange={setUtr}
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting || selectedEvent.soldOut}
                      className="smooth-btn w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {selectedEvent.soldOut ? (
                        <>
                          <Lock className="w-4 h-4" />
                          <span>Sold Out — Registrations Currently Closed</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>
                            {isSubmitting
                              ? "Confirming Event Pass..."
                              : `Confirm Event Registration (₹${totalEventFee.toLocaleString("en-IN")})`}
                          </span>
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                /* Business / Vendor Partnership Inquiry Form */
                <form
                  onSubmit={handleSubmit}
                  className="bg-white border border-[#DFCBB5] rounded-3xl p-6 sm:p-8 shadow-lg space-y-5"
                >
                  {venueParam && (
                    <div className="bg-[#FFFDF9] border border-[#E2CEB8] rounded-2xl p-4 flex items-start gap-3">
                      <Building2 className="w-5 h-5 text-[#8B1E3F] shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <div className="text-[#8B1E3F] font-bold uppercase text-[10px]">
                          Inquiry Routed to Our Desk
                        </div>
                        <div className="text-sm font-bold text-[#2B1B17] mt-0.5">
                          {venueParam}
                          {locationParam ? ` — ${locationParam}` : ""}
                        </div>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#8B1E3F] mb-2">
                      Inquiry Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.inquiryPurpose}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          inquiryPurpose: e.target.value,
                        })
                      }
                      placeholder="e.g. Vendor Partnership / Corporate Alliance / Event Inquiry"
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                        Full Name *
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                      />
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                        Business / Organization Name
                      </span>
                      <input
                        type="text"
                        placeholder="e.g. Royal Banquets / Studio"
                        value={formData.familyOrBusinessName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            familyOrBusinessName: e.target.value,
                          })
                        }
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                      />
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                        Mobile Number (WhatsApp) *
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        placeholder="10-digit mobile number"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phone: e.target.value.replace(/\D/g, ""),
                          })
                        }
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                      />
                    </div>
                    <div>
                      <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                        Email Address
                      </span>
                      <input
                        type="email"
                        placeholder="e.g. business@domain.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                      Message / Partnership Details
                    </span>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your services, partnership request, or event requirement..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl p-3 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="smooth-btn w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? "Submitting Inquiry..."
                        : "Submit Business Inquiry"}
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Right 1 Col: Prefer Direct Discussion */}
            <div className="space-y-6">
              <div className="bg-white border border-[#E8D7C3] rounded-3xl p-6 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-[#F9F2E8] text-[#8B1E3F] flex items-center justify-center mb-4">
                  <Phone className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#2B1B17]">
                  Prefer Direct Discussion?
                </h3>
                <p className="text-xs text-[#5C433B] mt-1 mb-4 leading-relaxed">
                  Call our direct desk for upcoming matchmaking event schedules, group passes, or vendor partner onboarding.
                </p>
                <div className="space-y-2.5 text-xs text-[#2B1B17]">
                  <a
                    href="tel:+918368595223"
                    className="flex items-center gap-2 font-bold text-[#8B1E3F] hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#8B1E3F]" />
                    +91 83685 95223
                  </a>
                  <a
                    href="mailto:aashirwadmatrimonial76@gmail.com"
                    className="flex items-center gap-2 text-[#5C433B] hover:underline"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#8B1E3F]" />
                    aashirwadmatrimonial76@gmail.com
                  </a>
                  <div className="flex items-center gap-2 text-[#7A5E54] text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-[#8B1E3F]" />
                    Delhi NCR
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BusinessInquiryPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFFDF9] py-16 px-4 text-center text-sm text-[#5C433B]">
          Loading events &amp; inquiry desk...
        </div>
      }
    >
      <BusinessInquiryContent />
    </Suspense>
  );
}
