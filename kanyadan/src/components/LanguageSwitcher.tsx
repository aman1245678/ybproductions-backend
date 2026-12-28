"use client";

import { useEffect, useState } from "react";
import { Globe } from "lucide-react";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: Record<string, unknown>,
          elementId: string
        ) => unknown;
      };
    };
  }
}

function setGoogTransCookie(val: string) {
  const host = window.location.hostname;
  document.cookie = `googtrans=${val}; path=/; SameSite=Lax`;
  if (host && host !== "localhost" && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=${val}; path=/; domain=.${host}; SameSite=Lax`;
  }
}

function clearGoogTransCookie() {
  const host = window.location.hostname;
  document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  if (host && host !== "localhost" && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${host};`;
  }
}

export default function LanguageSwitcher() {
  const [lang, setLang] = useState<"en" | "hi">("en");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aashirwaad_lang");
      if (saved === "hi" || document.cookie.includes("googtrans=/en/hi")) {
        setLang("hi");
      }
    } catch {}

    // Initialize hidden Google Translate widget once
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,hi",
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const switchLanguage = (target: "en" | "hi") => {
    if (target === lang) return;
    setLang(target);
    try {
      localStorage.setItem("aashirwaad_lang", target);
    } catch {}

    if (target === "hi") {
      setGoogTransCookie("/en/hi");
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (combo) {
        combo.value = "hi";
        combo.dispatchEvent(new Event("change"));
      } else {
        window.location.reload();
      }
    } else {
      clearGoogTransCookie();
      setGoogTransCookie("/en/en");
      const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
      if (combo) {
        combo.value = "en";
        combo.dispatchEvent(new Event("change"));
      }
      // Clean reload ensures 100% original English DOM is restored cleanly
      setTimeout(() => {
        clearGoogTransCookie();
        window.location.reload();
      }, 150);
    }
  };

  return (
    <div className="notranslate inline-flex items-center gap-1" translate="no">
      {/* Hidden Google Translate Mount Point */}
      <div id="google_translate_element" className="hidden" aria-hidden="true" />

      <div className="inline-flex items-center rounded-full bg-white/15 border border-[#F5D68E]/40 p-0.5 text-[10px] sm:text-[11px] font-bold">
        <Globe className="w-3 h-3 text-[#F5D68E] ml-1.5 mr-1 shrink-0" />
        <button
          type="button"
          onClick={() => switchLanguage("en")}
          className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
            lang === "en"
              ? "bg-[#F5D68E] text-[#5B0E26] font-extrabold shadow-2xs"
              : "text-white/90 hover:text-white"
          }`}
        >
          EN
        </button>
        <button
          type="button"
          onClick={() => switchLanguage("hi")}
          className={`px-2 py-0.5 rounded-full transition cursor-pointer ${
            lang === "hi"
              ? "bg-[#F5D68E] text-[#5B0E26] font-extrabold shadow-2xs"
              : "text-white/90 hover:text-white"
          }`}
        >
          हिंदी
        </button>
      </div>
    </div>
  );
}
