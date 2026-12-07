import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-gateway',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="relative min-h-[100svh] w-full overflow-hidden bg-[#080303] text-white flex flex-col justify-between px-4 sm:px-6 lg:px-10 py-8 sm:py-10 select-none">
    <!-- Ambient Luxury Backdrops -->
    <div class="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1A0202]/80 via-[#080303] to-[#0D0A04]/90"></div>
    <div class="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[#FF8917]/15 blur-[140px]"></div>
    <div class="pointer-events-none absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-brand-gold/15 blur-[140px]"></div>

    <!-- Top Brand Header -->
    <header class="relative z-10 mx-auto w-full max-w-6xl text-center">
      <div class="inline-flex items-center gap-3 rounded-full border border-brand-gold/30 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
        <span class="h-2 w-2 rounded-full bg-[#FF8917] animate-pulse"></span>
        <span class="font-poppins text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">
          Welcome to Yashvi Bagga Group
        </span>
      </div>

      <h1 class="mt-4 font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        Choose Your
        <span class="bg-gradient-to-r from-[#FF8917] via-brand-gold to-[#F7E7A9] bg-clip-text text-transparent italic">
          Destination
        </span>
      </h1>
      <p class="mx-auto mt-2.5 max-w-xl font-poppins text-xs sm:text-sm text-white/70 font-light">
        Select a platform below to enter directly into our Matrimony &amp; Royal Weddings division or our Creative Media, IT &amp; Production house.
      </p>
    </header>

    <!-- TWO MAIN LUXURY CARDS -->
    <main class="relative z-10 mx-auto my-8 sm:my-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

      <!-- =====================================================================
           CARD 1 (FIRST PRIORITY): AASHIRWAAD WEDDINGS & MATRIMONY
      ====================================================================== -->
      <a
        href="/aashirwaad-matrimony/"
        class="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-[#FF8917]/75 bg-gradient-to-b from-[#2B0606] via-[#1A0202] to-[#110101] p-6 sm:p-8 shadow-[0_24px_70px_rgba(255,137,23,0.22)] transition-all duration-500 hover:-translate-y-2 hover:border-[#FF8917] hover:shadow-[0_32px_95px_rgba(255,137,23,0.38)]"
      >
        <!-- Glow -->
        <div class="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-[#FF8917]/20 blur-3xl transition-transform duration-700 group-hover:scale-125"></div>

        <div class="relative z-10 space-y-5">
          <!-- Top Badge Row -->
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-[#FF8917] px-3.5 py-1 font-poppins text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#1A0202] shadow-md">
              ★ #1 Priority · Flagship
            </span>
            <span class="font-poppins text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#FF8917]">
              Matrimony &amp; Weddings
            </span>
          </div>

          <!-- Visual Preview -->
          <div class="relative overflow-hidden rounded-2xl border border-[#FF8917]/40 aspect-[16/9] bg-black/50 shadow-lg">
            <img
              src="/aashirwaad-matrimony/herosection.jpg?v=3"
              alt="Aashirwaad Weddings & Matrimony"
              class="h-full w-full object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#1A0202]/85 via-transparent to-transparent"></div>
            <img
              src="/aashirwaad-matrimony/logo.png?v=6"
              alt="Aashirwaad Weddings Logo"
              class="absolute bottom-3 left-4 h-12 sm:h-14 w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)]"
            />
          </div>

          <!-- Content -->
          <div>
            <h2 class="font-playfair text-2xl sm:text-3xl font-bold text-white group-hover:text-[#FF8917] transition-colors">
              Aashirwaad Weddings &amp; Matrimony
            </h2>
            <p class="mt-2 font-poppins text-xs sm:text-sm text-white/75 leading-relaxed">
              India's First Matrimonial Platform with a Dowry-Free Zone — Verified Matches, VIP &amp; Community Weddings, Scheduled Family Meetups, Venues &amp; Wedding Management.
            </p>
          </div>

          <!-- Feature Chips -->
          <div class="flex flex-wrap gap-2">
            <span class="rounded-full border border-[#FF8917]/35 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              Dowry-Free Zone
            </span>
            <span class="rounded-full border border-[#FF8917]/35 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              Community Wedding
            </span>
            <span class="rounded-full border border-[#FF8917]/35 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              Venues &amp; Vendors
            </span>
            <span class="rounded-full border border-[#FF8917]/35 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              Family Meetups
            </span>
          </div>
        </div>

        <!-- CTA Button -->
        <div class="relative z-10 mt-6 pt-5 border-t border-[#FF8917]/25">
          <div class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF8917] to-[#E07107] px-6 py-3.5 font-poppins text-xs sm:text-sm font-extrabold text-[#1A0202] shadow-[0_8px_28px_rgba(255,137,23,0.45)] transition-all duration-300 group-hover:from-[#FFA23E] group-hover:to-[#FF8917]">
            <span>Enter Aashirwaad Weddings</span>
            <svg class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </a>

      <!-- =====================================================================
           CARD 2: YASHVI BAGGA PRODUCTIONS (FULL WEBSITE)
      ====================================================================== -->
      <a
        routerLink="/home"
        class="group relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-brand-gold/45 bg-gradient-to-b from-[#16120B] via-[#0E0B07] to-[#080705] p-6 sm:p-8 shadow-[0_24px_70px_rgba(212,175,55,0.14)] transition-all duration-500 hover:-translate-y-2 hover:border-brand-gold hover:shadow-[0_32px_95px_rgba(212,175,55,0.28)]"
      >
        <!-- Glow -->
        <div class="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-brand-gold/15 blur-3xl transition-transform duration-700 group-hover:scale-125"></div>

        <div class="relative z-10 space-y-5">
          <!-- Top Badge Row -->
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="inline-flex items-center gap-1.5 rounded-full border border-brand-gold/50 bg-brand-gold/15 px-3.5 py-1 font-poppins text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-brand-gold">
              Creative · IT · Production
            </span>
            <span class="font-poppins text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-white/60">
              Corporate &amp; Media
            </span>
          </div>

          <!-- Visual Preview -->
          <div class="relative overflow-hidden rounded-2xl border border-brand-gold/30 aspect-[16/9] bg-black/60 shadow-lg">
            <img
              src="/ShowcaseOfTheWeek.png"
              alt="Yashvi Bagga Productions"
              class="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"></div>
            <div class="absolute bottom-3 left-4 flex items-center gap-2.5">
              <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1 shadow-md">
                <img src="/LogoYB.png" alt="Yashvi Bagga Productions" class="h-full w-full object-contain" />
              </div>
              <div>
                <div class="font-playfair text-sm font-bold text-white leading-none">YASHVI BAGGA</div>
                <div class="font-poppins text-[9px] uppercase tracking-[0.25em] text-brand-gold mt-0.5">PRODUCTIONS</div>
              </div>
            </div>
          </div>

          <!-- Content -->
          <div>
            <h2 class="font-playfair text-2xl sm:text-3xl font-bold text-white group-hover:text-brand-gold transition-colors">
              Yashvi Bagga Productions
            </h2>
            <p class="mt-2 font-poppins text-xs sm:text-sm text-white/75 leading-relaxed">
              India's creative powerhouse for Brand Films, OTT Productions, Casting &amp; Talent, IT &amp; Digital Solutions, Workforce Outsourcing &amp; Vocational Training.
            </p>
          </div>

          <!-- Feature Chips -->
          <div class="flex flex-wrap gap-2">
            <span class="rounded-full border border-brand-gold/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              Creative Media &amp; OTT
            </span>
            <span class="rounded-full border border-brand-gold/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              IT Solutions
            </span>
            <span class="rounded-full border border-brand-gold/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              Casting &amp; Talent
            </span>
            <span class="rounded-full border border-brand-gold/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-white/85">
              Workforce &amp; Training
            </span>
          </div>
        </div>

        <!-- CTA Button -->
        <div class="relative z-10 mt-6 pt-5 border-t border-brand-gold/20">
          <div class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gold px-6 py-3.5 font-poppins text-xs sm:text-sm font-extrabold text-brand-black shadow-[0_8px_28px_rgba(212,175,55,0.35)] transition-all duration-300 group-hover:bg-white">
            <span>Enter Yashvi Bagga Productions</span>
            <svg class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </a>

    </main>

    <!-- Minimal Footer Note -->
    <footer class="relative z-10 mx-auto w-full max-w-6xl text-center font-poppins text-[11px] text-white/45">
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
        'Choose your destination — Aashirwaad Weddings & Matrimony or Yashvi Bagga Productions (Creative Media, IT Solutions, Casting, Workforce & Training).',
      url: 'https://ybproductions.co.in',
    });
  }
}
