import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-gateway',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="relative min-h-[100svh] w-full overflow-hidden bg-[#0A0202] text-white flex flex-col justify-between px-4 sm:px-6 lg:px-8 py-5 sm:py-6 select-none">
    <!-- Rich Luxury Ambient Background -->
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,137,23,0.16)_0%,_rgba(26,2,2,0.92)_45%,_#080202_100%)]"></div>
    <div class="pointer-events-none absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#FF8917 1px, transparent 1px); background-size: 28px 28px;"></div>
    <div class="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#FF8917]/20 blur-[120px]"></div>
    <div class="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-brand-gold/20 blur-[120px]"></div>

    <!-- Compact Elegant Header -->
    <header class="relative z-10 mx-auto w-full max-w-4xl text-center">
      <div class="inline-flex items-center gap-2 rounded-full border border-[#FF8917]/40 bg-white/[0.04] px-3.5 py-1 backdrop-blur-md shadow-[0_0_20px_rgba(255,137,23,0.15)]">
        <span class="h-1.5 w-1.5 rounded-full bg-[#FF8917] animate-pulse"></span>
        <span class="font-poppins text-[10px] font-semibold uppercase tracking-[0.26em] text-brand-gold">
          Welcome to Yashvi Bagga Group
        </span>
      </div>

      <h1 class="mt-2.5 font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
        Choose Your
        <span class="bg-gradient-to-r from-[#FF8917] via-brand-gold to-[#F7E7A9] bg-clip-text text-transparent italic">
          Destination
        </span>
      </h1>
      <p class="mx-auto mt-1.5 max-w-lg font-poppins text-[11px] sm:text-xs text-white/70 font-light">
        Select a platform below to enter Aashirwaad Weddings &amp; Matrimony or Yashvi Bagga Productions.
      </p>
    </header>

    <!-- COMPACT LUXURY 2-CARD SHOWCASE (FITS PERFECTLY IN ONE SCREEN) -->
    <main class="relative z-10 mx-auto my-5 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">

      <!-- =====================================================================
           CARD 1 (FIRST PRIORITY): AASHIRWAAD WEDDINGS & MATRIMONY
      ====================================================================== -->
      <a
        href="/aashirwaad-matrimony/"
        class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FF8917]/75 bg-gradient-to-b from-[#2C0606]/95 via-[#1A0202]/95 to-[#100101] p-4 sm:p-5 shadow-[0_18px_50px_rgba(255,137,23,0.2)] backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-[#FF8917] hover:shadow-[0_24px_70px_rgba(255,137,23,0.38)]"
      >
        <div class="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FF8917]/20 blur-3xl transition-transform duration-500 group-hover:scale-125"></div>

        <div class="relative z-10 space-y-3">
          <!-- Top Tag Row -->
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1 rounded-full bg-[#FF8917] px-2.5 py-0.5 font-poppins text-[9px] font-extrabold uppercase tracking-wider text-[#1A0202]">
              ★ #1 Priority · Flagship
            </span>
            <span class="font-poppins text-[9px] font-semibold uppercase tracking-wider text-[#FF8917]">
              Matrimony &amp; Weddings
            </span>
          </div>

          <!-- Compact Image Banner -->
          <div class="relative overflow-hidden rounded-2xl border border-[#FF8917]/40 h-40 sm:h-44 bg-black/50 shadow-md">
            <img
              src="/aashirwaad-matrimony/herosection.jpg?v=3"
              alt="Aashirwaad Weddings & Matrimony"
              class="h-full w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#1A0202]/90 via-[#1A0202]/20 to-transparent"></div>
            <img
              src="/aashirwaad-matrimony/logo.png?v=6"
              alt="Aashirwaad Weddings Logo"
              class="absolute bottom-2.5 left-3 h-10 sm:h-11 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
            />
          </div>

          <!-- Title & Compact Description -->
          <div>
            <h2 class="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-[#FF8917] transition-colors">
              Aashirwaad Weddings &amp; Matrimony
            </h2>
            <p class="mt-1 font-poppins text-[11px] sm:text-xs text-white/75 leading-relaxed line-clamp-2">
              India's First Matrimonial Platform with a Dowry-Free Zone — Verified Matches, Community Weddings, Venues &amp; Family Meetups.
            </p>
          </div>

          <!-- Compact Feature Pills -->
          <div class="flex flex-wrap gap-1.5">
            <span class="rounded-full border border-[#FF8917]/30 bg-black/35 px-2.5 py-0.5 font-poppins text-[10px] text-white/85">
              Dowry-Free Zone
            </span>
            <span class="rounded-full border border-[#FF8917]/30 bg-black/35 px-2.5 py-0.5 font-poppins text-[10px] text-white/85">
              Community Wedding
            </span>
            <span class="rounded-full border border-[#FF8917]/30 bg-black/35 px-2.5 py-0.5 font-poppins text-[10px] text-white/85">
              Venues &amp; Events
            </span>
          </div>
        </div>

        <!-- Compact CTA -->
        <div class="relative z-10 mt-4 pt-3 border-t border-[#FF8917]/20">
          <div class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF8917] to-[#E07107] px-5 py-2.5 font-poppins text-xs font-extrabold text-[#1A0202] shadow-[0_6px_20px_rgba(255,137,23,0.4)] transition-all duration-300 group-hover:from-[#FFA23E] group-hover:to-[#FF8917]">
            <span>Enter Aashirwaad Weddings</span>
            <svg class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </a>

      <!-- =====================================================================
           CARD 2: YASHVI BAGGA PRODUCTIONS
      ====================================================================== -->
      <a
        routerLink="/home"
        class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand-gold/45 bg-gradient-to-b from-[#17130B]/95 via-[#0F0C07]/95 to-[#090705] p-4 sm:p-5 shadow-[0_18px_50px_rgba(212,175,55,0.14)] backdrop-blur-xl transition-all duration-400 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-[0_24px_70px_rgba(212,175,55,0.3)]"
      >
        <div class="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-gold/15 blur-3xl transition-transform duration-500 group-hover:scale-125"></div>

        <div class="relative z-10 space-y-3">
          <!-- Top Tag Row -->
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1 rounded-full border border-brand-gold/50 bg-brand-gold/15 px-2.5 py-0.5 font-poppins text-[9px] font-bold uppercase tracking-wider text-brand-gold">
              Creative · IT · Production
            </span>
            <span class="font-poppins text-[9px] font-semibold uppercase tracking-wider text-white/60">
              Corporate &amp; Media
            </span>
          </div>

          <!-- Compact Image Banner -->
          <div class="relative overflow-hidden rounded-2xl border border-brand-gold/30 h-40 sm:h-44 bg-black/60 shadow-md">
            <img
              src="/ShowcaseOfTheWeek.png"
              alt="Yashvi Bagga Productions"
              class="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            <div class="absolute bottom-2.5 left-3 flex items-center gap-2">
              <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-white p-1 shadow-md">
                <img src="/LogoYB.png" alt="Yashvi Bagga Productions" class="h-full w-full object-contain" />
              </div>
              <div>
                <div class="font-playfair text-xs font-bold text-white leading-none">YASHVI BAGGA</div>
                <div class="font-poppins text-[8px] uppercase tracking-[0.22em] text-brand-gold mt-0.5">PRODUCTIONS</div>
              </div>
            </div>
          </div>

          <!-- Title & Compact Description -->
          <div>
            <h2 class="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-brand-gold transition-colors">
              Yashvi Bagga Productions
            </h2>
            <p class="mt-1 font-poppins text-[11px] sm:text-xs text-white/75 leading-relaxed line-clamp-2">
              Brand Films, OTT Productions, Casting &amp; Talent, IT &amp; Digital Solutions, Workforce Outsourcing &amp; Vocational Training.
            </p>
          </div>

          <!-- Compact Feature Pills -->
          <div class="flex flex-wrap gap-1.5">
            <span class="rounded-full border border-brand-gold/30 bg-black/35 px-2.5 py-0.5 font-poppins text-[10px] text-white/85">
              Creative Media
            </span>
            <span class="rounded-full border border-brand-gold/30 bg-black/35 px-2.5 py-0.5 font-poppins text-[10px] text-white/85">
              IT Solutions
            </span>
            <span class="rounded-full border border-brand-gold/30 bg-black/35 px-2.5 py-0.5 font-poppins text-[10px] text-white/85">
              Casting &amp; Workforce
            </span>
          </div>
        </div>

        <!-- Compact CTA -->
        <div class="relative z-10 mt-4 pt-3 border-t border-brand-gold/20">
          <div class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gold px-5 py-2.5 font-poppins text-xs font-extrabold text-brand-black shadow-[0_6px_20px_rgba(212,175,55,0.32)] transition-all duration-300 group-hover:bg-white">
            <span>Enter Yashvi Bagga Productions</span>
            <svg class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </a>

    </main>

    <!-- Minimal Footer -->
    <footer class="relative z-10 mx-auto w-full max-w-4xl text-center font-poppins text-[10px] text-white/45">
      © {{ currentYear }} Yashvi Bagga Productions · All Rights Reserved
    </footer>
  </div>
  `,
})
export class GatewayComponent implements OnInit {
  private readonly seoService = inject(SeoService);
  readonly currentYear = new Date().getFullYear();

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Yashvi Bagga Productions & Aashirwaad Weddings',
      description:
        'Choose your destination — Aashirwaad Weddings & Matrimony or Yashvi Bagga Productions.',
      url: 'https://ybproductions.co.in',
    });
  }
}
