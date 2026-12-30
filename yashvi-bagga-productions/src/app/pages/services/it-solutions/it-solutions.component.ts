import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ScrollAnimationDirective } from '../../../shared/directives/scroll-animation.directive';
import { SectionHeaderComponent } from '../../../shared/components/section-header/section-header.component';
import { SeoService } from '../../../core/services/seo.service';

@Component({
  selector: 'app-it-solutions',
  standalone: true,
  imports: [CommonModule, RouterLink, ScrollAnimationDirective, SectionHeaderComponent],
  template: `
    <!-- HERO SECTION -->
    <section class="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div class="absolute inset-0 bg-brand-black">
        <div class="absolute inset-0 bg-gradient-to-b from-brand-black/70 via-transparent to-brand-black"></div>

        <!-- Animated gradient glows -->
        <div class="absolute top-20 right-16 w-64 h-64 rounded-full bg-brand-gold/15 opacity-50 pointer-events-none" style="filter: blur(100px);"></div>
        <div class="absolute bottom-16 left-12 w-64 h-64 rounded-full bg-brand-gold/10 opacity-45 pointer-events-none" style="filter: blur(90px);"></div>

        <!-- Tech grid pattern -->
        <div class="absolute inset-0 opacity-5" style="background-image: linear-gradient(0deg, transparent 24%, rgba(212, 175, 55, 0.08) 25%, rgba(212, 175, 55, 0.08) 26%, transparent 27%, transparent 74%, rgba(212, 175, 55, 0.08) 75%, rgba(212, 175, 55, 0.08) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(212, 175, 55, 0.08) 25%, rgba(212, 175, 55, 0.08) 26%, transparent 27%, transparent 74%, rgba(212, 175, 55, 0.08) 75%, rgba(212, 175, 55, 0.08) 76%, transparent 77%, transparent); background-size: 50px 50px;"></div>
      </div>

      <div class="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32">
        <span class="inline-block text-brand-gold font-poppins text-sm tracking-[4px] uppercase mb-4 animate-fade-in">Web · Mobile Apps · IT Resources</span>
        <h1 class="heading-xl text-brand-white mb-6 animate-slide-up">
          IT Solutions &amp;
          <span class="bg-gradient-to-r from-brand-gold via-[#F7E7A9] to-brand-gold bg-clip-text text-transparent italic"> Digital Resources</span>
        </h1>
        <p class="body-lg text-brand-white/60 max-w-3xl mx-auto animate-slide-up" style="animation-delay: 0.3s;">
          Website &amp; mobile app development, custom web applications, cloud &amp; hosting, plus dedicated IT manpower &amp; tech resource outsourcing for modern organisations.
        </p>

        <!-- Animated CTA buttons -->
        <div class="mt-10 flex flex-wrap items-center justify-center gap-4 animate-slide-up" style="animation-delay: 0.6s;">
          <a routerLink="/hire/it" class="inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-brand-gold to-[#E5C158] border border-brand-gold text-brand-black font-poppins font-semibold rounded-full hover:from-brand-white hover:to-brand-white shadow-[0_6px_24px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-105">
            Hire IT / Start Project
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
          <a routerLink="/join/it" class="inline-flex items-center gap-3 px-8 py-3 border border-brand-gold/50 bg-brand-white/5 text-brand-white font-poppins font-medium rounded-full hover:border-brand-gold hover:bg-brand-gold/15 hover:text-brand-gold transition-all duration-300 hover:scale-105">
            Apply as IT Resource / Submit CV
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
    </section>

    <!-- CORE SERVICES GRID -->
    <section class="section-padding bg-brand-black relative">
      <div class="max-w-7xl mx-auto">
        <app-section-header
          subtitle="Core Offerings"
          title="Our IT Service Portfolio"
          [titleGradient]="true"
          appScrollAnimation
          animationType="fade-up"
        />

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (service of coreServices; track service.title; let i = $index) {
            <div
              class="group relative"
              appScrollAnimation
              animationType="fade-up"
              [animationDelay]="i * 100"
            >
              <!-- Tech Card -->
              <div class="absolute -inset-0.5 bg-gradient-to-r from-brand-gold to-[#C59B27] rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-500 group-hover:blur-lg"></div>
              
              <div class="relative bg-brand-dark/80 backdrop-blur-sm border border-brand-gold/20 rounded-xl p-6 h-full overflow-hidden group-hover:border-brand-gold/50 transition-all duration-500">
                <!-- Animated background -->
                <div class="absolute inset-0 opacity-0 group-hover:opacity-5 bg-gradient-to-br from-brand-gold to-[#C59B27] transition-opacity duration-500"></div>

                <!-- Icon with glow -->
                <div class="relative z-10 w-12 h-12 rounded-lg bg-gradient-to-br from-brand-gold/20 to-brand-gold/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 border border-brand-gold/30">
                  <span class="text-xl">{{ service.icon }}</span>
                </div>

                <!-- Content -->
                <h3 class="relative z-10 text-lg font-playfair text-brand-white mb-3 group-hover:text-brand-gold transition-colors duration-300">
                  {{ service.title }}
                </h3>
                <p class="relative z-10 text-brand-white/50 font-poppins text-sm leading-relaxed mb-4">
                  {{ service.description }}
                </p>

                <!-- Features list -->
                <ul class="relative z-10 space-y-2 mb-6">
                  @for (feature of service.features; track feature; let j = $index) {
                    @if (showTopThree(j)) {
                      <li class="flex items-center gap-2 text-brand-gold/80 font-poppins text-xs">
                        <svg class="w-3 h-3 text-brand-gold" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                        {{ feature }}
                      </li>
                    }
                  }
                </ul>

                <!-- CTA -->
                <a routerLink="/hire/it" class="relative z-10 inline-flex items-center gap-2 text-brand-gold font-poppins text-sm font-medium group-hover:gap-3 group-hover:text-brand-gold transition-all duration-300">
                  Enquire Now
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </a>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- IT MANPOWER & RESOURCE OUTSOURCING -->
    <section class="section-padding bg-brand-dark relative overflow-hidden border-y border-brand-gold/15">
      <div class="relative max-w-7xl mx-auto">
        <app-section-header
          subtitle="IT Manpower & Resources"
          title="Dedicated IT Resource Outsourcing"
          [titleGradient]="true"
          appScrollAnimation
          animationType="fade-up"
        />

        <p class="text-center text-brand-white/65 font-poppins text-sm sm:text-base max-w-3xl mx-auto mb-10">
          Scale your engineering and technical teams effortlessly with pre-vetted IT resources — available on dedicated contract, project-based, or full-time deployment across India.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          @for (res of itResourceRoles; track res.title) {
            <div class="bg-brand-black/60 border border-brand-gold/25 hover:border-brand-gold/60 rounded-xl p-6 transition-all duration-300">
              <div class="text-2xl mb-3">{{ res.icon }}</div>
              <h3 class="text-lg font-playfair text-brand-white mb-2">{{ res.title }}</h3>
              <p class="text-xs font-poppins text-brand-white/60 leading-relaxed mb-4">{{ res.description }}</p>
              <ul class="space-y-1.5">
                @for (role of res.roles; track role) {
                  <li class="flex items-center gap-2 text-xs font-poppins text-brand-gold/85">
                    <svg class="w-3 h-3 text-brand-gold shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
                    {{ role }}
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a routerLink="/hire/it" class="inline-flex items-center gap-2 px-7 py-3 bg-brand-gold text-brand-black font-poppins font-semibold text-sm rounded-full hover:bg-brand-white transition-all">
            Request IT Resources
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
          <a routerLink="/join/it" class="inline-flex items-center gap-2 px-7 py-3 border border-brand-gold/50 text-brand-gold font-poppins font-semibold text-sm rounded-full hover:bg-brand-gold hover:text-brand-black transition-all">
            Submit CV for IT Roles
          </a>
        </div>
      </div>
    </section>

    <!-- SERVICE WORKFLOW -->
    <section class="section-padding bg-brand-dark relative overflow-hidden">
      <div class="absolute inset-0 opacity-5 bg-gradient-to-b from-brand-gold/10 to-transparent"></div>

      <div class="relative max-w-7xl mx-auto">
        <app-section-header
          subtitle="Our Process"
          title="Service Delivery Workflow"
          [titleGradient]="true"
          appScrollAnimation
          animationType="fade-up"
        />

        <!-- Timeline -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          @for (step of workflowSteps; track step.phase; let i = $index) {
            <div 
              class="relative"
              appScrollAnimation
              animationType="fade-up"
              [animationDelay]="i * 150"
            >
              <!-- Connecting line -->
              @if (hasNextWorkflow(i)) {
                <div class="hidden lg:block absolute top-12 left-[calc(100%+1rem)] w-8 h-[2px] bg-gradient-to-r from-brand-gold to-transparent"></div>
              }

              <!-- Step card -->
              <div class="bg-brand-black/50 backdrop-blur-sm border border-brand-gold/20 rounded-xl p-6 h-full hover:border-brand-gold/50 transition-all duration-500 hover:bg-brand-black/70">
                <!-- Step number -->
                <div class="flex items-center gap-3 mb-4">
                  <div class="w-10 h-10 rounded-full bg-gradient-to-br from-brand-gold to-[#C59B27] flex items-center justify-center">
                    <span class="text-brand-white font-bold text-sm">{{ i + 1 }}</span>
                  </div>
                  <span class="text-brand-gold font-poppins text-xs uppercase tracking-widest font-semibold">{{ step.phase }}</span>
                </div>

                <!-- Content -->
                <h3 class="text-lg font-playfair text-brand-white mb-2">{{ step.title }}</h3>
                <p class="text-brand-white/60 font-poppins text-sm leading-relaxed">{{ step.description }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- TECHNOLOGY STACK -->
    <section class="section-padding bg-brand-black relative">
      <div class="absolute inset-0">
        <div class="absolute top-1/2 right-0 w-96 h-96 bg-brand-gold/10 rounded-full blur-[120px]"></div>
      </div>

      <div class="relative max-w-7xl mx-auto">
        <app-section-header
          subtitle="Tech Stack"
          title="Technologies We Master"
          [titleGradient]="true"
          appScrollAnimation
          animationType="fade-up"
        />

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          @for (category of techCategories; track category.name) {
            <div 
              appScrollAnimation
              animationType="fade-up"
              class="space-y-6"
            >
              <h3 class="text-xl font-playfair text-brand-gold mb-6 flex items-center gap-3">
                <span class="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-gold to-[#C59B27] flex items-center justify-center text-white text-sm">{{ category.icon }}</span>
                {{ category.name }}
              </h3>

              <div class="grid grid-cols-2 gap-4">
                @for (tech of category.technologies; track tech; let i = $index) {
                  <div 
                    class="group relative overflow-hidden rounded-lg"
                    [style.transition-delay]="(i * 50) + 'ms'"
                  >
                    <!-- Glow background -->
                    <div class="absolute -inset-1 bg-gradient-to-r from-brand-gold to-[#C59B27] rounded-lg opacity-0 group-hover:opacity-20 blur transition-opacity duration-300"></div>

                    <!-- Content -->
                    <div class="relative bg-brand-dark/60 backdrop-blur-sm border border-brand-gold/20 px-4 py-3 rounded-lg text-center group-hover:border-brand-gold/50 transition-all duration-300">
                      <p class="text-brand-white/80 font-poppins text-sm group-hover:text-brand-gold transition-colors duration-300">{{ tech }}</p>
                    </div>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- SUCCESS METRICS -->
    <section class="section-padding bg-brand-dark relative overflow-hidden">
      <div class="absolute inset-0 opacity-5 bg-gradient-to-r from-brand-gold/10 via-transparent to-brand-gold/5"></div>

      <div class="relative max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          @for (metric of metrics; track metric.label; let i = $index) {
            <div 
              class="text-center p-6 rounded-xl border border-brand-gold/20 backdrop-blur-sm hover:border-brand-gold/50 transition-all duration-500"
              appScrollAnimation
              animationType="fade-up"
              [animationDelay]="i * 100"
            >
              <div class="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-[#F7E7A9] mb-2">
                {{ metric.value }}
              </div>
              <p class="text-brand-white/60 font-poppins text-sm">{{ metric.label }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- CTA SECTION -->
    <section class="section-padding bg-brand-black relative overflow-hidden">
      <div class="absolute inset-0">
        <div class="absolute inset-0 bg-gradient-to-r from-brand-gold/10 via-transparent to-brand-gold/5 opacity-50"></div>
      </div>

      <div class="relative max-w-4xl mx-auto text-center">
        <h2 class="heading-lg text-brand-white mb-6">Ready to Build or Scale Your IT Team?</h2>
        <p class="body-lg text-brand-white/60 mb-8 max-w-2xl mx-auto">
          Partner with us for web &amp; mobile app development or hire skilled IT resources tailored to your business roadmap.
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4">
          <a routerLink="/hire/it" class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-brand-gold to-[#E5C158] text-brand-black font-poppins font-semibold rounded-full hover:from-brand-white hover:to-brand-white shadow-[0_6px_24px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-105">
            Schedule Consultation
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
          <a routerLink="/join/it" class="inline-flex items-center gap-3 px-8 py-4 border border-brand-gold/50 text-brand-white font-poppins font-semibold rounded-full hover:border-brand-gold hover:text-brand-gold transition-all duration-300">
            Get Hired / Submit IT CV
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
    }

    .gradient-text {
      background: linear-gradient(135deg, #D4AF37, #F7E7A9);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    @keyframes fade-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes slide-up {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fade-in {
      animation: fade-in 0.6s ease-out;
    }

    .animate-slide-up {
      animation: slide-up 0.8s ease-out;
    }
  `],
})
export class ItSolutionsComponent implements OnInit {
  private readonly seoService = inject(SeoService);
  private readonly router = inject(Router);

