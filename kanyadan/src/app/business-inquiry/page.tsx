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
  spotsLeft: number;
  audience: string;
}

const SCHEDULED_MEETUP_EVENTS: ScheduledEvent[] = [
  {
    id: "evt-delhi-jan",
    title: "Royal Family & Matchmaking Meetup — Delhi NCR",
    date: "Sunday, 18 January 2027",
    time: "11:00 AM – 4:00 PM",
    venue: "Luxury 5-Star Banquet Hall, Aerocity / South Delhi",
    city: "Delhi NCR",
    fee: 10000,
    spotsLeft: 14,
    audience: "Verified Brides, Grooms & Parents (All Zones)",
  },
  {
    id: "evt-gurgaon-feb",
    title: "Elite & VIP Family Introduction High-Tea — Gurgaon",
    date: "Saturday, 7 February 2027",
    time: "3:00 PM – 7:00 PM",
    venue: "Premier Golf & Club Business Lounge, DLF Gurgaon",
    city: "Gurgaon",
    fee: 10000,
    spotsLeft: 9,
    audience: "Professionals, Business Families & NRI Parents",
  },
  {
    id: "evt-chandigarh-feb",
    title: "North India Dignified Matchmaking Conclave — Chandigarh",
    date: "Sunday, 22 February 2027",
    time: "11:30 AM – 4:30 PM",
    venue: "Grand Heritage Hotel Hall, Sector 17, Chandigarh",
    city: "Chandigarh",
    fee: 10000,
    spotsLeft: 18,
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const receipt = {
        inquiryId:
          mode === "EVENT_MEETUP"
            ? `AW-EVT-${Math.floor(100000 + Math.random() * 900000)}`
            : `AW-BIZ-${Math.floor(100000 + Math.random() * 900000)}`,
        mode,
        eventTitle: mode === "EVENT_MEETUP" ? selectedEvent.title : undefined,
        eventDate: mode === "EVENT_MEETUP" ? selectedEvent.date : undefined,
        attendeeCount: mode === "EVENT_MEETUP" ? attendeeCount : undefined,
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
    <div className="min-h-screen bg-[#FFFDF9] text-white py-10 px-4 sm:px-6 lg:px-8 font-sans">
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
            Register to attend our scheduled face-to-face family matchmaking meetups (₹10,000 / person / event) or submit a business &amp; vendor partnership inquiry.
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
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                    <span className="text-[#7A5E54]">Selected Event:</span>
                    <span className="font-semibold text-white text-right">
                      {submittedReceipt.eventTitle}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                    <span className="text-[#7A5E54]">Event Date:</span>
                    <span className="font-semibold text-white">
                      {submittedReceipt.eventDate}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                    <span className="text-[#7A5E54]">
                      Amount Paid ({submittedReceipt.attendeeCount} Person):
                    </span>
                    <span className="font-bold text-[#8B1E3F]">
                      ₹{submittedReceipt.amountPaid.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[#E8D7C3] pb-2">
                    <span className="text-[#7A5E54]">UPI UTR / Ref:</span>
                    <span className="font-mono text-white">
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
                    <h2 className="text-sm font-bold uppercase tracking-wider text-[#8B1E3F]">
                      1. Select a Scheduled Matchmaking Event (Click to Register &amp; Pay)
                    </h2>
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
                                ? "bg-[#F9F2E8] border-[#8B1E3F] ring-2 ring-[#FF8917]/40 shadow-lg"
                                : "bg-white border-[#E8D7C3] hover:border-[#8B1E3F]/70"
                            }`}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#8B1E3F]/10 text-[#8B1E3F] border border-[#E2CEB8]">
                                    {evt.city}
                                  </span>
                                  <span className="text-[11px] text-[#7A5E54]">
                                    {evt.spotsLeft} spots left
                                  </span>
                                </div>
                                <h3 className="text-base font-bold text-[#2B1B17] mt-2">
                                  {evt.title}
                                </h3>
                              </div>
                              <div className="text-left sm:text-right shrink-0">
                                <div className="font-cinzel text-xl font-black text-[#8B1E3F]">
                                  ₹{evt.fee.toLocaleString("en-IN")}
                                </div>
                                <div className="text-[10px] text-[#7A5E54]">
                                  per person / event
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
                    <div className="flex items-center justify-between border-b border-[#E8D7C3] pb-3">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[#8B1E3F]">
                        2. Attendee Details &amp; Event Fee Payment
                      </h3>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-[#5C433B]">Attendees:</span>
                        <select
                          value={attendeeCount}
                          onChange={(e) => setAttendeeCount(Number(e.target.value))}
                          className="bg-[#F9F2E8] border border-[#E2CEB8] rounded-lg px-2.5 py-1 text-white font-bold"
                        >
                          {[1, 2, 3, 4].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "Person" : "Persons"}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="block text-[11px] font-semibold text-[#5C433B] mb-1">
                          Full Name *
                        </span>
                        <input
                          type="text"
                          required
                          placeholder="Candidate / Parent Name"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                          className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                        />
                      </div>
                    </div>

                    {/* Yashvi Bagga Productions Bank UPI QR */}
                    <UpiQrCard
                      amount={totalEventFee}
                      purpose={`${selectedEvent.title} (${attendeeCount} Person)`}
                      utr={utr}
                      onUtrChange={setUtr}
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="smooth-btn w-full bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-extrabold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer transition disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {isSubmitting
                          ? "Confirming Event Pass..."
                          : `Confirm Event Registration (₹${totalEventFee.toLocaleString("en-IN")})`}
                      </span>
                    </button>
                  </form>
                </>
              ) : (
                /* Business / Vendor Partnership Inquiry Form (No Venue Dropdown!) */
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
                        <div className="text-sm font-bold text-white mt-0.5">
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
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                        className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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
                      className="w-full bg-[#F9F2E8] border border-[#DFCBB5] rounded-xl p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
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

            {/* Right 1 Col: ONLY Prefer Direct Discussion (clean & focused) */}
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
                    Delhi NCR | Patna | Lucknow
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
