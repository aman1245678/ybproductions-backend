import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';

@Component({
  selector: 'app-gateway',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="relative min-h-[100svh] w-full overflow-hidden bg-[#0A0202] text-white flex flex-col justify-between px-4 sm:px-6 lg:px-8 py-6 sm:py-8 select-none">
    <!-- Rich Luxury Ambient Background -->
    <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,137,23,0.16)_0%,_rgba(26,2,2,0.92)_48%,_#080202_100%)]"></div>
    <div class="pointer-events-none absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#FF8917 1px, transparent 1px); background-size: 28px 28px;"></div>
    <div class="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#FF8917]/20 blur-[120px]"></div>
    <div class="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-brand-gold/20 blur-[120px]"></div>

    <!-- Clean Minimal Header: ONLY "WELCOME" + "Choose Your Segment" -->
    <header class="relative z-10 mx-auto w-full max-w-6xl text-center">
      <div class="inline-flex items-center gap-2 rounded-full border border-[#FF8917]/45 bg-white/[0.04] px-4 py-1 backdrop-blur-md shadow-[0_0_20px_rgba(255,137,23,0.15)]">
        <span class="h-1.5 w-1.5 rounded-full bg-[#FF8917] animate-pulse"></span>
        <span class="font-poppins text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.32em] text-brand-gold">
          Welcome
        </span>
      </div>

      <h1 class="mt-3 font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        Choose Your
        <span class="bg-gradient-to-r from-[#FF8917] via-brand-gold to-[#F7E7A9] bg-clip-text text-transparent italic">
          Segment
        </span>
      </h1>
    </header>

    <!-- 4 COMPACT LUXURY SEGMENT CARDS (Heading & Button at TOP, Image Below) -->
    <main class="relative z-10 mx-auto my-6 w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-stretch">

      <!-- 1. MEDIA SERVICES -->
      <a
        routerLink="/home"
        class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand-gold/40 bg-gradient-to-b from-[#1A130B]/95 via-[#110C07]/95 to-[#090604] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-[0_22px_60px_rgba(212,175,55,0.28)]"
      >
        <!-- Top Heading + Action Button -->
        <div class="relative z-10 space-y-2.5 mb-3.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-poppins text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold/80">
              01 · Studio
            </span>
          </div>
          <h2 class="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-brand-gold transition-colors leading-snug">
            Media Services
          </h2>
          <div class="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-gold px-4 py-2 font-poppins text-[11px] font-extrabold text-brand-black shadow-[0_4px_16px_rgba(212,175,55,0.3)] transition-all duration-300 group-hover:bg-white">
            <span>Explore Media</span>
            <svg class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>

        <!-- Bottom Image -->
        <div class="relative overflow-hidden rounded-2xl border border-brand-gold/30 h-40 sm:h-44 bg-black/60">
          <img
            src="/segment-media.jpg"
            alt="Media Services"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <p class="absolute bottom-2.5 left-3 right-3 font-poppins text-[10px] text-white/85 leading-snug">
            Brand Films · OTT · Casting · Campaigns
          </p>
        </div>
      </a>

      <!-- 2. MATRIMONIAL SERVICES -->
      <a
        href="/aashirwaad-matrimony/"
        class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#FF8917]/70 bg-gradient-to-b from-[#2B0606]/95 via-[#1A0202]/95 to-[#100101] p-4 shadow-[0_14px_45px_rgba(255,137,23,0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF8917] hover:shadow-[0_24px_65px_rgba(255,137,23,0.38)]"
      >
        <!-- Top Heading + Action Button -->
        <div class="relative z-10 space-y-2.5 mb-3.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-poppins text-[9px] font-bold uppercase tracking-[0.2em] text-[#FF8917]">
              02 · Aashirwaad
            </span>
          </div>
          <h2 class="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-[#FF8917] transition-colors leading-snug">
            Matrimonial Services
          </h2>
          <div class="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF8917] to-[#E07107] px-4 py-2 font-poppins text-[11px] font-extrabold text-[#1A0202] shadow-[0_4px_18px_rgba(255,137,23,0.4)] transition-all duration-300 group-hover:from-[#FFA23E] group-hover:to-[#FF8917]">
            <span>Begin Your Journey</span>
            <svg class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>

        <!-- Bottom Image -->
        <div class="relative overflow-hidden rounded-2xl border border-[#FF8917]/40 h-40 sm:h-44 bg-black/60">
          <img
            src="/aashirwaad-matrimony/herosection.jpg?v=3"
            alt="Matrimonial Services"
            class="h-full w-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-[#1A0202]/85 via-transparent to-transparent"></div>
          <p class="absolute bottom-2.5 left-3 right-3 font-poppins text-[10px] text-white/85 leading-snug">
            Verified Matches · Community Weddings · Venues
          </p>
        </div>
      </a>

      <!-- 3. IT SERVICES -->
      <a
        routerLink="/it-solutions"
        class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand-gold/40 bg-gradient-to-b from-[#16130D]/95 via-[#0F0C08]/95 to-[#080604] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-[0_22px_60px_rgba(212,175,55,0.28)]"
      >
        <!-- Top Heading + Action Button -->
        <div class="relative z-10 space-y-2.5 mb-3.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-poppins text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold/80">
              03 · Technology
            </span>
          </div>
          <h2 class="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-brand-gold transition-colors leading-snug">
            IT Services
          </h2>
          <div class="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-gold px-4 py-2 font-poppins text-[11px] font-extrabold text-brand-black shadow-[0_4px_16px_rgba(212,175,55,0.3)] transition-all duration-300 group-hover:bg-white">
            <span>Explore Services</span>
            <svg class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>

        <!-- Bottom Image -->
        <div class="relative overflow-hidden rounded-2xl border border-brand-gold/30 h-40 sm:h-44 bg-black/60">
          <img
            src="/segment-it.jpg"
            alt="IT Services"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <p class="absolute bottom-2.5 left-3 right-3 font-poppins text-[10px] text-white/85 leading-snug">
            Web &amp; Mobile Apps · Custom CRM · Cloud
          </p>
        </div>
      </a>

      <!-- 4. EMPLOYMENT SERVICES -->
      <a
        routerLink="/workforce-solutions"
        class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand-gold/40 bg-gradient-to-b from-[#16130D]/95 via-[#0F0C08]/95 to-[#080604] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold hover:shadow-[0_22px_60px_rgba(212,175,55,0.28)]"
      >
        <!-- Top Heading + Action Button -->
        <div class="relative z-10 space-y-2.5 mb-3.5">
          <div class="flex items-center justify-between gap-2">
            <span class="font-poppins text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold/80">
              04 · Workforce
            </span>
          </div>
          <h2 class="font-playfair text-lg sm:text-xl font-bold text-white group-hover:text-brand-gold transition-colors leading-snug">
            Employment Services
          </h2>
          <div class="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-brand-gold px-4 py-2 font-poppins text-[11px] font-extrabold text-brand-black shadow-[0_4px_16px_rgba(212,175,55,0.3)] transition-all duration-300 group-hover:bg-white">
            <span>Explore Careers</span>
            <svg class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>

        <!-- Bottom Image -->
        <div class="relative overflow-hidden rounded-2xl border border-brand-gold/30 h-40 sm:h-44 bg-black/60">
          <img
            src="/segment-employment.jpg"
            alt="Employment Services"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <p class="absolute bottom-2.5 left-3 right-3 font-poppins text-[10px] text-white/85 leading-snug">
            Corporate Staffing · Placement · Training
          </p>
        </div>
      </a>

    </main>

    <!-- Minimal Footer -->
    <footer class="relative z-10 mx-auto w-full max-w-6xl text-center font-poppins text-[10px] text-white/45">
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
      title: 'Welcome | Choose Your Segment',
      description:
        'Media Services, Matrimonial Services, IT Services & Employment Services.',
      url: 'https://ybproductions.co.in',
    });
  }
}
