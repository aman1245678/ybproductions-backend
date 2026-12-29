import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { SeoService } from '../../../core/services/seo.service';

interface SolutionPillar {
  id: string;
  code: string;
  shortTitle: string;
  title: string;
  summary: string;
  highlights: string[];
  deliverables: { name: string; detail: string }[];
}

@Component({
  selector: 'app-it-solutions',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="bg-[#F8FAFC] text-[#0F172A] font-poppins">
      <!-- 1. ENTERPRISE CORPORATE HERO (ITSIPL-INSPIRED CLEAN NAVY) -->
      <section class="relative overflow-hidden bg-gradient-to-br from-[#08152B] via-[#0F2447] to-[#163360] text-white pt-28 pb-16 sm:pt-32 sm:pb-20">
        <!-- Subtle Enterprise Grid -->
        <div
          class="pointer-events-none absolute inset-0 opacity-[0.07]"
          style="background-image: linear-gradient(to right, #93C5FD 1px, transparent 1px), linear-gradient(to bottom, #93C5FD 1px, transparent 1px); background-size: 48px 48px;"
        ></div>
        <div class="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#2563EB]/25 blur-[110px]"></div>

        <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-wrap items-center justify-between gap-3 mb-8 text-xs text-blue-200/80">
            <a routerLink="/" class="inline-flex items-center gap-1.5 hover:text-white transition-colors font-medium">
              <span>← Back to All Segments</span>
            </a>
            <span class="uppercase tracking-[0.2em] text-[11px] font-semibold text-blue-300">
              Yashvi Bagga Productions · IT Services Division
            </span>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div class="lg:col-span-7 space-y-5">
              <span class="inline-flex items-center gap-2 rounded-full bg-white/10 border border-blue-300/30 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-blue-200">
                <span class="h-1.5 w-1.5 rounded-full bg-sky-400"></span>
                Enterprise IT · Security · Cloud · Digital
              </span>

              <h1 class="font-playfair text-3xl sm:text-5xl font-bold leading-tight text-white">
                Reliable IT Solutions &amp;
                <span class="text-sky-300"> Digital Infrastructure</span>
                for Modern Organisations
              </h1>

              <p class="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-2xl">
                We help businesses design, secure, and manage their complete technology ecosystem — from custom websites, mobile apps, and CRM portals to cybersecurity, cloud hosting, backup &amp; disaster recovery, and ongoing managed IT support.
              </p>

              <div class="flex flex-wrap items-center gap-3 pt-2">
                <a
                  routerLink="/hire/it"
                  class="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition-all"
                >
                  <span>Request IT Consultation</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                <a
                  routerLink="/contact"
                  class="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 hover:bg-white/15 px-6 py-3 text-sm font-semibold text-white transition-all"
                >
                  <span>Contact Our IT Desk</span>
                </a>
              </div>
            </div>

            <!-- Right Corporate Focus Card -->
            <div class="lg:col-span-5">
              <div class="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-6 space-y-4 shadow-2xl">
                <div class="flex items-center justify-between border-b border-white/10 pb-3">
                  <span class="text-xs font-bold uppercase tracking-wider text-sky-300">Core IT Focus Areas</span>
                  <span class="text-[11px] text-slate-300">New Delhi, India</span>
                </div>
                <div class="space-y-3">
                  @for (pillar of pillars; track pillar.id) {
                    <button
                      type="button"
                      (click)="selectPillar(pillar.id)"
                      class="w-full text-left flex items-start gap-3 rounded-xl p-3 transition-all cursor-pointer"
                      [class]="selectedPillarId === pillar.id ? 'bg-white/15 border border-sky-400/50' : 'bg-white/[0.03] border border-white/10 hover:bg-white/10'"
                    >
                      <span class="text-xs font-bold text-sky-300 bg-sky-400/15 px-2 py-1 rounded-md shrink-0">{{ pillar.code }}</span>
                      <div>
                        <p class="text-sm font-semibold text-white">{{ pillar.title }}</p>
                        <p class="text-[11px] text-slate-300 line-clamp-1 mt-0.5">{{ pillar.summary }}</p>
                      </div>
                    </button>
                  }
                </div>
              </div>
            </div>
          </div>

          <!-- 4-Column Clean Assurance Strip -->
          <div class="mt-12 pt-8 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-4">
            @for (item of assurances; track item.title) {
              <div class="rounded-xl bg-white/[0.05] border border-white/10 px-4 py-3.5">
                <p class="text-sm font-bold text-sky-300">{{ item.title }}</p>
                <p class="text-xs text-slate-300 mt-0.5">{{ item.desc }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- 2. FOUR CORE SOLUTION PILLARS (CRISP CORPORATE CARDS) -->
      <section class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-[#2563EB]">
            Our Solutions
          </span>
          <h2 class="font-playfair text-2xl sm:text-4xl font-bold text-[#0F172A] mt-2">
            Comprehensive IT &amp; Security Portfolio
          </h2>
          <p class="text-sm text-slate-600 mt-3 leading-relaxed">
            Structured, vendor-neutral technology solutions designed to keep your organisation secure, connected, and ready for scale.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (pillar of pillars; track pillar.id) {
            <div class="bg-white rounded-2xl border border-slate-200 hover:border-[#2563EB]/60 p-6 sm:p-7 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between gap-2 mb-4">
                  <span class="inline-flex items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8] font-bold text-xs px-3 py-1">
                    Pillar {{ pillar.code }}
                  </span>
                  <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    {{ pillar.shortTitle }}
                  </span>
                </div>

                <h3 class="font-playfair text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {{ pillar.title }}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                  {{ pillar.summary }}
                </p>

                <ul class="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  @for (point of pillar.highlights; track point) {
                    <li class="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <svg class="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                      </svg>
                      <span>{{ point }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  type="button"
                  (click)="selectPillar(pillar.id)"
                  class="text-xs font-semibold text-slate-500 hover:text-[#2563EB] transition cursor-pointer"
                >
                  View Detailed Scope ↓
                </button>
                <a
                  routerLink="/hire/it"
                  class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] hover:text-[#1E40AF] transition"
                >
                  <span>Enquire Now</span>
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          }
        </div>
      </section>

      <!-- 3. INTERACTIVE SOLUTIONS DETAIL EXPLORER -->
      <section class="py-14 sm:py-16 bg-white border-y border-slate-200 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
          <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                Solution Breakdown
              </span>
              <h2 class="font-playfair text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
                Explore Service Deliverables
              </h2>
            </div>

            <!-- Clean Tabs -->
            <div class="flex flex-wrap gap-2">
              @for (pillar of pillars; track pillar.id) {
                <button
                  type="button"
                  (click)="selectPillar(pillar.id)"
                  class="px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer"
                  [class]="selectedPillarId === pillar.id ? 'bg-[#0F2447] text-white shadow-xs' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'"
                >
                  {{ pillar.shortTitle }}
                </button>
              }
            </div>
          </div>

          @if (activePillar) {
            <div class="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 sm:p-8">
              <div class="mb-6">
                <h3 class="font-playfair text-xl sm:text-2xl font-bold text-[#0F2447]">
                  {{ activePillar.title }}
                </h3>
                <p class="text-sm text-slate-600 mt-1">{{ activePillar.summary }}</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                @for (del of activePillar.deliverables; track del.name) {
                  <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
                    <h4 class="text-sm font-bold text-[#0F172A] mb-1.5">{{ del.name }}</h4>
                    <p class="text-xs text-slate-600 leading-relaxed">{{ del.detail }}</p>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </section>

      <!-- 4. STRUCTURED DELIVERY METHODOLOGY -->
      <section class="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div class="text-center max-w-2xl mx-auto mb-12">
          <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
            How We Work
          </span>
          <h2 class="font-playfair text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
            Structured IT Implementation Process
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          @for (step of workflowSteps; track step.phase; let i = $index) {
            <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs">
              <div class="flex items-center gap-3 mb-4">
                <span class="w-9 h-9 rounded-lg bg-[#0F2447] text-white font-bold text-xs flex items-center justify-center">
                  0{{ i + 1 }}
                </span>
                <span class="text-[11px] font-bold uppercase tracking-wider text-[#2563EB]">
                  {{ step.phase }}
                </span>
              </div>
              <h3 class="font-playfair text-lg font-bold text-[#0F172A] mb-2">{{ step.title }}</h3>
              <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">{{ step.description }}</p>
            </div>
          }
        </div>
      </section>

      <!-- 5. TECHNOLOGY & PLATFORM ECOSYSTEM -->
      <section class="py-14 bg-white border-t border-slate-200 px-4 sm:px-6 lg:px-8">
        <div class="max-w-7xl mx-auto">
          <div class="text-center max-w-2xl mx-auto mb-10">
            <span class="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
              Technology Ecosystem
            </span>
            <h2 class="font-playfair text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
              Platforms &amp; Technologies We Work With
            </h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            @for (cat of techCategories; track cat.name) {
              <div class="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-5">
                <h3 class="text-sm font-bold text-[#0F2447] uppercase tracking-wider mb-3 pb-2 border-b border-slate-200">
                  {{ cat.name }}
                </h3>
                <div class="flex flex-wrap gap-2">
                  @for (tech of cat.technologies; track tech) {
                    <span class="rounded-md bg-white border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {{ tech }}
                    </span>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- 6. CLEAN ENTERPRISE CONSULTATION CTA -->
      <section class="py-16 px-4 sm:px-6 lg:px-8 bg-[#0B1B36] text-white">
        <div class="max-w-4xl mx-auto text-center space-y-5">
          <span class="text-xs font-bold uppercase tracking-[0.22em] text-sky-300">
            Ready to Modernise Your IT?
          </span>
          <h2 class="font-playfair text-2xl sm:text-4xl font-bold">
            Let&apos;s Discuss Your Organisation&apos;s Technology Requirements
          </h2>
          <p class="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Whether you need a high-performance web platform, enterprise security, cloud infrastructure, or dedicated IT maintenance, our team delivers structured, dependable solutions.
          </p>
          <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              routerLink="/hire/it"
              class="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition"
            >
              <span>Schedule IT Consultation</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              routerLink="/contact"
              class="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 hover:bg-white/15 px-7 py-3.5 text-sm font-semibold text-white transition"
            >
              <span>Contact Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `],
})
export class ItSolutionsComponent implements OnInit {
  private readonly seoService = inject(SeoService);
  private readonly router = inject(Router);

  selectedPillarId = 'software';

  assurances = [
    { title: 'Security-First', desc: 'Data protection, access control & compliance' },
    { title: 'End-to-End Delivery', desc: 'Consultancy, architecture, deployment & AMC' },
    { title: 'Business Continuity', desc: 'Automated backup & disaster recovery planning' },
    { title: 'Dedicated Support', desc: 'Responsive SLA-backed technical assistance' },
  ];

  pillars: SolutionPillar[] = [
    {
      id: 'software',
      code: '01',
      shortTitle: 'Web & Apps',
      title: 'Web, Mobile & Custom Application Engineering',
      summary:
        'Responsive corporate websites, custom Android/iOS apps, e-commerce platforms, and tailored CRM/LMS/ERP portals built for reliability and usability.',
      highlights: [
        'Corporate, Portfolio & E-Commerce Website Design & Development',
        'Custom Android & iOS Mobile Applications',
        'CRM, LMS, ERP, Booking & Lead Management Portals',
        'UI/UX Optimisation & Performance Tuning',
      ],
      deliverables: [
        { name: 'Corporate Websites', detail: 'Fast, SEO-ready, mobile-responsive web presence aligned to your brand.' },
        { name: 'Mobile Apps', detail: 'Native and cross-platform Android & iOS apps with clean user journeys.' },
        { name: 'Business Portals', detail: 'Custom CRM, ERP, LMS, and workflow automation systems.' },
        { name: 'E-Commerce Stores', detail: 'Secure payment gateways, inventory sync, and order tracking.' },
      ],
    },
    {
      id: 'security',
      code: '02',
      shortTitle: 'Cybersecurity',
      title: 'Cybersecurity & Data Protection Solutions',
      summary:
        'Multi-layered network, endpoint, email, and cloud security frameworks designed to protect business data and prevent unauthorised access.',
      highlights: [
        'Next-Generation Firewalls (NGFW), UTM & Zero-Trust Access',
        'Endpoint Protection, Anti-Malware & Threat Monitoring',
        'Email Security, Anti-Spam & Data Loss Prevention (DLP)',
        'Security Audits, SSL & Role-Based Access Governance',
      ],
      deliverables: [
        { name: 'Network Security', detail: 'Gateway firewall setup, VPN access, and intrusion prevention.' },
        { name: 'Endpoint Defence', detail: 'Centralised protection across office desktops, laptops, and servers.' },
        { name: 'Data Loss Prevention', detail: 'Policies and encryption to prevent accidental or unauthorised leaks.' },
        { name: 'Email & Web Security', detail: 'Anti-phishing filters, secure email gateways, and MFA.' },
      ],
    },
    {
      id: 'infrastructure',
      code: '03',
      shortTitle: 'Cloud & Infra',
      title: 'Cloud, Hosting & IT Infrastructure',
      summary:
        'Scalable cloud environments, managed web hosting, business email setup, server architecture, and reliable office networking.',
      highlights: [
        'Cloud Deployment & Migration (AWS, Azure, Managed VPS)',
        'Domain Management, SSL, Web Hosting & Business Email',
        'Server Setup, Virtualization & High Availability',
        'Office Networking, Routers, Switches & Wireless LAN',
      ],
      deliverables: [
        { name: 'Cloud Hosting', detail: 'Managed cloud servers, load balancing, and CI/CD pipelines.' },
        { name: 'Business Email', detail: 'Professional domain email setup with Microsoft 365 & Google Workspace.' },
        { name: 'IT Infrastructure', detail: 'Structured server, storage, and virtualization setup for offices.' },
        { name: 'Network Management', detail: 'Reliable LAN/WLAN setup with uptime and performance monitoring.' },
      ],
    },
    {
      id: 'managed',
      code: '04',
      shortTitle: 'Backup & Support',
      title: 'Backup, Disaster Recovery & Managed IT Services',
      summary:
        'Proactive maintenance, automated backups, disaster recovery readiness, and ongoing technical consultancy so your operations never stall.',
      highlights: [
        'Automated Server, Database & Endpoint Cloud Backups',
        'Business Continuity & Disaster Recovery (DR) Planning',
        'Annual Maintenance (AMC), Patching & Uptime Monitoring',
        'IT Strategy Consultancy & Staff Administrative Training',
      ],
      deliverables: [
        { name: 'Automated Backups', detail: 'Scheduled encrypted backups for databases, servers, and workstations.' },
        { name: 'Disaster Recovery', detail: 'Tested recovery workflows to minimise downtime during incidents.' },
        { name: 'Managed AMC Support', detail: 'Regular updates, security patches, bug fixes, and helpdesk care.' },
        { name: 'IT Consultancy', detail: 'Technology roadmaps, vendor evaluation, and team onboarding.' },
      ],
    },
  ];

  workflowSteps = [
    {
      phase: 'Discovery',
      title: 'IT Audit & Assessment',
      description: 'We review your current systems, security posture, and operational goals to define a clear scope.',
    },
    {
      phase: 'Architecture',
      title: 'Solution Design',
      description: 'We design a secure, scalable, cost-effective blueprint aligned with industry best practices.',
    },
    {
      phase: 'Deployment',
      title: 'Implementation & Testing',
      description: 'Structured development, migration, and security hardening with minimal business disruption.',
    },
    {
      phase: 'Support',
      title: 'Monitoring & AMC',
      description: 'Proactive backups, performance monitoring, updates, and responsive post-deployment support.',
    },
  ];

  techCategories = [
    {
      name: 'Web & Mobile',
      technologies: ['Angular', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Android / iOS'],
    },
    {
      name: 'Backend & Data',
      technologies: ['Node.js', 'Python', '.NET / C#', 'PostgreSQL', 'MongoDB', 'Redis'],
    },
    {
      name: 'Cloud & Infra',
      technologies: ['AWS', 'Microsoft Azure', 'Docker', 'Linux / Windows Server', 'Microsoft 365', 'Google Workspace'],
    },
    {
      name: 'Security & Continuity',
      technologies: ['NGFW / VPN', 'Endpoint Security', 'Zero-Trust Access', 'Automated Backups', 'SSL / TLS', 'SIEM Monitoring'],
    },
  ];

  get activePillar(): SolutionPillar | undefined {
    return this.pillars.find((p) => p.id === this.selectedPillarId) ?? this.pillars[0];
  }

  selectPillar(id: string): void {
    this.selectedPillarId = id;
  }

  ngOnInit(): void {
    const currentPath = this.router.url.split('?')[0];
    const pageUrl = currentPath.startsWith('/services/')
      ? 'https://ybproductions.co.in/services/it-solutions'
      : 'https://ybproductions.co.in/it-solutions';

    this.seoService.updateMetaTags({
      title: 'IT Services & Digital Infrastructure | YASHVI BAGGA PRODUCTIONS',
      description:
        'Enterprise IT solutions including web & mobile development, cybersecurity, cloud infrastructure, backup & disaster recovery, and managed IT support.',
      url: pageUrl,
    });
  }
}
