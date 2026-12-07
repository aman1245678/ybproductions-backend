import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { HomeStatsComponent } from './sections/home-stats.component';
import { HomeServicesPreviewComponent } from './sections/home-services-preview.component';
import { HomeTalentSpotlightComponent } from './sections/home-talent-spotlight.component';
import { HomeFeaturedWorkComponent } from './sections/home-featured-work.component';
import { HomeWhyUsComponent } from './sections/home-why-us.component';
import { IndustriesComponent } from './sections/industries.component';
import { HomeTestimonialsPreviewComponent } from './sections/home-testimonials-preview.component';
import { HomeCtaComponent } from './sections/home-cta.component';

interface DivisionCard {
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  route: string;
  cta: string;
  accent: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    HomeStatsComponent,
    HomeServicesPreviewComponent,
    HomeTalentSpotlightComponent,
    HomeFeaturedWorkComponent,
    HomeWhyUsComponent,
    IndustriesComponent,
    HomeTestimonialsPreviewComponent,
    HomeCtaComponent,
  ],
  template: `
  <div class="bg-brand-black">
    <!-- =======================================================================
         LUXURY MULTI-DIVISION GATEWAY LANDING HERO
    ======================================================================== -->
    <section class="relative min-h-[100svh] overflow-hidden bg-brand-black text-brand-white pt-24 sm:pt-28 lg:pt-32 pb-16 lg:pb-24">
      <!-- Ambient Cinematic Glows -->
      <div class="absolute inset-0 bg-gradient-to-b from-brand-black via-[#120404]/95 to-brand-black"></div>
      <div class="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 h-[440px] w-[92vw] max-w-6xl rounded-full bg-gradient-to-r from-[#FF8917]/15 via-brand-gold/12 to-brand-pink/10 blur-[140px] opacity-80"></div>
      <div class="pointer-events-none absolute -left-24 top-48 h-80 w-80 rounded-full bg-brand-gold/10 blur-[120px]"></div>
      <div class="pointer-events-none absolute -right-24 top-64 h-80 w-80 rounded-full bg-[#FF8917]/10 blur-[120px]"></div>

      <div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <!-- TOP BADGE + COMPACT LUXURY HEADLINE -->
        <div class="mx-auto max-w-4xl text-center">
          <div class="flex justify-center opacity-0 animate-fade-in" style="animation-delay: 0.1s; animation-fill-mode: forwards;">
            <div class="inline-flex items-center gap-2 rounded-full border border-brand-gold/35 bg-brand-white/[0.04] px-4 py-1.5 shadow-[0_4px_24px_rgba(212,175,55,0.14)] backdrop-blur-md">
              <span class="flex h-2 w-2 rounded-full bg-[#FF8917] animate-pulse"></span>
              <span class="font-poppins text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">
                Yashvi Bagga Productions · Multi-Division Hub
              </span>
            </div>
          </div>

          <h1
            class="mt-5 font-playfair text-3xl sm:text-5xl md:text-6xl font-bold leading-[1.1] tracking-[-0.02em] text-brand-white opacity-0 animate-slide-up"
            style="animation-delay: 0.2s; animation-fill-mode: forwards;"
          >
            Choose Your Destination.
            <span class="block bg-gradient-to-r from-[#FF8917] via-brand-gold to-[#F7E7A9] bg-clip-text text-transparent italic mt-1">
              Experience Excellence.
            </span>
          </h1>

          <p
            class="mx-auto mt-4 max-w-2xl font-poppins text-xs sm:text-sm md:text-base font-light leading-relaxed text-brand-white/75 opacity-0 animate-slide-up"
            style="animation-delay: 0.3s; animation-fill-mode: forwards;"
          >
            Explore our flagship verticals — click any division card below to enter directly into Matrimony &amp; Royal Weddings, IT Solutions, Creative Media, Casting, Workforce, or Training.
          </p>
        </div>

        <!-- ===================================================================
             PRIORITY #1 SPOTLIGHT CARD: AASHIRWAAD WEDDINGS & MATRIMONY
        ==================================================================== -->
        <div
          class="mx-auto mt-10 max-w-6xl opacity-0 animate-slide-up"
          style="animation-delay: 0.4s; animation-fill-mode: forwards;"
        >
          <a
            href="/aashirwaad-matrimony/"
            class="group relative block overflow-hidden rounded-[2rem] border-2 border-[#FF8917]/65 bg-gradient-to-br from-[#2B0606] via-[#1A0202] to-[#0E0101] p-6 sm:p-8 lg:p-10 shadow-[0_24px_70px_rgba(255,137,23,0.18)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#FF8917] hover:shadow-[0_30px_90px_rgba(255,137,23,0.32)]"
          >
            <!-- Soft Royal Glow -->
            <div class="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#FF8917]/20 blur-3xl transition-transform duration-700 group-hover:scale-125"></div>
            <div class="pointer-events-none absolute -bottom-20 left-1/3 h-64 w-64 rounded-full bg-brand-gold/10 blur-3xl"></div>

            <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <!-- Left: Logo + Flagship Info -->
              <div class="lg:col-span-8 space-y-4 text-left">
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="inline-flex items-center gap-1.5 rounded-full bg-[#FF8917] px-3.5 py-1 font-poppins text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#1A0202] shadow-md">
                    ★ Featured · #1 Priority
                  </span>
                  <span class="inline-flex items-center rounded-full border border-[#FF8917]/40 bg-[#FF8917]/10 px-3 py-1 font-poppins text-[10px] sm:text-[11px] font-semibold text-[#FF8917]">
                    India's First Matrimonial Platform with a Dowry-Free Zone
                  </span>
                </div>

                <div class="flex flex-col sm:flex-row sm:items-center gap-4">
                  <img
                    src="/aashirwaad-matrimony/logo.png?v=6"
                    alt="Aashirwaad Weddings & Matrimony"
                    class="h-14 sm:h-16 w-auto object-contain self-start drop-shadow-[0_4px_18px_rgba(255,137,23,0.3)]"
                  />
                  <div>
                    <h2 class="font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-white group-hover:text-[#FF8917] transition-colors">
                      Aashirwaad Weddings &amp; Matrimony
                    </h2>
                    <p class="mt-1 font-poppins text-xs sm:text-sm text-brand-white/75 leading-relaxed max-w-2xl">
                      Verified brides &amp; grooms across Dowry-Free, Regular, Premium/VIP &amp; Community Wedding Zones — plus curated offline family meetups, luxury venues, and end-to-end wedding management.
                    </p>
                  </div>
                </div>

                <!-- Feature Pills -->
                <div class="flex flex-wrap gap-2 pt-1">
                  <span class="rounded-full border border-[#FF8917]/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-brand-white/85">
                    ✓ Dowry-Free &amp; VIP Zones
                  </span>
                  <span class="rounded-full border border-[#FF8917]/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-brand-white/85">
                    ✓ Community Weddings
                  </span>
                  <span class="rounded-full border border-[#FF8917]/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-brand-white/85">
                    ✓ Venues &amp; Wedding Vendors
                  </span>
                  <span class="rounded-full border border-[#FF8917]/30 bg-black/30 px-3 py-1 font-poppins text-[11px] text-brand-white/85">
                    ✓ Scheduled Family Meetups
                  </span>
                </div>
              </div>

              <!-- Right: Preview Image + Direct Enter CTA -->
              <div class="lg:col-span-4 flex flex-col items-stretch justify-between gap-4">
                <div class="relative overflow-hidden rounded-2xl border border-[#FF8917]/40 bg-black/40 aspect-[16/9] shadow-xl">
                  <img
                    src="/aashirwaad-matrimony/herosection.jpg?v=3"
                    alt="Aashirwaad Weddings Royal Couple"
                    class="h-full w-full object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div class="absolute inset-0 bg-gradient-to-t from-[#1A0202]/80 via-transparent to-transparent"></div>
                </div>

                <div class="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF8917] to-[#E07107] px-6 py-3.5 font-poppins text-xs sm:text-sm font-extrabold text-[#1A0202] shadow-[0_6px_26px_rgba(255,137,23,0.45)] transition-all duration-300 group-hover:from-[#FFA23E] group-hover:to-[#FF8917]">
                  <span>Enter Aashirwaad Weddings</span>
                  <svg class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>
          </a>
        </div>

        <!-- ===================================================================
             ALL OTHER DIVISIONS — CLICKABLE LUXURY CARDS GRID (3x2)
        ==================================================================== -->
        <div
          class="mx-auto mt-6 max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 opacity-0 animate-slide-up"
          style="animation-delay: 0.55s; animation-fill-mode: forwards;"
        >
          @for (card of divisionCards; track card.title) {
            <a
              [routerLink]="card.route"
              class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-brand-white/12 bg-gradient-to-b from-brand-white/[0.06] to-brand-white/[0.02] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-gold/60 hover:bg-brand-white/[0.08] hover:shadow-[0_20px_50px_rgba(212,175,55,0.16)]"
            >
              <!-- Accent Top Glow Line -->
              <div class="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity duration-300 group-hover:opacity-100" [ngClass]="card.accent"></div>

              <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 font-poppins text-[10px] font-bold uppercase tracking-widest text-brand-gold">
                    {{ card.tag }}
                  </span>
                  <span class="flex h-8 w-8 items-center justify-center rounded-full border border-brand-white/15 bg-brand-white/5 text-brand-white/70 transition-all duration-300 group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-black">
                    <svg class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </span>
                </div>

                <h3 class="font-playfair text-xl font-bold text-brand-white group-hover:text-brand-gold transition-colors">
                  {{ card.title }}
                </h3>

                <p class="mt-2 font-poppins text-xs leading-relaxed text-brand-white/70">
                  {{ card.description }}
                </p>

                <div class="mt-4 flex flex-wrap gap-1.5">
                  @for (item of card.highlights; track item) {
                    <span class="rounded-lg border border-brand-white/10 bg-black/30 px-2.5 py-1 font-poppins text-[10px] text-brand-white/75">
                      {{ item }}
                    </span>
                  }
                </div>
              </div>

              <div class="mt-5 pt-4 border-t border-brand-white/10 flex items-center justify-between font-poppins text-xs font-semibold text-brand-gold">
                <span>{{ card.cta }}</span>
                <span class="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </div>
            </a>
          }
        </div>

        <!-- QUICK SECONDARY BAR (APK + GET FEATURED) -->
        <div
          class="mx-auto mt-8 max-w-6xl flex flex-wrap items-center justify-center gap-3 opacity-0 animate-slide-up"
          style="animation-delay: 0.7s; animation-fill-mode: forwards;"
        >
          <a
            routerLink="/get-featured"
            class="inline-flex items-center gap-2 rounded-full border border-brand-white/25 bg-brand-white/5 px-5 py-2.5 font-poppins text-xs font-semibold text-brand-white hover:border-brand-gold hover:text-brand-gold transition-all"
          >
            <span>Get Featured in Our Roster</span>
            <span>→</span>
          </a>
          <a
            href="https://github.com/aman1245678/ybproductions-backend/releases/download/v1.02.3680000/YBP_VERSION_1.02.3680000.apk"
            download="YBP_VERSION_1.02.3680000.apk"
            class="inline-flex items-center gap-2 rounded-full border border-brand-pink/35 bg-brand-pink/10 px-5 py-2.5 font-poppins text-xs font-medium text-brand-white hover:border-brand-pink hover:bg-brand-pink/20 transition-all"
          >
            <svg class="h-4 w-4 text-brand-pink" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4"/>
            </svg>
            <span>Download Mobile App (APK)</span>
          </a>
        </div>

        <!-- HERO SHOWCASE PREVIEW FRAME (CENTERPIECE SCREEN) -->
        <div
          class="relative mx-auto mt-12 sm:mt-16 max-w-5xl opacity-0 animate-slide-up"
          style="animation-delay: 0.8s; animation-fill-mode: forwards;"
        >
          <div class="absolute -inset-1 sm:-inset-2 rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-b from-brand-gold/25 via-brand-pink/15 to-transparent blur-2xl opacity-60"></div>

          <div class="relative overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] border border-brand-gold/30 bg-brand-dark/80 p-2 sm:p-3.5 shadow-[0_30px_90px_rgba(0,0,0,0.85)] backdrop-blur-xl">
            <div class="mb-2.5 flex items-center justify-between px-3 pt-1">
              <div class="flex items-center gap-2">
                <span class="h-2.5 w-2.5 rounded-full bg-red-500/80"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-amber-500/80"></span>
                <span class="h-2.5 w-2.5 rounded-full bg-emerald-500/80"></span>
                <span class="ml-2 font-poppins text-[10px] uppercase tracking-[0.25em] text-brand-white/40">
                  YBP Cinema Studio · Live Production
                </span>
              </div>
              <div class="hidden sm:flex items-center gap-2 text-[10px] font-poppins text-brand-gold/80">
                <span class="h-1.5 w-1.5 rounded-full bg-brand-gold animate-ping"></span>
                <span>Active Roster 2026</span>
              </div>
            </div>

            <figure class="relative overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem] bg-brand-black">
              <img
                src="/ShowcaseOfTheWeek.png"
                alt="Showcase of the Week — Talent. Creativity. Opportunity. Only at Yashvi Bagga Productions."
                class="block w-full h-auto max-h-[580px] object-cover object-top transition-transform duration-700 hover:scale-[1.015]"
              />

              <div class="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 rounded-2xl border border-brand-white/15 bg-brand-black/85 px-4 sm:px-5 py-3 sm:py-3.5 shadow-2xl backdrop-blur-md animate-float">
                <div class="flex items-center gap-2">
                  <span class="flex h-2 w-2 rounded-full bg-brand-gold animate-ping"></span>
                  <p class="font-poppins text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-gold">Now Casting</p>
                </div>
                <p class="mt-1 font-playfair text-sm sm:text-base font-semibold text-brand-white">Models · Actors · Influencers</p>
                <p class="mt-0.5 font-poppins text-[10px] text-brand-white/60">Pan-India Auditions Open</p>
              </div>

              <div class="absolute top-4 right-4 sm:top-6 sm:right-6 hidden sm:flex items-center gap-2.5 rounded-full border border-brand-gold/30 bg-brand-black/80 px-4 py-2 shadow-xl backdrop-blur-md">
                <div class="flex h-6 w-6 items-center justify-center rounded-full bg-brand-gold text-brand-black font-bold text-xs">
                  ✓
                </div>
                <div>
                  <p class="font-poppins text-[10px] uppercase tracking-[0.15em] text-brand-gold font-bold">Verified Production</p>
                  <p class="font-poppins text-[9px] text-brand-white/50">Yashvi Bagga Productions</p>
                </div>
              </div>
            </figure>
          </div>
        </div>

        <!-- BOTTOM HIGHLIGHT BAR -->
        <div class="mx-auto mt-10 sm:mt-14 max-w-5xl grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <div class="rounded-2xl border border-brand-white/10 bg-brand-white/[0.03] p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/30 hover:bg-brand-gold/[0.03]">
            <p class="font-playfair text-xl sm:text-2xl font-bold text-brand-gold">500+</p>
            <p class="mt-1 font-poppins text-[11px] uppercase tracking-wider text-brand-white/60">Talents Casted</p>
          </div>
          <div class="rounded-2xl border border-brand-white/10 bg-brand-white/[0.03] p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/30 hover:bg-brand-gold/[0.03]">
            <p class="font-playfair text-xl sm:text-2xl font-bold text-brand-white">120+</p>
            <p class="mt-1 font-poppins text-[11px] uppercase tracking-wider text-brand-white/60">Campaigns Produced</p>
          </div>
          <div class="rounded-2xl border border-brand-white/10 bg-brand-white/[0.03] p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/30 hover:bg-brand-gold/[0.03]">
            <p class="font-playfair text-xl sm:text-2xl font-bold text-brand-gold">50M+</p>
            <p class="mt-1 font-poppins text-[11px] uppercase tracking-wider text-brand-white/60">Digital Reach</p>
          </div>
          <div class="rounded-2xl border border-brand-white/10 bg-brand-white/[0.03] p-4 text-center backdrop-blur-sm transition-all duration-300 hover:border-brand-gold/30 hover:bg-brand-gold/[0.03]">
            <p class="font-playfair text-xl sm:text-2xl font-bold text-brand-white">100%</p>
            <p class="mt-1 font-poppins text-[11px] uppercase tracking-wider text-brand-white/60">Pan-India Support</p>
          </div>
        </div>

      </div>
    </section>

    <app-home-stats />
    <app-home-services-preview />
    <app-home-talent-spotlight />
    <app-home-featured-work />
    <app-home-why-us />
    <app-industries />
    <app-home-testimonials-preview />
    <app-home-cta />
  </div>
  `,
})
export class HomeComponent implements OnInit {
  private readonly seoService = inject(SeoService);

