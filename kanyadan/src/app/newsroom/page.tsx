"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Sparkles,
  CheckSquare,
  MessageCircleQuestion,
  Share2,
  ArrowRight,
  CheckCircle2,
  Heart,
  ShieldAlert,
} from "lucide-react";
import { postMatrimonyApi } from "@/lib/api-client";

const FLAGSHIP_ARTICLES = [
  {
    id: "red-green-flags",
    category: "Red Flags & Green Flags",
    title: "01. Red Flags & Green Flags in Matrimonial Matchmaking",
    subtitle: "The ultimate guide to recognising compatibility and warning signs.",
    image: "/aashirwaad-matrimony/cat-regular.jpg",
    readTime: "5 min read",
    points: [
      "Green Flag: Transparent communication about career, finances, and family expectations without defensiveness.",
      "Green Flag: Respects personal boundaries, privacy, and independent opinions.",
      "Red Flag: Love bombing early on followed by controlling behaviour or rushing major decisions.",
      "Red Flag: Inconsistent details across conversations or reluctance towards verification.",
      "Key Takeaway: Trust consistent actions over polished words.",
    ],
  },
  {
    id: "first-date",
    category: "First Date Diaries",
    title: "02. Your First Matrimonial Date: What to Ask and What to Avoid",
    subtitle: "Practical conversation starters and etiquette without making it feel like an interview.",
    image: "/aashirwaad-matrimony/herosection.jpg?v=3",
    readTime: "4 min read",
    points: [
      "Start warm: Ask about their favourite weekend routine, books, travel, or what brings them peace.",
      "Avoid rapid-fire salary or property interrogations in the first 15 minutes.",
      "Discuss communication style: How do you usually handle disagreements or stressful weeks?",
      "Clarify gently: What does a supportive partnership look like to you?",
      "Etiquette: If you don't feel a connection, say no politely and respectfully within 2–3 days.",
    ],
  },
  {
    id: "beyond-salary",
    category: "The Modern Bride & Groom",
    title: "03. Beyond Salary and Photographs: Finding the Right Person",
    subtitle: "Looking beyond superficial expectations towards lasting emotional compatibility.",
    image: "/aashirwaad-matrimony/cat-simple.jpg",
    readTime: "5 min read",
    points: [
      "A high salary alone never guarantees emotional security or respectful daily partnership.",
      "Observe how a prospective match treats waiters, family elders, and people who disagree with them.",
      "Financial responsibility, transparency, and shared goals matter far more than flashy appearances.",
      "Second marriages & marriages after 35: Fresh starts deserve complete respect and zero prejudice.",
    ],
  },
  {
    id: "25-questions",
    category: "Before You Say Yes",
    title: "04. 25 Questions to Ask Before You Decide to Get Married",
    subtitle: "A practical compatibility guide for couples and families.",
    image: "/aashirwaad-matrimony/cat-premium.jpg",
    readTime: "6 min read",
    points: [
      "Financial compatibility: How should we split savings, investments, and household expenses?",
      "Living arrangements: Nuclear setup or joint family, and how do we maintain healthy boundaries?",
      "Career ambitions: Would we support each other if relocation or a career pivot comes up?",
      "Children & parenting: Timeline, values, and shared caregiving expectations.",
      "Conflict resolution: Do we discuss issues openly or withdraw into silent treatment?",
    ],
  },
  {
    id: "checklist-love",
    category: "Marriage Beyond the Wedding",
    title: "05. Is Your Checklist Helping You Find Love or Making It Impossible?",
    subtitle: "The difference between being selective and being unrealistic.",
    image: "/aashirwaad-matrimony/cat-community.jpg",
    readTime: "4 min read",
    points: [
      "Marriage is a lifelong partnership, not a corporate recruitment process.",
      "Separate your 4–5 non-negotiable core values (honesty, respect, kindness) from flexible nice-to-haves.",
      "Focus on emotional maturity and willingness to grow together over rigid cosmetic filters.",
    ],
  },
];

const MYTH_VS_REALITY = [
  {
    myth: "Opposites always attract and automatically balance a marriage.",
    reality: "Different personalities can complement each other, but fundamental life values and respect must align.",
  },
  {
    myth: "A high salary guarantees a happy and secure marriage.",
    reality: "Financial transparency, shared responsibility, and emotional maturity matter just as much.",
  },
  {
    myth: "Asking practical questions before engagement kills romance.",
    reality: "Honest pre-marital conversations build deep trust and prevent misunderstandings later.",
  },
];

const CHECKLIST_ITEMS = [
  "Have we discussed career plans, work-life balance, and possible relocation?",
  "Have we talked openly about financial habits, savings, and joint planning?",
  "Have we discussed family responsibilities and living expectations honestly?",
  "Do we feel comfortable disagreeing respectfully without fear or silent treatment?",
  "Have we completed profile screening and taken the 50-question Compatibility Meter?",
];

