"use client";

import { ShieldCheck, QrCode, CheckCircle2 } from "lucide-react";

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
    <div className="bg-[#1A0202] border border-[#FF8917]/45 rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between gap-2 border-b border-[#FF8917]/20 pb-3">
        <div className="flex items-center gap-2">
          <QrCode className="w-5 h-5 text-[#FF8917]" />
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF8917]">
              Official UPI QR Payment
            </div>
            <div className="text-[11px] text-stone-300 font-semibold">
              Payee: Yashvi Bagga Productions (Bank Linked)
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[10px] uppercase text-stone-400">Payable</div>
          <div className="text-lg font-black font-cinzel text-[#FF8917]">
            ₹{amount.toLocaleString("en-IN")}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* Crisp Official QR Visual Container (ready for bank QR image swap) */}
        <div className="bg-white p-3 rounded-2xl border-2 border-[#FF8917] shadow-md shrink-0 flex flex-col items-center">
          <svg
            viewBox="0 0 120 120"
            className="w-32 h-32 text-[#1A0202]"
            fill="currentColor"
            aria-label="Yashvi Bagga Productions UPI QR Code"
          >
            {/* Top-left finder */}
            <rect x="6" y="6" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="15" y="15" width="12" height="12" />
            {/* Top-right finder */}
            <rect x="84" y="6" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="93" y="15" width="12" height="12" />
            {/* Bottom-left finder */}
            <rect x="6" y="84" width="30" height="30" rx="3" fill="none" stroke="currentColor" strokeWidth="6" />
            <rect x="15" y="93" width="12" height="12" />
            {/* Data matrix modules */}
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
          <span className="mt-1.5 text-[10px] font-extrabold text-[#1A0202] tracking-wide">
            YASHVI BAGGA PRODUCTIONS
          </span>
        </div>

        {/* Instructions + UTR Field */}
        <div className="flex-1 space-y-3 w-full">
          <div className="text-xs text-stone-300 space-y-1">
            <p className="font-bold text-white">Scan &amp; Pay via any UPI App:</p>
            <div className="flex flex-wrap gap-1.5 text-[10px] font-bold">
              <span className="px-2 py-0.5 rounded bg-[#2C0808] border border-[#FF8917]/30 text-[#FF8917]">
                Google Pay
              </span>
              <span className="px-2 py-0.5 rounded bg-[#2C0808] border border-[#FF8917]/30 text-[#FF8917]">
                PhonePe
              </span>
              <span className="px-2 py-0.5 rounded bg-[#2C0808] border border-[#FF8917]/30 text-[#FF8917]">
                Paytm
              </span>
              <span className="px-2 py-0.5 rounded bg-[#2C0808] border border-[#FF8917]/30 text-[#FF8917]">
                BHIM UPI
              </span>
            </div>
            <p className="text-[11px] text-stone-400 pt-1">
              Purpose: <strong className="text-stone-200">{purpose}</strong>
            </p>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-200 mb-1">
              UPI Transaction ID / UTR Number (after payment) *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 432189076512"
              value={utr}
              onChange={(e) => onUtrChange(e.target.value)}
              className="w-full bg-[#2C0808] border border-[#FF8917]/40 rounded-xl px-3 py-2 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF8917]"
            />
          </div>

          <div className="flex items-center gap-1.5 text-[10px] text-stone-400">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FF8917] shrink-0" />
            <span>Direct bank-verified payment to Yashvi Bagga Productions.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