  coreServices = [
    {
      title: 'Website Design',
      icon: '🎨',
      description: 'Visually appealing, user-friendly and responsive websites that reflect your brand identity.',
      features: ['Modern UI', 'Mobile Compatible', 'Intuitive Navigation', 'Brand Alignment'],
    },
    {
      title: 'Website Development',
      icon: '🌐',
      description: 'High-performance corporate, portfolio, educational and custom web solutions.',
      features: ['Secure & Scalable', 'Corporate Sites', 'Landing Pages', 'Best Practices'],
    },
    {
      title: 'Mobile App Development',
      icon: '📱',
      description: 'Custom Android and iOS applications with seamless experiences from concept to support.',
      features: ['UI/UX Design', 'Android & iOS', 'Deployment', 'Ongoing Support'],
    },
    {
      title: 'Web Application Solutions',
      icon: '⚙️',
      description: 'CRM, LMS, ERP, booking portals and lead management systems tailored to your processes.',
      features: ['CRM / LMS / ERP', 'Booking Portals', 'Lead Management', 'Custom Workflows'],
    },
    {
      title: 'E-Commerce Solutions',
      icon: '🛒',
      description: 'Secure online sales platforms with payments, inventory, orders and customer management.',
      features: ['Payment Gateway', 'Inventory', 'Order Tracking', 'Customer Management'],
    },
    {
      title: 'Maintenance & Support',
      icon: '🔧',
      description: 'Content updates, security monitoring, performance optimization and technical support.',
      features: ['Security Monitoring', 'Backups', 'Bug Fixes', 'Plugin Updates'],
    },
    {
      title: 'Domain, Hosting & Email',
      icon: '☁️',
      description: 'Domain assistance, hosting management, business email and reliable cloud operations.',
      features: ['Domain Setup', 'Web Hosting', 'Business Email', 'Server Care'],
    },
    {
      title: 'IT Resource Outsourcing',
      icon: '👩‍💻',
      description: 'Dedicated software developers, QA engineers, cloud specialists, and IT support executives on contract or project basis.',
      features: ['Dedicated Developers', 'Contract IT Staffing', 'On-Site & Remote', 'Quick Mobilisation'],
    },
  ];