export default function NewsroomPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openArticleId, setOpenArticleId] = useState<string>("red-green-flags");
  const [checkedItems, setCheckedItems] = useState<number[]>([]);

  // Ask the Relationship Expert (Anonymous)
  const [expertQuestion, setExpertQuestion] = useState("");
  const [expertSubmitted, setExpertSubmitted] = useState(false);

  // Anonymous Confession Box (Rishta Diaries)
  const [storyText, setStoryText] = useState("");
  const [storyConsent, setStoryConsent] = useState(false);
  const [storySubmitted, setStorySubmitted] = useState(false);

  const categories = [
    "All",
    "First Date Diaries",
    "Red Flags & Green Flags",
    "Before You Say Yes",
    "The Modern Bride & Groom",
    "Marriage Beyond the Wedding",
  ];

  const filteredArticles =
    selectedCategory === "All"
      ? FLAGSHIP_ARTICLES
      : FLAGSHIP_ARTICLES.filter((a) => a.category === selectedCategory);

  const shareOnWhatsApp = (title: string) => {
    const url = typeof window !== "undefined" ? window.location.href : "https://ybproductions.co.in/aashirwaad-matrimony/newsroom/";
    window.open(
      `https://wa.me/?text=${encodeURIComponent(`${title} — Read on Aashirwaad Newsroom: ${url}`)}`,
      "_blank"
    );
  };

  const handleExpertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expertQuestion.trim()) return;
    void postMatrimonyApi("/inquiries", {
      inquiryType: "Ask Relationship Expert (Anonymous)",
      fullName: "Anonymous Reader",
      phone: "0000000000",
      details: { question: expertQuestion },
    });
    setExpertSubmitted(true);
    setExpertQuestion("");
  };

  const handleStorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyText.trim() || !storyConsent) return;
    void postMatrimonyApi("/inquiries", {
      inquiryType: "Rishta Diaries Anonymous Story",
      fullName: "Anonymous Contributor",
      phone: "0000000000",
      details: { story: storyText, publishConsent: true },
    });
    setStorySubmitted(true);
    setStoryText("");
    setStoryConsent(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] text-[#2B1B17] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Magazine Masthead Banner */}
        <div className="relative rounded-3xl overflow-hidden border border-[#E8D7C3] shadow-sm">
          <img
            src="/aashirwaad-matrimony/real_indian_couple_hero.jpg"
            alt="Aashirwaad Newsroom — Editor's Special"
            className="w-full h-56 sm:h-72 object-cover object-[center_22%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#4A0F22]/92 via-[#5E142B]/55 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
            <span className="inline-flex items-center gap-1.5 w-fit bg-white/95 text-[#8B1E3F] text-[10px] font-extrabold uppercase tracking-widest px-3.5 py-1 rounded-full mb-2">
              <BookOpen className="w-3.5 h-3.5 text-[#C59B27]" />
              The Rishta Edit • A Presentation by Aashirwaad Matrimony
            </span>
            <h1 className="font-cinzel text-2xl sm:text-5xl font-extrabold">
              AASHIRWAAD NEWSROOM / EDITOR&apos;S SPECIAL
            </h1>
            <p className="text-xs sm:text-base text-[#F5D68E] font-semibold mt-1">
              Better Conversations. Smarter Choices. Meaningful Relationships.
            </p>
          </div>
        </div>

        {/* Intro Note */}
        <div className="text-center max-w-3xl mx-auto text-sm text-[#5C433B] leading-relaxed">
          Even before creating a matrimonial profile, explore trusted relationship and marriage-readiness guidance — perspectives, expert advice, checklists, and real stories to help you make one of life&apos;s most meaningful decisions.
        </div>

        {/* Editorial Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#8B1E3F] text-white"
                  : "bg-white border border-[#E8D7C3] text-[#5C433B] hover:border-[#8B1E3F]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 5 Flagship Magazine Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((art) => {
            const isOpen = openArticleId === art.id;
            return (
              <article
                key={art.id}
                className="bg-white border border-[#E8D7C3] rounded-3xl overflow-hidden shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 w-full bg-[#F9F2E8]">
                    <img src={art.image} alt={art.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 left-3 bg-white/95 text-[#8B1E3F] text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                      {art.category}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <span className="text-[10px] font-bold text-[#C59B27] uppercase">{art.readTime}</span>
                    <h2 className="font-cinzel font-bold text-base text-[#8B1E3F] leading-snug">
                      {art.title}
                    </h2>
                    <p className="text-xs text-[#5C433B] leading-relaxed">{art.subtitle}</p>

                    {isOpen && (
                      <ul className="mt-3 pt-3 border-t border-[#F0E4D6] space-y-2 text-xs text-[#2B1B17]">
                        {art.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-[#C59B27] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setOpenArticleId(isOpen ? "" : art.id)}
                    className="text-xs font-extrabold text-[#8B1E3F] hover:underline cursor-pointer"
                  >
                    {isOpen ? "Close Article" : "Read Full Guide →"}
                  </button>
                  <button
                    type="button"
                    onClick={() => shareOnWhatsApp(art.title)}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5C433B] hover:text-[#8B1E3F] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* MYTH VS REALITY + THE AASHIRWAAD CHECKLIST */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-[#F9F2E8] border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#8B1E3F]">
              <ShieldAlert className="w-5 h-5" />
              <h2 className="font-cinzel text-xl font-bold">Myth vs Reality</h2>
            </div>
            <div className="space-y-3">
              {MYTH_VS_REALITY.map((m) => (
                <div key={m.myth} className="bg-white border border-[#E8D7C3] rounded-2xl p-4 space-y-1.5 text-xs">
                  <p className="text-[#8B1E3F] font-bold">Myth: {m.myth}</p>
                  <p className="text-[#2B1B17]">
                    <strong className="text-emerald-800">Reality:</strong> {m.reality}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#8B1E3F]">
              <CheckSquare className="w-5 h-5" />
              <h2 className="font-cinzel text-xl font-bold">The Aashirwaad Pre-Engagement Checklist</h2>
            </div>
            <div className="space-y-2.5">
              {CHECKLIST_ITEMS.map((item, idx) => {
                const done = checkedItems.includes(idx);
                return (
                  <label key={idx} className="flex items-start gap-2.5 text-xs text-[#2B1B17] bg-[#FFFDF9] border border-[#E8D7C3] rounded-xl p-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() =>
                        setCheckedItems((prev) =>
                          prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                        )
                      }
                      className="mt-0.5 h-4 w-4 accent-[#8B1E3F] rounded"
                    />
                    <span className={done ? "line-through text-[#7A5E54]" : ""}>{item}</span>
                  </label>
                );
              })}
            </div>
            <Link
              href="/compatibility-meter"
              className="inline-flex items-center gap-1.5 bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs transition"
            >
              <span>Take the 50-Question Compatibility Meter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </section>
        </div>

        {/* ASK THE RELATIONSHIP EXPERT + ANONYMOUS CONFESSION BOX */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#8B1E3F]">
              <MessageCircleQuestion className="w-5 h-5" />
              <h2 className="font-cinzel text-xl font-bold">Ask the Relationship Expert (Anonymous)</h2>
            </div>
            <p className="text-xs text-[#5C433B]">
              Submit an anonymous question — e.g., discussing finances, past relationships, or family expectations. Selected questions are answered by our relationship counsellors.
            </p>
            {expertSubmitted ? (
              <div className="bg-[#F9F2E8] rounded-2xl p-4 text-xs font-bold text-[#8B1E3F] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you! Your anonymous question has been submitted to our Editorial Desk.</span>
              </div>
            ) : (
              <form onSubmit={handleExpertSubmit} className="space-y-3">
                <textarea
                  rows={3}
                  required
                  value={expertQuestion}
                  onChange={(e) => setExpertQuestion(e.target.value)}
                  placeholder="Write your anonymous question here..."
                  className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                />
                <button type="submit" className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer">
                  Submit Anonymous Question
                </button>
              </form>
            )}
          </section>

          <section className="bg-white border border-[#E8D7C3] rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#8B1E3F]">
              <Heart className="w-5 h-5" />
              <h2 className="font-cinzel text-xl font-bold">Rishta Diaries — Anonymous Confession Box</h2>
            </div>
            <p className="text-xs text-[#5C433B]">
              Share a real matchmaking experience or lesson learned anonymously. All identifying details are removed before publication.
            </p>
            {storySubmitted ? (
              <div className="bg-[#F9F2E8] rounded-2xl p-4 text-xs font-bold text-[#8B1E3F] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you for sharing! Our editors will review your story confidentially.</span>
              </div>
            ) : (
              <form onSubmit={handleStorySubmit} className="space-y-3">
                <textarea
                  rows={3}
                  required
                  value={storyText}
                  onChange={(e) => setStoryText(e.target.value)}
                  placeholder="Share your matchmaking story or lesson learned..."
                  className="w-full bg-[#FFFDF9] border border-[#DFCBB5] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
                />
                <label className="flex items-start gap-2 text-[11px] text-[#5C433B] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={storyConsent}
                    onChange={(e) => setStoryConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#8B1E3F] rounded"
                  />
                  <span>I consent to anonymous publication with all personal identifiers removed.</span>
                </label>
                <button type="submit" className="bg-[#8B1E3F] hover:bg-[#6E1530] text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer">
                  Share Story Anonymously
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
