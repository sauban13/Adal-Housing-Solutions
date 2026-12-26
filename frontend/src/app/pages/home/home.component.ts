import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdalApiService } from '../../services/adal-api.service';
import { UiStateService } from '../../services/ui-state.service';
import { CostEstimatorComponent } from '../../components/cost-estimator/cost-estimator.component';
import {
  MaterialSample,
  Project,
  RoomCategory,
  SiteSummary,
  Testimonial
} from '../../models/interior.models';

interface HeroSlide {
  image: string;
  badge: string;
  headline: string;
  subline: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CostEstimatorComponent],
  template: `
    <!-- ============ HERO SECTION (DesignCafe Conversion Style) ============ -->
    <section class="hero">
      @for (slide of slides; track slide.image; let i = $index) {
        <div class="hero-bg" [class.active]="activeSlide() === i" [style.background-image]="'url(' + slide.image + ')'"></div>
      }
      <div class="hero-overlay"></div>

      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="hero-brand-pill">
            <img src="images/adal-logo.jpg" alt="ADAL" />
            <span>{{ showroom().tagline }}</span>
          </div>

          <span class="hero-badge">{{ slides[activeSlide()].badge }}</span>
          <h1>{{ slides[activeSlide()].headline }}</h1>
          <p class="hero-sub">{{ slides[activeSlide()].subline }}</p>

          <div class="hero-cta-group">
            <button type="button" class="btn btn-gold btn-lg" (click)="openConsultation()">
              Book Free Consultation
            </button>
            <a routerLink="/portfolio" class="btn btn-outline-light btn-lg">
              Explore Designs
            </a>
          </div>

          <div class="hero-trust-row">
            <span>✓ 100% PVC &amp; uPVC Materials</span>
            <span>✓ Waterproof &amp; Termite-Proof</span>
            <span>✓ Price Varies With Site Measurements</span>
          </div>

          <div class="slide-dots">
            @for (slide of slides; track slide.image; let i = $index) {
              <button
                type="button"
                class="dot"
                [class.active]="activeSlide() === i"
                (click)="setSlide(i)"
                [attr.aria-label]="'Show slide ' + (i + 1)"
              ></button>
            }
          </div>
        </div>

        <!-- Inline Quick Consultation Card -->
        <aside class="hero-lead-card">
          <div class="lead-card-head">
            <span class="lead-tag">Free Site Visit &amp; Quote</span>
            <h3>Meet Our Interior Designer</h3>
            <p>Get a personalized layout &amp; budget plan for your Jamshedpur home.</p>
          </div>

          @if (heroSubmitted()) {
            <div class="hero-success">
              <div class="ok-circle">✓</div>
              <h4>Request Received!</h4>
              <p>We’ll call <strong>{{ heroForm.phone }}</strong> shortly to confirm your consultation.</p>
              <button type="button" class="btn btn-outline btn-sm" (click)="resetHeroForm()">Send Another Inquiry</button>
            </div>
          } @else {
            <form class="lead-form" (ngSubmit)="submitHeroLead()">
              <input
                class="form-control"
                name="heroName"
                [(ngModel)]="heroForm.customerName"
                placeholder="Full Name *"
                required
              />
              <input
                class="form-control"
                name="heroPhone"
                [(ngModel)]="heroForm.phone"
                placeholder="Phone / WhatsApp Number *"
                required
              />
              <select class="form-control" name="heroHome" [(ngModel)]="heroForm.homeType">
                <option value="1 BHK">1 BHK Home</option>
                <option value="2 BHK">2 BHK Home</option>
                <option value="3 BHK">3 BHK Home</option>
                <option value="4 BHK / Villa">4 BHK / Villa</option>
                <option value="Single Room">Kitchen / Single Room</option>
              </select>
              <input
                class="form-control"
                name="heroLoc"
                [(ngModel)]="heroForm.propertyLocation"
                placeholder="Area (e.g. Mango, Bistupur, Kadma)"
              />

              @if (heroError()) {
                <div class="alert alert-error">{{ heroError() }}</div>
              }

              <button type="submit" class="btn btn-gold btn-lg full-btn" [disabled]="heroSubmitting()">
                {{ heroSubmitting() ? 'Booking...' : 'Book Free Site Measurement' }}
              </button>
              <p class="lead-footnote">
                Or call directly: <a [href]="'tel:' + telHref()">{{ showroom().phone }}</a>
              </p>
            </form>
          }
        </aside>
      </div>
    </section>

    <!-- ============ STATS / TRUST STRIP ============ -->
    <section class="stats-bar">
      <div class="container stats-grid">
        <div class="stat-item">
          <strong>{{ summary()?.portfolioProjects || 9 }}+</strong>
          <span>Curated Showcase Designs</span>
        </div>
        <div class="stat-item">
          <strong>{{ summary()?.warrantyLabel || '10-Year' }}</strong>
          <span>Modular Hardware Assurance</span>
        </div>
        <div class="stat-item">
          <strong>{{ summary()?.deliveryTimeline || '45 Days' }}</strong>
          <span>Typical Move-In Timeline</span>
        </div>
        <div class="stat-item">
          <strong>{{ summary()?.consultationFee || 'FREE' }}</strong>
          <span>Showroom Design Consultation</span>
        </div>
      </div>
    </section>

    <!-- ============ ROOM-BY-ROOM CATEGORIES ============ -->
    <section class="section" id="designs">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Explore Every Space</span>
          <h2 class="section-title">100% PVC &amp; uPVC Interiors for Every Room</h2>
          <p class="section-subtitle">
            Waterproof, termite-proof modular kitchens, wardrobes, fluted TV walls &amp; ceiling panels
            crafted exclusively in PVC &amp; uPVC at our Jamshedpur workshop.
          </p>
        </div>

        <div class="category-grid">
          @for (cat of categories(); track cat.id) {
            <a [routerLink]="['/portfolio']" [queryParams]="{ category: cat.key }" class="cat-card">
              <div class="cat-img-wrap">
                <img [src]="cat.imageUrl" [alt]="cat.name" loading="lazy" />
                <span class="cat-count">{{ cat.designCount }}+ Ideas</span>
              </div>
              <div class="cat-body">
                <span class="cat-tagline">{{ cat.tagline }}</span>
                <h3>{{ cat.name }}</h3>
                <p>{{ cat.description }}</p>
                <div class="cat-footer">
                  <span class="cat-price">Price varies with site measurements</span>
                  <span class="cat-arrow">Explore →</span>
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- ============ FEATURED PORTFOLIO WORKS ============ -->
    <section class="section section-cream" id="portfolio">
      <div class="container">
        <div class="split-head">
          <div class="section-header left" style="margin-bottom: 0;">
            <span class="eyebrow">Our Portfolio</span>
            <h2 class="section-title">Signature PVC &amp; uPVC Interior Works</h2>
            <p class="section-subtitle">Click any project to inspect PVC/uPVC specs &amp; design highlights. Price varies with site measurements.</p>
          </div>
          <a routerLink="/portfolio" class="btn btn-navy">View Full Gallery →</a>
        </div>

        <div class="filter-pills">
          @for (tab of filterTabs; track tab.key) {
            <button
              type="button"
              class="filter-pill"
              [class.active]="activeCategory() === tab.key"
              (click)="selectCategory(tab.key)"
            >
              {{ tab.label }}
            </button>
          }
        </div>

        <div class="project-grid">
          @for (project of displayedProjects(); track project.id) {
            <article class="project-card" (click)="ui.openProject(project)">
              <div class="project-media">
                <img [src]="project.imageUrl" [alt]="project.title" loading="lazy" />
                <span class="proj-badge">{{ project.style }}</span>
                <div class="proj-hover-overlay">
                  <span>View Details &amp; Materials</span>
                </div>
              </div>
              <div class="project-body">
                <div class="proj-meta">
                  <span>{{ project.category | titlecase }}</span>
                  <span>•</span>
                  <span>{{ project.location }}</span>
                </div>
                <h3>{{ project.title }}</h3>
                <div class="proj-foot">
                  <strong>{{ project.priceRangeLabel }}</strong>
                  <span>{{ project.areaSqft }} sq.ft • {{ project.durationWeeks }} wks</span>
                </div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- ============ PVC & uPVC SCOPE PLANNER ============ -->
    <section class="section" id="estimator">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Plan Your Project</span>
          <h2 class="section-title">PVC &amp; uPVC Scope Planner</h2>
          <p class="section-subtitle">
            Select your rooms and preferred PVC/uPVC series. Exact pricing varies with site measurements after a free inspection.
          </p>
        </div>

        <app-cost-estimator></app-cost-estimator>
      </div>
    </section>

    <!-- ============ 5-STEP PROCESS (DesignCafe Workflow) ============ -->
    <section class="section section-navy" id="process">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">How We Work</span>
          <h2 class="section-title">From Showroom Visit to Handover in 5 Steps</h2>
          <p class="section-subtitle">
            Structured execution with dedicated oversight so your home finishes cleanly, transparently, and on schedule.
          </p>
        </div>

        <div class="process-grid">
          @for (step of processSteps; track step.num) {
            <div class="process-card">
              <div class="proc-num">{{ step.num }}</div>
              <h3>{{ step.title }}</h3>
              <p>{{ step.desc }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ============ MATERIAL & FINISH STUDIO ============ -->
    <section class="section section-cream">
      <div class="container">
        <div class="studio-banner">
          <div class="studio-copy">
            <span class="eyebrow">100% PVC &amp; uPVC Studio</span>
            <h2 class="section-title">Exclusively PVC &amp; uPVC Materials</h2>
            <p>
              We work strictly with waterproof, termite-proof rigid PVC foam boards, uPVC shutter profiles,
              fluted PVC louvers &amp; UV marble sheets. Visit our Old Purulia Road showroom to inspect every swatch in person.
            </p>
            <div class="swatch-grid">
              @for (mat of materials(); track mat.id) {
                <div class="swatch-card">
                  <div class="swatch-dot" [style.background]="'linear-gradient(135deg, ' + mat.swatchHex + ' 55%, ' + mat.accentHex + ' 100%)'"></div>
                  <div>
                    <strong>{{ mat.name }}</strong>
                    <small>{{ mat.category }} • {{ mat.durabilityNote }}</small>
                  </div>
                </div>
              }
            </div>
            <div class="studio-actions">
              <a routerLink="/showroom" class="btn btn-navy">Visit Material Showroom</a>
              <a [href]="showroom().mapLink" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                Get Google Maps Directions ↗
              </a>
            </div>
          </div>
          <div class="studio-image">
            <img src="images/showroom-display.jpg" alt="ADAL Housing Solutions Material Studio Showroom" loading="lazy" />
          </div>
        </div>
      </div>
    </section>

    <!-- ============ CLIENT TESTIMONIALS ============ -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="eyebrow">Happy Homeowners</span>
          <h2 class="section-title">Trusted Across Jamshedpur</h2>
          <p class="section-subtitle">Stories from families in Mango, Bistupur, Kadma, and Old Purulia Road.</p>
        </div>

        <div class="testimonial-grid">
          @for (t of testimonials(); track t.id) {
            <div class="test-card">
              <div class="stars">{{ '★'.repeat(t.rating) }}</div>
              <p class="quote">“{{ t.quote }}”</p>
              <div class="test-author">
                <div class="avatar">{{ t.clientName.charAt(0) }}</div>
                <div>
                  <strong>{{ t.clientName }}</strong>
                  <span>{{ t.homeType }} • {{ t.neighborhood }}</span>
                </div>
              </div>
              <span class="test-tag">{{ t.projectType }}</span>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- ============ FINAL SHOWROOM CTA ============ -->
    <section class="cta-strip">
      <div class="container cta-strip-inner">
        <div>
          <span class="eyebrow" style="color: var(--gold-300);">ADAL Housing Solutions</span>
          <h2>Visit Our Showroom Opposite Madina Garden, Mango</h2>
          <p>
            {{ showroom().address }}<br />
            Open Mon–Thu &amp; Sat–Sun (10:30 AM – 8:00 PM) • Closed Fridays
          </p>
        </div>
        <div class="cta-strip-actions">
          <a [href]="showroom().mapLink" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-lg">
            Open in Google Maps
          </a>
          <a [href]="'tel:' + telHref()" class="btn btn-outline-light btn-lg">
            Call {{ showroom().phone }}
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* ---------- HERO ---------- */
    .hero {
      position: relative;
      min-height: 640px;
      display: flex;
      align-items: center;
      padding: 58px 0;
      overflow: hidden;
      background: var(--navy-950);
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      background-size: cover;
      background-position: center;
      opacity: 0;
      transform: scale(1.04);
      transition: opacity 0.9s ease, transform 5s ease;
    }

    .hero-bg.active {
      opacity: 1;
      transform: scale(1);
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        105deg,
        rgba(9, 19, 29, 0.9) 0%,
        rgba(13, 27, 42, 0.72) 52%,
        rgba(9, 19, 29, 0.56) 100%
      );
    }

    .hero-grid {
      position: relative;
      z-index: 2;
      display: grid;
      grid-template-columns: 1.28fr 0.78fr;
      gap: 44px;
      align-items: center;
    }

    .hero-copy {
      color: #ffffff;
    }

    .hero-brand-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: rgba(255, 255, 255, 0.95);
      color: var(--navy-900);
      padding: 5px 14px 5px 6px;
      border-radius: var(--radius-pill);
      font-size: 0.8rem;
      font-weight: 700;
      margin-bottom: 18px;
      box-shadow: var(--shadow-sm);
    }

    .hero-brand-pill img {
      height: 28px;
      width: auto;
      border-radius: 999px;
      object-fit: contain;
    }

    .hero-badge {
      display: block;
      font-size: 0.82rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      color: var(--gold-300);
      margin-bottom: 10px;
    }

    .hero-copy h1 {
      font-family: var(--font-serif);
      font-size: clamp(2.25rem, 4.4vw, 3.65rem);
      line-height: 1.1;
      margin: 0 0 18px;
      font-weight: 700;
      color: #ffffff;
    }

    .hero-sub {
      margin: 0 0 28px;
      font-size: 1.08rem;
      color: rgba(255, 255, 255, 0.86);
      max-width: 560px;
    }

    .hero-cta-group {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin-bottom: 26px;
    }

    .hero-trust-row {
      display: flex;
      flex-wrap: wrap;
      gap: 18px;
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--gold-300);
      margin-bottom: 22px;
    }

    .slide-dots {
      display: flex;
      gap: 8px;
    }

    .dot {
      width: 28px;
      height: 4px;
      border-radius: 4px;
      border: none;
      background: rgba(255, 255, 255, 0.35);
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .dot.active {
      width: 46px;
      background: var(--gold-400);
    }

    /* Lead Capture Card */
    .hero-lead-card {
      background: rgba(255, 255, 255, 0.98);
      border-radius: var(--radius-lg);
      padding: 28px;
      box-shadow: var(--shadow-lg);
      border-top: 4px solid var(--gold-500);
    }

    .lead-card-head h3 {
      font-family: var(--font-serif);
      font-size: 1.4rem;
      margin: 6px 0 4px;
      color: var(--navy-900);
    }

    .lead-card-head p {
      margin: 0 0 18px;
      font-size: 0.88rem;
      color: var(--text-secondary);
    }

    .lead-tag {
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--gold-600);
    }

    .lead-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .full-btn {
      width: 100%;
    }

    .lead-footnote {
      margin: 4px 0 0;
      font-size: 0.82rem;
      text-align: center;
      color: var(--text-muted);
    }

    .lead-footnote a {
      color: var(--navy-900);
      font-weight: 700;
    }

    .hero-success {
      text-align: center;
      padding: 18px 8px;
    }

    .ok-circle {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: var(--success-bg);
      color: var(--success);
      font-size: 1.5rem;
      font-weight: 700;
      display: grid;
      place-items: center;
      margin: 0 auto 12px;
    }

    /* ---------- STATS BAR ---------- */
    .stats-bar {
      background: #ffffff;
      border-bottom: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-xs);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
      padding-top: 28px;
      padding-bottom: 28px;
    }

    .stat-item {
      text-align: center;
      padding: 6px 12px;
      border-right: 1px solid var(--border-subtle);
    }

    .stat-item:last-child {
      border-right: none;
    }

    .stat-item strong {
      display: block;
      font-family: var(--font-serif);
      font-size: 1.9rem;
      color: var(--navy-900);
      line-height: 1.1;
    }

    .stat-item span {
      display: block;
      margin-top: 4px;
      font-size: 0.86rem;
      color: var(--text-secondary);
      font-weight: 500;
    }

    /* ---------- CATEGORY GRID ---------- */
    .category-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .cat-card {
      background: #ffffff;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-xs);
      transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
      display: flex;
      flex-direction: column;
    }

    .cat-card:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-md);
      border-color: var(--gold-300);
    }

    .cat-img-wrap {
      position: relative;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: var(--bg-sand);
    }

    .cat-img-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.45s ease;
    }

    .cat-card:hover .cat-img-wrap img {
      transform: scale(1.06);
    }

    .cat-count {
      position: absolute;
      top: 12px;
      right: 12px;
      background: rgba(13, 27, 42, 0.84);
      color: var(--gold-300);
      padding: 4px 12px;
      border-radius: var(--radius-pill);
      font-size: 0.75rem;
      font-weight: 600;
    }

    .cat-body {
      padding: 20px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .cat-tagline {
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--gold-600);
      font-weight: 700;
    }

    .cat-body h3 {
      margin: 4px 0 8px;
      font-size: 1.2rem;
      color: var(--navy-900);
    }

    .cat-body p {
      margin: 0 0 16px;
      font-size: 0.9rem;
      color: var(--text-secondary);
      flex: 1;
    }

    .cat-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      padding-top: 12px;
      border-top: 1px solid var(--border-subtle);
      font-size: 0.82rem;
    }

    .cat-price {
      font-weight: 600;
      color: var(--gold-600);
    }

    .cat-arrow {
      font-weight: 700;
      color: var(--navy-900);
      white-space: nowrap;
    }

    /* ---------- PORTFOLIO ---------- */
    .split-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      margin-bottom: 24px;
      flex-wrap: wrap;
    }

    .filter-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-bottom: 28px;
    }

    .filter-pill {
      padding: 9px 18px;
      border-radius: var(--radius-pill);
      border: 1.5px solid var(--border-light);
      background: #ffffff;
      color: var(--text-secondary);
      font-weight: 600;
      font-size: 0.88rem;
      cursor: pointer;
      transition: all 0.18s ease;
    }

    .filter-pill:hover {
      border-color: var(--gold-500);
      color: var(--navy-900);
    }

    .filter-pill.active {
      background: var(--navy-900);
      border-color: var(--navy-900);
      color: var(--gold-300);
    }

    .project-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .project-card {
      background: #ffffff;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-xs);
      cursor: pointer;
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }

    .project-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
    }

    .project-media {
      position: relative;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      background: var(--navy-950);
    }

    .project-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.45s ease;
    }

    .project-card:hover .project-media img {
      transform: scale(1.06);
    }

    .proj-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      background: rgba(255, 255, 255, 0.94);
      color: var(--navy-900);
      font-size: 0.74rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: var(--radius-pill);
    }

    .proj-hover-overlay {
      position: absolute;
      inset: 0;
      background: rgba(9, 19, 29, 0.48);
      display: grid;
      place-items: center;
      color: #fff;
      font-weight: 700;
      font-size: 0.9rem;
      opacity: 0;
      transition: opacity 0.25s ease;
    }

    .project-card:hover .proj-hover-overlay {
      opacity: 1;
    }

    .project-body {
      padding: 18px;
    }

    .proj-meta {
      display: flex;
      gap: 6px;
      font-size: 0.78rem;
      color: var(--gold-600);
      font-weight: 600;
      margin-bottom: 6px;
    }

    .project-body h3 {
      margin: 0 0 12px;
      font-size: 1.06rem;
      color: var(--navy-900);
    }

    .proj-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      font-size: 0.8rem;
      padding-top: 10px;
      border-top: 1px solid var(--border-subtle);
    }

    .proj-foot strong {
      color: var(--gold-600);
      font-weight: 600;
    }

    .proj-foot span {
      color: var(--text-muted);
    }

    /* ---------- PROCESS ---------- */
    .process-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 18px;
    }

    .process-card {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(200, 155, 60, 0.28);
      border-radius: var(--radius-md);
      padding: 24px 20px;
      transition: transform 0.2s ease, background 0.2s ease;
    }

    .process-card:hover {
      transform: translateY(-4px);
      background: rgba(255, 255, 255, 0.1);
    }

    .proc-num {
      font-family: var(--font-serif);
      font-size: 2rem;
      font-weight: 700;
      color: var(--gold-300);
      line-height: 1;
      margin-bottom: 14px;
    }

    .process-card h3 {
      margin: 0 0 8px;
      font-size: 1.02rem;
      color: #ffffff;
    }

    .process-card p {
      margin: 0;
      font-size: 0.86rem;
      color: rgba(255, 255, 255, 0.74);
    }

    /* ---------- MATERIAL STUDIO ---------- */
    .studio-banner {
      display: grid;
      grid-template-columns: 1.12fr 1fr;
      gap: 40px;
      align-items: center;
      background: #ffffff;
      border-radius: var(--radius-lg);
      padding: 36px;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--border-subtle);
    }

    .studio-copy p {
      color: var(--text-secondary);
      margin: 0 0 22px;
    }

    .swatch-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 24px;
    }

    .swatch-card {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 12px;
      border-radius: var(--radius-sm);
      background: var(--bg-cream);
      border: 1px solid var(--border-subtle);
    }

    .swatch-dot {
      width: 34px;
      height: 34px;
      border-radius: 8px;
      flex-shrink: 0;
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
    }

    .swatch-card strong {
      display: block;
      font-size: 0.86rem;
      color: var(--navy-900);
    }

    .swatch-card small {
      display: block;
      font-size: 0.74rem;
      color: var(--text-muted);
    }

    .studio-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .studio-image {
      border-radius: var(--radius-md);
      overflow: hidden;
      aspect-ratio: 16 / 11;
    }

    .studio-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* ---------- TESTIMONIALS ---------- */
    .testimonial-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .test-card {
      background: var(--bg-cream);
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .stars {
      color: var(--gold-500);
      font-size: 1rem;
      letter-spacing: 2px;
    }

    .quote {
      margin: 0;
      font-size: 0.9rem;
      color: var(--text-primary);
      flex: 1;
    }

    .test-author {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .avatar {
      width: 38px;
      height: 38px;
      border-radius: 50%;
      background: var(--navy-900);
      color: var(--gold-300);
      font-weight: 700;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }

    .test-author strong {
      display: block;
      font-size: 0.9rem;
      color: var(--navy-900);
    }

    .test-author span {
      display: block;
      font-size: 0.78rem;
      color: var(--text-muted);
    }

    .test-tag {
      display: inline-block;
      align-self: flex-start;
      background: #ffffff;
      border: 1px solid var(--border-light);
      color: var(--gold-600);
      font-size: 0.72rem;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: var(--radius-pill);
    }

    /* ---------- FINAL CTA ---------- */
    .cta-strip {
      background: linear-gradient(125deg, var(--navy-900) 0%, #1c3550 100%);
      color: #ffffff;
      padding: 58px 0;
    }

    .cta-strip-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 28px;
      flex-wrap: wrap;
    }

    .cta-strip h2 {
      font-family: var(--font-serif);
      font-size: clamp(1.55rem, 2.8vw, 2.2rem);
      margin: 4px 0 8px;
      color: #ffffff;
    }

    .cta-strip p {
      margin: 0;
      color: rgba(255, 255, 255, 0.78);
    }

    .cta-strip-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    /* ---------- RESPONSIVE ---------- */
    @media (max-width: 1120px) {
      .hero-grid {
        gap: 30px;
      }
      .process-grid {
        grid-template-columns: repeat(3, 1fr);
      }
      .testimonial-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 1024px) {
      .hero {
        min-height: auto;
        padding: 48px 0 54px;
      }
      .hero-grid {
        grid-template-columns: 1fr;
        gap: 34px;
      }
      .hero-lead-card {
        max-width: 580px;
        width: 100%;
      }
      .category-grid, .project-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
      .studio-banner {
        grid-template-columns: 1fr;
        gap: 28px;
        padding: 28px;
      }
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 0;
        padding-top: 18px;
        padding-bottom: 18px;
      }
      .stat-item {
        padding: 14px 12px;
        border-right: 1px solid var(--border-subtle);
      }
      .stat-item:nth-child(2n) {
        border-right: none;
      }
      .stat-item:nth-child(1),
      .stat-item:nth-child(2) {
        border-bottom: 1px solid var(--border-subtle);
      }
    }

    @media (max-width: 700px) {
      .filter-pills {
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        padding-bottom: 6px;
        margin-left: -16px;
        margin-right: -16px;
        padding-left: 16px;
        padding-right: 16px;
        scrollbar-width: none;
      }
      .filter-pills::-webkit-scrollbar {
        display: none;
      }
      .filter-pill {
        flex-shrink: 0;
        white-space: nowrap;
      }
      .process-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 14px;
      }
      .swatch-grid {
        grid-template-columns: 1fr;
      }
      .split-head {
        align-items: flex-start;
      }
    }

    @media (max-width: 600px) {
      .hero {
        padding: 30px 0 38px;
      }
      .hero-copy h1 {
        font-size: 1.95rem;
      }
      .hero-sub {
        font-size: 0.96rem;
        margin-bottom: 20px;
      }
      .hero-cta-group {
        gap: 10px;
      }
      .hero-cta-group .btn {
        flex: 1 1 100%;
      }
      .hero-trust-row {
        gap: 10px 14px;
        font-size: 0.8rem;
      }
      .hero-lead-card {
        padding: 22px 18px;
      }
      .category-grid, .project-grid, .testimonial-grid {
        grid-template-columns: 1fr;
        gap: 16px;
      }
      .process-grid {
        grid-template-columns: 1fr;
      }
      .stat-item strong {
        font-size: 1.55rem;
      }
      .stat-item span {
        font-size: 0.78rem;
      }
      .studio-banner {
        padding: 20px 16px;
      }
      .studio-actions .btn {
        width: 100%;
      }
      .cta-strip {
        padding: 44px 0;
        text-align: center;
      }
      .cta-strip-inner {
        justify-content: center;
      }
      .cta-strip-actions {
        width: 100%;
      }
      .cta-strip-actions .btn {
        width: 100%;
      }
    }
  `]
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly api = inject(AdalApiService);
  readonly ui = inject(UiStateService);

  readonly showroom = this.api.showroom;
  readonly summary = signal<SiteSummary | null>(null);
  readonly categories = signal<RoomCategory[]>([]);
  readonly allProjects = signal<Project[]>([]);
  readonly displayedProjects = signal<Project[]>([]);
  readonly materials = signal<MaterialSample[]>([]);
  readonly testimonials = signal<Testimonial[]>([]);
  readonly activeCategory = signal('all');
  readonly activeSlide = signal(0);

  private slideTimer: ReturnType<typeof setInterval> | null = null;

  readonly slides: HeroSlide[] = [
    {
      image: 'images/hero-living.jpg',
      badge: '100% PVC & uPVC Interiors • Jamshedpur',
      headline: 'Home Interiors Crafted Around How You Live',
      subline: 'We specialize exclusively in waterproof, termite-proof PVC & uPVC modular kitchens, wardrobes, fluted TV walls & false ceilings.'
    },
    {
      image: 'images/hero-kitchen.jpg',
      badge: 'PVC & uPVC Modular Kitchens',
      headline: 'Waterproof Elegance Built for Daily Indian Cooking',
      subline: 'Rigid PVC foam boards, matte uPVC shutters, zero swelling, zero dampness & smooth soft-close hardware tailored to your site.'
    },
    {
      image: 'images/hero-bedroom.jpg',
      badge: 'Zero-Dampness uPVC Bedrooms',
      headline: 'Where Ideas Become Reality in Every Corner',
      subline: 'Floor-to-ceiling sliding uPVC wardrobes, fluted PVC wall panels & easy-clean custom storage built to last.'
    }
  ];

  readonly filterTabs = [
    { key: 'all', label: 'All Featured' },
    { key: 'kitchen', label: 'Kitchens' },
    { key: 'living', label: 'Living & TV Units' },
    { key: 'bedroom', label: 'Bedrooms' },
    { key: 'wardrobe', label: 'Wardrobes' },
    { key: 'dining', label: 'Dining' },
    { key: 'study', label: 'Kids & Study' }
  ];

  readonly processSteps = [
    { num: '01', title: 'Free Consultation', desc: 'Meet us at our Mango showroom or request a home visit to discuss rooms & PVC/uPVC needs.' },
    { num: '02', title: 'PVC / uPVC Swatches', desc: 'Compare rigid PVC boards, uPVC shutters, fluted louvers & UV marble finishes in person.' },
    { num: '03', title: 'Site Measurement Quote', desc: 'Exact pricing is shared after on-site measurement—price varies with site measurements.' },
    { num: '04', title: 'Workshop Crafting', desc: 'Precision PVC/uPVC fabrication, edge finishing & quality checks inside our workshop.' },
    { num: '05', title: 'Clean Installation', desc: 'Skilled team installs cleanly on-site with waterproof, termite-proof finishing ready to use.' }
  ];

  heroForm = {
    customerName: '',
    phone: '',
    homeType: '2 BHK',
    propertyLocation: 'Jamshedpur',
    sourcePage: 'hero'
  };
  readonly heroSubmitting = signal(false);
  readonly heroSubmitted = signal(false);
  readonly heroError = signal('');

  get telHref(): () => string {
    return () => this.showroom().phone.replace(/[^0-9+]/g, '');
  }

  ngOnInit(): void {
    this.slideTimer = setInterval(() => {
      this.activeSlide.update((i) => (i + 1) % this.slides.length);
    }, 6500);

    this.api.getSummary().subscribe({ next: (s) => this.summary.set(s), error: () => {} });
    this.api.getCategories().subscribe({ next: (c) => this.categories.set(c), error: () => {} });
    this.api.getMaterials().subscribe({ next: (m) => this.materials.set(m), error: () => {} });
    this.api.getTestimonials().subscribe({ next: (t) => this.testimonials.set(t), error: () => {} });
    this.api.getProjects().subscribe({
      next: (list) => {
        this.allProjects.set(list);
        this.displayedProjects.set(list.slice(0, 6));
      },
      error: () => {}
    });
  }

  ngOnDestroy(): void {
    if (this.slideTimer) clearInterval(this.slideTimer);
  }

  setSlide(index: number): void {
    this.activeSlide.set(index);
  }

  selectCategory(key: string): void {
    this.activeCategory.set(key);
    const list = this.allProjects();
    if (key === 'all') {
      this.displayedProjects.set(list.slice(0, 6));
    } else {
      this.displayedProjects.set(list.filter((p) => p.category.toLowerCase() === key));
    }
  }

  openConsultation(): void {
    this.ui.openConsultation({ sourcePage: 'hero-cta' });
  }

  submitHeroLead(): void {
    this.heroError.set('');
    if (!this.heroForm.customerName.trim() || !this.heroForm.phone.trim()) {
      this.heroError.set('Please enter your name and phone number.');
      return;
    }
    this.heroSubmitting.set(true);
    this.api.submitInquiry(this.heroForm).subscribe({
      next: () => {
        this.heroSubmitting.set(false);
        this.heroSubmitted.set(true);
      },
      error: (err) => {
        this.heroSubmitting.set(false);
        this.heroError.set(err?.error?.message || 'Could not submit right now. Please call +91 96935 52231.');
      }
    });
  }

  resetHeroForm(): void {
    this.heroSubmitted.set(false);
    this.heroForm.customerName = '';
    this.heroForm.phone = '';
  }
}
