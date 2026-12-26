import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AdalApiService } from './services/adal-api.service';
import { UiStateService } from './services/ui-state.service';
import { ConsultationModalComponent } from './components/consultation-modal/consultation-modal.component';
import { ProjectModalComponent } from './components/project-modal/project-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ConsultationModalComponent,
    ProjectModalComponent
  ],
  template: `
    <!-- Top Info Bar -->
    <div class="topbar">
      <div class="container topbar-inner">
        <div class="topbar-left">
          <span class="status-pill" [class.closed]="!isOpenNow()">
            <span class="status-dot"></span>
            {{ isOpenNow() ? 'Showroom Open Now' : 'Showroom Currently Closed' }}
          </span>
          <span class="topbar-sep">•</span>
          <span class="topbar-text">Mon–Thu, Sat–Sun: 10:30 AM – 8:00 PM (Fri Closed)</span>
        </div>
        <div class="topbar-right">
          <a [href]="showroom().mapLink" target="_blank" rel="noopener noreferrer" class="topbar-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            Mango, Jamshedpur
          </a>
          <a [href]="'tel:' + telHref()" class="topbar-link strong">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            {{ showroom().phone }}
          </a>
        </div>
      </div>
    </div>

    <!-- Sticky Main Header -->
    <header class="site-header">
      <div class="container header-inner">
        <a routerLink="/" class="brand-lockup" (click)="closeMenu()">
          <img src="images/adal-logo.jpg" alt="ADAL Housing Solutions Logo" class="brand-logo" />
          <div class="brand-text">
            <span class="brand-name">ADAL</span>
            <span class="brand-sub">Housing Solutions</span>
          </div>
        </a>

        <nav class="main-nav" [class.open]="mobileMenuOpen()">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }" (click)="closeMenu()">Home</a>
          <a routerLink="/portfolio" routerLinkActive="active" (click)="closeMenu()">Portfolio</a>
          <a routerLink="/estimator" routerLinkActive="active" (click)="closeMenu()">Scope Planner</a>
          <a routerLink="/showroom" routerLinkActive="active" (click)="closeMenu()">Showroom &amp; Contact</a>
          <a routerLink="/inquiries" routerLinkActive="active" class="mobile-only-link" (click)="closeMenu()">Showroom Leads</a>
          <button type="button" class="btn btn-gold btn-sm mobile-cta" (click)="openQuote()">
            Book Free Consultation
          </button>
          <div class="mobile-nav-meta">
            <a [href]="'tel:' + telHref()" class="mobile-meta-btn" [attr.aria-label]="'Call ' + showroom().phone">Call Showroom</a>
            <a [href]="showroom().mapLink" target="_blank" rel="noopener noreferrer" class="mobile-meta-btn">Directions ↗</a>
          </div>
        </nav>

        <div class="header-actions">
          <button type="button" class="btn btn-gold btn-sm desktop-cta" (click)="openQuote()">
            Book Free Consultation
          </button>
          <button
            type="button"
            class="menu-toggle"
            (click)="mobileMenuOpen.set(!mobileMenuOpen())"
            [attr.aria-label]="mobileMenuOpen() ? 'Close menu' : 'Open menu'"
            [attr.aria-expanded]="mobileMenuOpen()"
          >
            @if (mobileMenuOpen()) {
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            } @else {
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            }
          </button>
        </div>
      </div>
    </header>
    @if (mobileMenuOpen()) {
      <div class="nav-backdrop" (click)="closeMenu()"></div>
    }

    <!-- Routed Pages -->
    <main class="page-main">
      <router-outlet></router-outlet>
    </main>

    <!-- Rich Footer -->
    <footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-brand">
          <div class="footer-logo-card">
            <img src="images/adal-logo.jpg" alt="ADAL Housing Solutions" />
          </div>
          <p class="footer-tagline">{{ showroom().tagline }}</p>
          <p class="footer-desc">
            Jamshedpur’s specialist interior workshop and showroom working exclusively with
            100% waterproof, termite-proof <strong>PVC &amp; uPVC</strong> materials for modular kitchens,
            wardrobes, TV walls, ceilings &amp; custom home interiors.
          </p>
          <div class="footer-cta-row">
            <a [href]="showroom().whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
              WhatsApp Us
            </a>
            <a [href]="showroom().mapLink" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-sm">
              Open Maps
            </a>
          </div>
        </div>

        <div>
          <h4>Explore Spaces</h4>
          <ul class="footer-links">
            <li><a routerLink="/portfolio" [queryParams]="{ category: 'kitchen' }">Modular Kitchens</a></li>
            <li><a routerLink="/portfolio" [queryParams]="{ category: 'living' }">Living Rooms &amp; TV Units</a></li>
            <li><a routerLink="/portfolio" [queryParams]="{ category: 'bedroom' }">Master Bedrooms</a></li>
            <li><a routerLink="/portfolio" [queryParams]="{ category: 'wardrobe' }">Sliding Wardrobes</a></li>
            <li><a routerLink="/portfolio" [queryParams]="{ category: 'dining' }">Dining &amp; Crockery</a></li>
            <li><a routerLink="/portfolio" [queryParams]="{ category: 'study' }">Kids &amp; Study Units</a></li>
          </ul>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul class="footer-links">
            <li><a routerLink="/">Home</a></li>
            <li><a routerLink="/portfolio">All Portfolio Works</a></li>
            <li><a routerLink="/estimator">PVC &amp; uPVC Scope Planner</a></li>
            <li><a routerLink="/showroom">Visit Our Showroom</a></li>
            <li><a href="javascript:void(0)" (click)="openQuote()">Book Free Consultation</a></li>
            <li><a routerLink="/inquiries">Showroom Leads Portal</a></li>
          </ul>
        </div>

        <div>
          <h4>Showroom Contact</h4>
          <ul class="footer-contact">
            <li>
              <strong>Address:</strong><br />
              {{ showroom().address }}
            </li>
            <li>
              <strong>Phone / WhatsApp:</strong><br />
              <a [href]="'tel:' + telHref()" class="gold-link">{{ showroom().phone }}</a>
            </li>
            <li>
              <strong>Hours:</strong><br />
              Mon–Thu, Sat–Sun: 10:30 AM – 8:00 PM<br />
              <span class="fri-closed">Friday: Closed</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <span>© {{ currentYear }} ADAL Housing Solutions. All rights reserved.</span>
          <span>Old Purulia Road, Opposite Madina Garden, Mango, Jamshedpur</span>
        </div>
      </div>
    </footer>

    <!-- Floating Quick Actions -->
    <div class="floating-actions">
      <a
        [href]="showroom().whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="fab fab-wa"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.12.11-1.81-.11-.42-.13-.95-.31-1.64-.61-2.89-1.25-4.78-4.17-4.92-4.36-.14-.19-1.17-1.56-1.17-2.97s.74-2.1 1-2.39c.26-.29.57-.36.76-.36h.55c.18 0 .41-.07.64.49.24.58.81 1.99.88 2.13.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.62-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.67.79 1.95.93.29.14.48.22.55.34.07.12.07.7-.17 1.38z"/>
        </svg>
      </a>
      <button type="button" class="fab fab-quote" (click)="openQuote()">
        Free Quote
      </button>
    </div>

    <!-- Global Modals -->
    @if (ui.consultationOpen()) {
      <app-consultation-modal></app-consultation-modal>
    }
    @if (ui.selectedProject()) {
      <app-project-modal [project]="ui.selectedProject()!"></app-project-modal>
    }
  `,
  styles: [`
    .topbar {
      background: var(--navy-950);
      color: rgba(255, 255, 255, 0.85);
      font-size: 0.8rem;
      border-bottom: 1px solid rgba(200, 155, 60, 0.25);
    }

    .topbar-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      min-height: 36px;
      gap: 12px;
      flex-wrap: wrap;
      padding-top: 4px;
      padding-bottom: 4px;
    }

    .topbar-left, .topbar-right {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-weight: 600;
      color: #6ee7b7;
    }

    .status-pill.closed {
      color: #fca5a5;
    }

    .status-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: currentColor;
      box-shadow: 0 0 8px currentColor;
    }

    .topbar-sep {
      opacity: 0.4;
    }

    .topbar-link {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: rgba(255, 255, 255, 0.85);
      transition: color 0.18s ease;
    }

    .topbar-link:hover {
      color: var(--gold-300);
    }

    .topbar-link.strong {
      color: var(--gold-300);
      font-weight: 600;
    }

    /* Header */
    .site-header {
      position: sticky;
      top: 0;
      z-index: 1050;
      background: #ffffff;
      border-bottom: 1px solid var(--border-subtle);
      box-shadow: 0 4px 18px rgba(13, 27, 42, 0.06);
    }

    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: var(--header-height);
      gap: 20px;
    }

    .brand-lockup {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;
    }

    .brand-logo {
      height: 52px;
      width: auto;
      object-fit: contain;
      border-radius: 6px;
    }

    .brand-text {
      display: flex;
      flex-direction: column;
      line-height: 1.05;
    }

    .brand-name {
      font-weight: 800;
      font-size: 1.15rem;
      letter-spacing: 0.1em;
      color: var(--navy-900);
    }

    .brand-sub {
      font-size: 0.68rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--gold-600);
      margin-top: 3px;
    }

    .main-nav {
      display: flex;
      align-items: center;
      gap: 28px;
    }

    .main-nav a {
      font-size: 0.93rem;
      font-weight: 600;
      color: var(--text-secondary);
      padding: 6px 0;
      position: relative;
      transition: color 0.18s ease;
    }

    .main-nav a::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -2px;
      height: 2px;
      background: linear-gradient(90deg, var(--gold-500), var(--gold-300));
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.2s ease;
    }

    .main-nav a:hover, .main-nav a.active {
      color: var(--navy-900);
    }

    .main-nav a.active::after, .main-nav a:hover::after {
      transform: scaleX(1);
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .mobile-cta, .mobile-only-link, .mobile-nav-meta {
      display: none;
    }

    .nav-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1000;
      background: rgba(9, 19, 29, 0.45);
      backdrop-filter: blur(2px);
    }

    .menu-toggle {
      display: none;
      background: none;
      border: 1.5px solid var(--border-light);
      border-radius: 8px;
      padding: 6px;
      color: var(--navy-900);
      cursor: pointer;
    }

    .page-main {
      position: relative;
      z-index: 1;
      min-height: 60vh;
    }

    /* Footer */
    .site-footer {
      background: var(--navy-950);
      color: rgba(255, 255, 255, 0.8);
      padding-top: 64px;
      border-top: 3px solid var(--gold-500);
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.45fr 1fr 1fr 1.25fr;
      gap: 40px;
      padding-bottom: 48px;
    }

    .footer-logo-card {
      background: #ffffff;
      display: inline-block;
      padding: 8px 14px;
      border-radius: 10px;
      margin-bottom: 16px;
    }

    .footer-logo-card img {
      height: 52px;
      width: auto;
      object-fit: contain;
    }

    .footer-tagline {
      margin: 0 0 8px;
      color: var(--gold-300);
      font-family: var(--font-serif);
      font-size: 1.05rem;
      font-weight: 600;
    }

    .footer-desc {
      margin: 0 0 20px;
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.72);
    }

    .footer-cta-row {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .site-footer h4 {
      color: #ffffff;
      font-size: 0.95rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin: 0 0 18px;
    }

    .footer-links, .footer-contact {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 11px;
      font-size: 0.9rem;
    }

    .footer-links a {
      color: rgba(255, 255, 255, 0.74);
      transition: color 0.18s ease, padding-left 0.18s ease;
    }

    .footer-links a:hover {
      color: var(--gold-300);
      padding-left: 4px;
    }

    .footer-contact strong {
      color: #ffffff;
    }

    .gold-link {
      color: var(--gold-300);
      font-weight: 600;
    }

    .fri-closed {
      color: #fca5a5;
      font-weight: 500;
    }

    .footer-bottom {
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      padding: 18px 0;
      font-size: 0.84rem;
      color: rgba(255, 255, 255, 0.6);
    }

    .footer-bottom-inner {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
    }

    /* Floating CTAs */
    .floating-actions {
      position: fixed;
      right: 22px;
      bottom: 22px;
      display: flex;
      align-items: center;
      gap: 10px;
      z-index: 850;
    }

    .fab {
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 24px rgba(13, 27, 42, 0.25);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .fab:hover {
      transform: translateY(-2px);
    }

    .fab-wa {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: #1ea952;
      color: #ffffff;
    }

    .fab-quote {
      height: 48px;
      padding: 0 22px;
      border-radius: var(--radius-pill);
      background: linear-gradient(135deg, #d8ad50 0%, #c08e2f 100%);
      color: var(--navy-950);
      font-weight: 700;
      font-size: 0.9rem;
    }

    @media (max-width: 1120px) {
      .main-nav {
        gap: 20px;
      }
      .main-nav a {
        font-size: 0.89rem;
      }
    }

    @media (max-width: 1024px) {
      .footer-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 32px;
      }
      .topbar-text, .topbar-sep {
        display: none;
      }
    }

    @media (max-width: 960px) {
      .desktop-cta {
        display: none;
      }

      .menu-toggle {
        display: inline-flex;
        min-width: 44px;
        min-height: 44px;
        align-items: center;
        justify-content: center;
      }

      .main-nav {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        z-index: 1040;
        max-height: calc(100dvh - 76px);
        overflow-y: auto;
        background: #ffffff;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        padding: 12px 24px 28px;
        border-bottom: 1px solid var(--border-light);
        box-shadow: var(--shadow-lg);
        display: none;
      }

      .main-nav.open {
        display: flex;
      }

      .main-nav a {
        padding: 14px 4px;
        font-size: 1rem;
        border-bottom: 1px solid var(--border-subtle);
      }

      .mobile-only-link {
        display: block;
      }

      .mobile-cta {
        display: inline-flex;
        margin-top: 18px;
        width: 100%;
        min-height: 48px;
      }

      .mobile-nav-meta {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 10px;
        margin-top: 12px;
      }

      .mobile-meta-btn {
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        padding: 10px 12px !important;
        border: 1.5px solid var(--border-light) !important;
        border-radius: var(--radius-pill);
        font-size: 0.86rem !important;
        font-weight: 600 !important;
        color: var(--navy-900) !important;
      }
    }

    @media (max-width: 600px) {
      .topbar-inner {
        flex-wrap: nowrap;
        justify-content: space-between;
        font-size: 0.74rem;
        min-height: 34px;
      }

      .topbar-right a:first-child {
        display: none;
      }

      .brand-logo {
        height: 42px;
      }

      .brand-name {
        font-size: 1rem;
      }

      .brand-sub {
        font-size: 0.6rem;
      }

      .site-header {
        --header-height: 64px;
      }

      .header-inner {
        height: 64px;
      }

      .main-nav {
        max-height: calc(100dvh - 64px);
        padding: 10px 18px 24px;
      }

      .footer-grid {
        grid-template-columns: 1fr;
        gap: 28px;
        padding-bottom: 34px;
      }

      .footer-bottom {
        padding-bottom: calc(82px + env(safe-area-inset-bottom));
      }

      .footer-bottom-inner {
        flex-direction: column;
        text-align: center;
      }

      .floating-actions {
        right: 12px;
        bottom: calc(12px + env(safe-area-inset-bottom));
        gap: 8px;
      }

      .fab-wa {
        width: 46px;
        height: 46px;
      }

      .fab-quote {
        height: 44px;
        padding: 0 16px;
        font-size: 0.84rem;
      }
    }

    @media (max-width: 380px) {
      .brand-text {
        display: none;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  private readonly api = inject(AdalApiService);
  readonly ui = inject(UiStateService);

  readonly showroom = this.api.showroom;
  readonly mobileMenuOpen = signal(false);
  readonly currentYear = new Date().getFullYear();

  readonly telHref = computed(() => this.showroom().phone.replace(/[^0-9+]/g, ''));

  readonly isOpenNow = computed(() => {
    try {
      const now = new Date();
      const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
      const ist = new Date(istString);
      const day = ist.getDay(); // 0=Sun, 5=Fri
      if (day === 5) return false;
      const minutes = ist.getHours() * 60 + ist.getMinutes();
      return minutes >= 10 * 60 + 30 && minutes <= 20 * 60;
    } catch {
      return true;
    }
  });

  ngOnInit(): void {
    this.api.getShowroom().subscribe({
      error: () => {
        // Fallback showroom info already loaded from DEFAULT_SHOWROOM
      }
    });
  }

  openQuote(): void {
    this.closeMenu();
    this.ui.openConsultation({ sourcePage: 'header' });
  }

  closeMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