  itResourceRoles = [
    {
      icon: '💻',
      title: 'Software & Web Developers',
      description: 'Frontend, backend, and full-stack engineers ready to integrate with your delivery team.',
      roles: ['React / Angular / Next.js', 'Node.js / Python / .NET', 'Full-Stack Engineers'],
    },
    {
      icon: '📱',
      title: 'Mobile App Specialists',
      description: 'Experienced Android, iOS, and cross-platform developers for consumer and enterprise apps.',
      roles: ['Android & iOS Developers', 'Flutter / React Native', 'UI/UX Designers'],
    },
    {
      icon: '☁️',
      title: 'Cloud, DevOps & QA',
      description: 'Infrastructure engineers and QA specialists ensuring uptime, security, and release quality.',
      roles: ['AWS / Azure Engineers', 'QA & Automation Testers', 'Database Administrators'],
    },
    {
      icon: '🛠️',
      title: 'IT Support & Coordinators',
      description: 'Reliable on-site and remote technical support staff for day-to-day enterprise operations.',
      roles: ['System Administrators', 'Helpdesk & L1/L2 Support', 'IT Project Coordinators'],
    },
  ];

  workflowSteps = [
    {
      phase: 'Discovery',
      title: 'Requirements Analysis',
      description: 'We analyze your needs, goals, and technical requirements to create a comprehensive roadmap.',
    },
    {
      phase: 'Planning',
      title: 'Solution Architecture',
      description: 'Our experts design scalable, secure, and efficient solutions tailored to your needs.',
    },
    {
      phase: 'Development',
      title: 'Implementation',
      description: 'Our skilled developers build your solution using agile methodologies and best practices.',
    },
    {
      phase: 'Deployment',
      title: 'Launch & Support',
      description: 'We ensure smooth deployment and provide comprehensive support for your new system.',
    },
  ];