  readonly divisionCards: DivisionCard[] = [
    {
      title: 'IT & Digital Solutions',
      tag: 'Technology',
      description:
        'Enterprise websites, mobile apps, custom CRM platforms, automation & cloud engineering built for scale.',
      highlights: ['Web & Apps', 'Custom CRM', 'Digital Growth'],
      route: '/it-solutions',
      cta: 'Explore IT Solutions',
      accent: 'bg-gradient-to-r from-sky-400 via-brand-gold to-transparent',
    },
    {
      title: 'Creative Media & Productions',
      tag: 'Media & Films',
      description:
        'High-fashion campaigns, commercial brand films, OTT productions, ad shoots & influencer storytelling.',
      highlights: ['Brand Films', 'OTT & Ads', 'Influencers'],
      route: '/services/creative-media',
      cta: 'Explore Creative Media',
      accent: 'bg-gradient-to-r from-brand-gold via-amber-300 to-transparent',
    },
    {
      title: 'Casting & Talent Hub',
      tag: 'Casting',
      description:
        'Pan-India casting for films, television, OTT web series, fashion models, anchors & digital creators.',
      highlights: ['Actors & Models', 'Film / TV Crew', 'Auditions'],
      route: '/casting-services',
      cta: 'Enter Casting Hub',
      accent: 'bg-gradient-to-r from-brand-pink via-rose-400 to-transparent',
    },
    {
      title: 'Workforce & Manpower',
      tag: 'Staffing',
      description:
        'Reliable corporate staffing, dedicated managed teams & pan-India talent outsourcing for enterprises.',
      highlights: ['Corporate Staffing', 'Managed Teams', 'Pan-India'],
      route: '/workforce-solutions',
      cta: 'Explore Workforce',
      accent: 'bg-gradient-to-r from-emerald-400 via-brand-gold to-transparent',
    },
    {
      title: 'Vocational Training & Academy',
      tag: 'Skill Academy',
      description:
        'Industry-ready workshops, media & acting mentorship, corporate upskilling & career placement support.',
      highlights: ['Workshops', 'Mentorship', 'Certification'],
      route: '/vocational-training',
      cta: 'Explore Training',
      accent: 'bg-gradient-to-r from-purple-400 via-brand-gold to-transparent',
    },
    {
      title: 'Business Queries & Portfolio',
      tag: 'Collaborate',
      description:
        'View our flagship campaigns or connect directly with our leadership desk for brand & corporate partnerships.',
      highlights: ['Direct Desk', 'Brand Tie-Ups', 'Portfolio'],
      route: '/portfolio',
      cta: 'View Portfolio & Work',
      accent: 'bg-gradient-to-r from-amber-400 via-brand-gold to-transparent',
    },
  ];

  ngOnInit(): void {
    this.seoService.updateMetaTags({
      title: 'Home | YASHVI BAGGA PRODUCTIONS',
      description:
        'Yashvi Bagga Productions — Aashirwaad Weddings & Matrimony, IT Solutions, Creative Media, Casting, Workforce & Vocational Training across India.',
      url: 'https://ybproductions.co.in',
    });
  }
}
