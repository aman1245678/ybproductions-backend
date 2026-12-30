import { Component, inject, signal, HostListener, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { ScrollService } from '../../../core/services/scroll.service';
import { AuthModalComponent } from '../auth-modal/auth-modal.component';
import { AuthService } from '../../services/auth.service';
import { ABOUT_SECTIONS } from '../../models/about-sections.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, AuthModalComponent],
  template: `
    <header
      class="fixed top-0 left-0 w-full z-50 transition-all duration-500 nav-shell"
      [class.nav-scrolled]="scrollService.isScrolled()"
      [class.nav-hidden]="isNavHidden()"
    >
      <!-- Main header row: logo + nav + login -->
      <div class="mx-auto flex max-w-[100rem] items-center gap-3 px-4 sm:px-6 lg:px-8 min-h-[3.75rem] lg:min-h-[4.25rem]">
        <a routerLink="/" class="relative z-50 flex shrink-0 items-center gap-2 group" (click)="closeMenu()">
          <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-md bg-white p-[2px] flex items-center justify-center shrink-0">
            <img src="/LogoYB.png" alt="Yashvi Bagga Productions logo" class="w-full h-full object-contain" />
          </div>
          <div class="hidden sm:block leading-none">
            <span class="text-brand-white font-playfair text-sm sm:text-base font-semibold tracking-wide group-hover:text-brand-gold transition-colors duration-300">
              YASHVI BAGGA
            </span>
            <span class="block text-[9px] sm:text-[10px] uppercase tracking-[2px] text-brand-gold/80 font-poppins mt-0.5">
              Productions
            </span>
          </div>
        </a>

        <!-- Desktop nav — inside header -->
        <nav class="hidden lg:flex flex-1 items-center justify-center gap-x-2.5 xl:gap-x-4 min-w-0 px-1" aria-label="Main">
          @for (link of primaryNavLinks; track link.path) {
            @if (link.path === '/about') {
              <div class="relative shrink-0">
                <button
                  type="button"
                  (click)="toggleDesktopMenu('about', $event)"
                  [attr.aria-expanded]="openMenu() === 'about'"
                  class="nav-link"
                  [class.text-brand-gold]="openMenu() === 'about'"
                >
                  About
                </button>
                <div
                  class="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-52 z-50 transition-all duration-300"
                  [class.opacity-100]="openMenu() === 'about'"
                  [class.visible]="openMenu() === 'about'"
                  [class.pointer-events-auto]="openMenu() === 'about'"
                  [class.opacity-0]="openMenu() !== 'about'"
                  [class.invisible]="openMenu() !== 'about'"
                  [class.pointer-events-none]="openMenu() !== 'about'"
                  (click)="$event.stopPropagation()"
                >
                  <div class="bg-brand-dark/95 backdrop-blur-xl border border-brand-gold/20 rounded-xl shadow-2xl py-2">
                    <a routerLink="/about" (click)="closeDesktopMenus()" class="block px-4 py-2 text-xs uppercase tracking-[0.2em] text-brand-gold/80 hover:text-brand-gold">Overview</a>
                    <div class="my-1 border-t border-brand-white/10"></div>
                    @for (section of aboutSections; track section.fragment) {
                      <a [routerLink]="['/about', section.fragment]" (click)="closeDesktopMenus()" class="block px-4 py-2 text-sm font-poppins text-brand-white/85 hover:bg-brand-gold/10 hover:text-brand-gold">{{ section.label }}</a>
                    }
                  </div>
                </div>
              </div>
            } @else {
              <a
                [routerLink]="link.path"
                routerLinkActive="text-brand-gold"
                [routerLinkActiveOptions]="{ exact: link.path === '/' }"
                class="nav-link relative group shrink-0"
              >
                {{ link.label }}
                <span class="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-gold transition-all duration-300 group-hover:w-full"></span>
              </a>
            }
          }
          @for (link of moreNavLinks; track link.path) {
            <a [routerLink]="link.path" routerLinkActive="text-brand-gold" class="nav-link relative group shrink-0">
              {{ link.label }}
            </a>
          }
        </nav>

        <!-- Desktop auth — login only in header row -->
        <div class="hidden lg:flex shrink-0 items-center self-center pt-1">
          @if (auth.isLoggedIn()) {
            <div class="flex items-center gap-2 xl:gap-3">
              @if (isAdmin()) {
                <a routerLink="/admin" class="text-brand-gold/80 font-poppins text-[10px] uppercase tracking-wider hover:text-brand-gold">Admin</a>
              }
              <span class="hidden xl:inline text-brand-white/70 font-poppins text-xs max-w-[6rem] truncate">{{ auth.user()?.fullName }}</span>
              <button type="button" (click)="logout()" class="px-4 py-2 border border-brand-gold/40 text-brand-gold font-poppins font-medium text-xs rounded-full hover:bg-brand-gold hover:text-brand-black transition-all whitespace-nowrap">Log Out</button>
            </div>
          } @else {
            <button
              type="button"
              (click)="openAuthModal()"
              class="px-4 py-2 bg-brand-gold text-brand-black font-poppins font-medium text-xs rounded-full hover:bg-brand-white transition-all whitespace-nowrap"
            >
              Log In / Sign Up
            </button>
          }
        </div>

        <!-- Mobile menu toggle -->
        <button
          class="lg:hidden relative z-50 ml-auto w-9 h-9 flex items-center justify-center shrink-0"
          (click)="toggleMenu()"
          [attr.aria-label]="mobileMenuOpen() ? 'Close menu' : 'Open menu'"
        >
          <div class="flex flex-col gap-1.5 w-6">
            <span class="w-full h-[2px] bg-brand-white transition-all duration-300" [class.rotate-45]="mobileMenuOpen()" [class.translate-y-2]="mobileMenuOpen()"></span>
            <span class="w-full h-[2px] bg-brand-gold transition-all duration-300" [class.opacity-0]="mobileMenuOpen()"></span>
            <span class="w-full h-[2px] bg-brand-white transition-all duration-300" [class.-rotate-45]="mobileMenuOpen()" [class.-translate-y-2]="mobileMenuOpen()"></span>
          </div>
        </button>
      </div>

      <!-- Get Started — below header bar (desktop) -->
      <div class="hidden lg:flex justify-end px-4 sm:px-6 lg:px-8 pb-3 pt-0.5 border-t border-brand-white/5">
        <a
          routerLink="/get-started"
          class="px-5 py-2 bg-brand-pink text-white font-poppins font-medium text-xs rounded-full hover:bg-brand-gold hover:text-brand-black transition-all whitespace-nowrap"
        >
          Get Started
        </a>
      </div>

      <!-- Mobile drawer -->
      <div
        class="fixed inset-0 bg-brand-black/98 backdrop-blur-xl z-40 lg:hidden flex flex-col overflow-y-auto transition-all duration-300"
        [class.opacity-100]="mobileMenuOpen()"
        [class.pointer-events-auto]="mobileMenuOpen()"
        [class.opacity-0]="!mobileMenuOpen()"
        [class.pointer-events-none]="!mobileMenuOpen()"
      >
        <div class="w-full max-w-lg mx-auto px-5 pt-24 pb-8 md:px-8">
          <nav class="grid grid-cols-1 md:grid-cols-2 gap-1 md:gap-2" aria-label="Mobile">
            @for (link of navLinks; track link.path) {
              @if (link.path === '/about') {
                <div class="col-span-1 md:col-span-2 flex flex-col gap-2 py-1">
                  <button type="button" class="text-left text-lg font-playfair text-brand-white hover:text-brand-gold py-2" (click)="toggleMobileAbout()">About</button>
                  @if (mobileAboutOpen()) {
                    <div class="pl-3 border-l border-brand-gold/20 space-y-2 pb-2">
                      <a routerLink="/about" class="block text-sm text-brand-white/70 hover:text-brand-gold py-1" (click)="closeMenu()">Overview</a>
                      @for (section of aboutSections; track section.fragment) {
                        <a [routerLink]="['/about', section.fragment]" class="block text-sm text-brand-white/60 hover:text-brand-gold py-1" (click)="closeMenu()">{{ section.label }}</a>
                      }
                    </div>
                  }
                </div>
              } @else {
                <a
                  [routerLink]="link.path"
                  routerLinkActive="text-brand-gold"
                  class="text-lg md:text-xl font-playfair text-brand-white hover:text-brand-gold transition-colors py-2 md:py-2.5"
                  (click)="closeMenu()"
                >
                  {{ link.label }}
                </a>
              }
            }
          </nav>

          <div class="mt-6 pt-5 border-t border-brand-white/10 flex flex-col items-stretch gap-3">
            @if (auth.isLoggedIn()) {
              <p class="text-brand-white/60 text-sm text-center">{{ auth.user()?.fullName }}</p>
              @if (isAdmin()) {
                <a routerLink="/admin" class="text-sm text-brand-gold text-center hover:text-brand-gold/80" (click)="closeMenu()">Admin panel</a>
              }
              <button
                type="button"
                class="w-full px-6 py-2.5 border border-brand-gold text-brand-gold font-poppins font-medium text-sm rounded-full hover:bg-brand-gold hover:text-brand-black transition-all"
                (click)="logout()"
              >
                Log Out
              </button>
            } @else {
              <button
                type="button"
                class="w-full px-6 py-2.5 bg-brand-gold text-brand-black font-poppins font-medium text-sm rounded-full hover:bg-brand-white transition-all"
                (click)="openAuthModal()"
              >
                Log In / Sign Up
              </button>
            }
            <a
              routerLink="/get-started"
              class="w-full px-6 py-2.5 bg-brand-pink text-white font-poppins font-medium text-sm rounded-full hover:bg-brand-gold hover:text-brand-black transition-all text-center"
              (click)="closeMenu()"
            >
              Get Started
            </a>

            <div class="flex justify-center gap-3 mt-4">
              <a href="https://www.instagram.com/ybproductions2025?igsi=dXpqaWV3cmJleGxn" target="_blank" rel="noopener noreferrer" aria-label="Instagram" class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-lg transition-transform hover:scale-110">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
              </a>
              <a href="https://youtube.com/@yashvibaggaproductions?si=eKjUdxkHtL-AO52B" target="_blank" rel="noopener noreferrer" aria-label="YouTube" class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF0000] text-white shadow-lg transition-transform hover:scale-110">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
              <a href="https://www.facebook.com/yashvibaggaproductions" target="_blank" rel="noopener noreferrer" aria-label="Facebook" class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1877F2] text-white shadow-lg transition-transform hover:scale-110">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/yashvi-bagga-productions" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" class="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A66C2] text-white shadow-lg transition-transform hover:scale-110">
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <app-auth-modal [open]="authModalOpen()" (closed)="authModalOpen.set(false)" />
    </header>
  `,
  styles: [`
    :host {
      display: block;
    }

    .nav-shell {
      padding-top: max(0.875rem, env(safe-area-inset-top, 0px));
    }

    .nav-link {
      font-family: var(--font-poppins, 'Poppins', sans-serif);
      font-size: 0.8125rem;
      font-weight: 500;
      color: rgba(255, 255, 255, 0.9);
      white-space: nowrap;
      transition: color 0.2s;
    }

    @media (min-width: 1280px) {
      .nav-link {
        font-size: 0.875rem;
      }
    }

    .nav-link:hover {
      color: #d4af37;
    }

    .nav-scrolled {
      background: rgba(10, 10, 10, 0.92);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(212, 175, 55, 0.1);
    }

    .nav-hidden {
      transform: translateY(-100%);
    }
  `],
})
export class NavbarComponent {
  readonly scrollService = inject(ScrollService);
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  mobileMenuOpen = signal(false);
  mobileAboutOpen = signal(false);
  isNavHidden = signal(false);
  openMenu = signal<'about' | null>(null);
  currentPath = signal(this.router.url.split('?')[0]);
  readonly aboutSections = ABOUT_SECTIONS;
  private lastScrollY = 0;

