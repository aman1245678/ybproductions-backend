"use client";

import { ShieldCheck, QrCode } from "lucide-react";

interface UpiQrCardProps {
  amount: number;
  purpose: string;
  utr: string;
  onUtrChange: (val: string) => void;
}

export default function UpiQrCard({
  amount,
  purpose,
  utr,
  onUtrChange,
}: UpiQrCardProps) {
  return (
    <div className="bg-[#FFFDF9] border border-[#8B1E3F]/25 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 border-b border-[#E8D7C3] pb-3">
        <div className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-[#8B1E3F]" />
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#8B1E3F]">
              Official UPI QR Payment
            </div>
            <div className="text-[11px] text-[#5C433B] font-semibold">
              Payee: Yashvi Bagga Productions (Bank Linked)
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase text-[#7A5E54]">Payable</div>
          <div className="text-lg font-black font-cinzel text-[#8B1E3F]">
            ₹{amount.toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
        <div className="bg-white p-3 rounded-2xl border-2 border-[#8B1E3F] shadow-sm shrink-0 flex flex-col items-center">
          <svg
            viewBox="0 0 120 120"
            className="w-28 h-28 sm:w-32 sm:h-32 text-[#2B1B17]"
            fill="currentColor"
            aria-label="Yashvi Bagga Productions UPI QR Code"
          >
            <rect x="6" y="6" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="15" y="15" width="12" height="12" />
            <rect x="84" y="6" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="93" y="15" width="12" height="12" />
            <rect x="6" y="84" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="15" y="93" width="12" height="12" />
            <rect x="44" y="8" width="6" height="6" />
            <rect x="56" y="8" width="6" height="12" />
            <rect x="68" y="14" width="6" height="6" />
            <rect x="44" y="22" width="12" height="6" />
            <rect x="64" y="26" width="10" height="6" />
            <rect x="10" y="44" width="12" height="6" />
            <rect x="28" y="44" width="6" height="14" />
            <rect x="42" y="42" width="14" height="6" />
            <rect x="62" y="44" width="8" height="8" />
            <rect x="78" y="44" width="12" height="6" />
            <rect x="98" y="44" width="14" height="6" />
            <rect x="10" y="58" width="6" height="14" />
            <rect x="22" y="62" width="12" height="6" />
            <rect x="44" y="56" width="6" height="16" />
            <rect x="56" y="58" width="14" height="6" />
            <rect x="76" y="58" width="6" height="14" />
            <rect x="90" y="58" width="14" height="6" />
            <rect x="106" y="64" width="6" height="10" />
            <rect x="44" y="80" width="12" height="6" />
            <rect x="62" y="78" width="8" height="12" />
            <rect x="78" y="82" width="12" height="6" />
            <rect x="98" y="80" width="14" height="6" />
            <rect x="46" y="94" width="8" height="14" />
            <rect x="60" y="96" width="14" height="6" />
            <rect x="80" y="94" width="6" height="16" />
            <rect x="92" y="94" width="10" height="8" />
            <rect x="104" y="98" width="8" height="12" />
            <rect x="60" y="108" width="12" height="6" />
            <rect x="92" y="108" width="10" height="6" />
          </svg>
          <span className="mt-1.5 text-[10px] font-extrabold text-[#8B1E3F] tracking-wide">
            YASHVI BAGGA PRODUCTIONS
          </span>
        </div>

        <div className="flex-1 space-y-3 w-full">
          <div className="text-xs text-[#5C433B] space-y-1">
            <p className="font-bold text-[#2B1B17]">Scan &amp; Pay via any UPI App:</p>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
              {["Google Pay", "PhonePe", "Paytm", "BHIM UPI"].map((app) => (
                <span
                  key={app}
                  className="px-2 py-0.5 rounded bg-[#F8F0E5] border border-[#C59B27]/40 text-[#8B1E3F]"
                >
                  {app}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-[#5C433B] pt-1">
              Purpose: <strong className="text-[#2B1B17]">{purpose}</strong>
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-[#2B1B17] mb-1">
              UPI Transaction ID / UTR Number (after payment) *
            </label>
            <input
              type="text"
              required
              minLength={6}
              placeholder="e.g. 429108552910"
              value={utr}
              onChange={(e) => onUtrChange(e.target.value)}
              className="w-full bg-white border border-[#D8C3AE] rounded-xl px-3.5 py-2.5 text-sm text-[#2B1B17] focus:outline-none focus:ring-2 focus:ring-[#8B1E3F]"
            />
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-[#5C433B]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8B1E3F] shrink-0" />
            <span>Direct bank payment to Yashvi Bagga Productions.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