  techCategories = [
    {
      name: 'Frontend',
      icon: '✨',
      technologies: ['React', 'Angular', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Next.js'],
    },
    {
      name: 'Backend',
      icon: '⚙️',
      technologies: ['Node.js', 'Python', 'Java', 'C#', 'Go', 'Rust'],
    },
    {
      name: 'Cloud & DevOps',
      icon: '☁️',
      technologies: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD'],
    },
    {
      name: 'Databases',
      icon: '🗄️',
      technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch', 'DynamoDB', 'Cassandra'],
    },
  ];

  metrics = [
    { value: '500+', label: 'Projects Delivered' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '200+', label: 'Tech Experts' },
    { value: '50M+', label: 'End Users Impacted' },
  ];

  ngOnInit(): void {
    const currentPath = this.router.url.split('?')[0];
    const pageUrl = currentPath.startsWith('/services/')
      ? 'https://yashvibagga.com/services/it-solutions'
      : 'https://yashvibagga.com/it-solutions';

    this.seoService.updateMetaTags({
      title: 'Technology & Digital Solutions | YASHVI BAGGA PRODUCTIONS',
      description: 'Enterprise-grade technology solutions including web development, mobile apps, cloud infrastructure, and digital transformation.',
      url: pageUrl,
    });
  }

  showTopThree(j: number): boolean {
    return j < 3;
  }

  hasNextWorkflow(i: number): boolean {
    return i < this.workflowSteps.length - 1;
  }
}