  constructor() {
    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe((e) => {
        this.currentPath.set(e.urlAfterRedirects.split('?')[0]);
      });
  }

  private get isItContext(): boolean {
    const p = this.currentPath();
    return p.startsWith('/it-solutions') || p.startsWith('/services/it-solutions') || p.startsWith('/hire/it') || p.startsWith('/join/it');
  }

  private get isEmploymentContext(): boolean {
    const p = this.currentPath();
    return (
      p.startsWith('/workforce-solutions') ||
      p.startsWith('/services/manpower-outsourcing') ||
      p.startsWith('/manpower-requirement') ||
      p.startsWith('/join/jobs')
    );
  }

  get primaryNavLinks() {
    if (this.isItContext) {
      return [
        { path: '/', label: 'All Segments' },
        { path: '/it-solutions', label: 'IT Services' },
        { path: '/about', label: 'About' },
        { path: '/join/it', label: 'Careers' },
      ];
    }
    if (this.isEmploymentContext) {
      return [
        { path: '/', label: 'All Segments' },
        { path: '/workforce-solutions', label: 'Employment Services' },
        { path: '/manpower-requirement', label: 'Hire Talent' },
        { path: '/join/jobs', label: 'Careers' },
        { path: '/about', label: 'About' },
      ];
    }
    return [
      { path: '/home', label: 'Home' },
      { path: '/about', label: 'About' },
      { path: '/services', label: 'Services' },
      { path: '/portfolio', label: 'Portfolio' },
      { path: '/testimonials', label: 'Testimonials' },
      { path: '/join-network', label: 'Careers' },
    ];
  }

  get moreNavLinks() {
    if (this.isItContext || this.isEmploymentContext) {
      return [{ path: '/contact', label: 'Business Queries' }];
    }
    return [
      { path: '/contact', label: 'Business Queries' },
      { path: '/talent-network', label: 'Film/TV Crew' },
    ];
  }

  get navLinks() {
    return [...this.primaryNavLinks, ...this.moreNavLinks];
  }

  isAdmin(): boolean {
    return (this.auth.user()?.roles ?? []).includes('Admin');
  }

  authModalOpen = signal(false);

  openAuthModal(): void {
    this.closeMenu();
    this.authModalOpen.set(true);
  }

  logout(): void {
    this.auth.logout();
    this.closeMenu();
  }

  toggleDesktopMenu(menu: 'about', event: Event): void {
    event.stopPropagation();
    this.openMenu.update(current => (current === menu ? null : menu));
  }

  closeDesktopMenus(): void {
    this.openMenu.set(null);
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.closeDesktopMenus();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeDesktopMenus();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const currentY = window.scrollY;
    if (currentY > 100 && currentY > this.lastScrollY) {
      this.isNavHidden.set(true);
      this.closeDesktopMenus();
    } else {
      this.isNavHidden.set(false);
    }
    this.lastScrollY = currentY;
  }

  toggleMenu(): void {
    this.mobileMenuOpen.update(v => !v);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = this.mobileMenuOpen() ? 'hidden' : '';
    }
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
    this.mobileAboutOpen.set(false);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  toggleMobileAbout(): void {
    this.mobileAboutOpen.update(v => !v);
  }
}
