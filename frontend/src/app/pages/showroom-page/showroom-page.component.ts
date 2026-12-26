import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { AdalApiService } from '../../services/adal-api.service';

@Component({
  selector: 'app-showroom-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" style="color: var(--gold-300);">Visit Our Workshop &amp; Showroom</span>
        <h1>ADAL Housing Solutions — Jamshedpur</h1>
        <p>Experience 100% waterproof PVC &amp; uPVC modular displays, fluted wall louvers, ceiling panels &amp; UV marble sheets opposite Madina Garden, Mango.</p>
      </div>
    </section>

    <section class="section">
      <div class="container showroom-grid">
        <!-- Info Column -->
        <div class="info-col">
          <div class="showroom-photo">
            <img src="images/showroom-display.jpg" alt="ADAL Housing Solutions Showroom" />
          </div>

          <div class="info-card">
            <h3>Showroom Address &amp; Contact</h3>
            <p class="addr">{{ showroom().address }}</p>

            <div class="contact-links">
              <a [href]="'tel:' + telHref()" class="btn btn-navy">
                Call {{ showroom().phone }}
              </a>
              <a [href]="showroom().whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">
                Chat on WhatsApp
              </a>
              <a [href]="showroom().mapLink" target="_blank" rel="noopener noreferrer" class="btn btn-gold">
                Google Maps Directions ↗
              </a>
            </div>
          </div>

          <div class="info-card">
            <h3>Working Hours</h3>
            <ul class="hours-list">
              @for (row of showroom().workingHours; track row.day) {
                <li [class.closed]="row.closed">
                  <span>{{ row.day }}</span>
                  <strong>{{ row.hours }}</strong>
                </li>
              }
            </ul>
          </div>

          <div class="info-card">
            <h3>What’s Inside Our Showroom</h3>
            <ul class="highlight-list">
              @for (item of showroom().showroomHighlights; track item) {
                <li>{{ item }}</li>
              }
            </ul>
          </div>
        </div>

        <!-- Map + Contact Form Column -->
        <div class="right-col">
          <div class="map-card">
            <iframe
              title="ADAL Housing Solutions Location Map"
              [src]="mapEmbedUrl()"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
            <div class="map-bar">
              <span>Old Purulia Road, Road No. 2 West, Opposite Madina Garden, Mango</span>
              <a [href]="showroom().mapLink" target="_blank" rel="noopener noreferrer">Open Exact Pin ↗</a>
            </div>
          </div>

          <div class="form-card">
            <span class="eyebrow">Book Showroom Visit</span>
            <h2>Send Us a Message</h2>
            <p>Schedule a 1-on-1 design meeting or ask about your floor plan.</p>

            @if (submitted()) {
              <div class="alert alert-success">
                Thank you! Your inquiry is saved and our team will call <strong>{{ form.phone }}</strong> shortly.
              </div>
              <button type="button" class="btn btn-outline btn-sm" style="margin-top: 12px;" (click)="reset()">Send Another Message</button>
            } @else {
              <form class="contact-form" (ngSubmit)="submit()">
                <div class="row-2">
                  <div class="form-group">
                    <label class="form-label">Your Name *</label>
                    <input class="form-control" name="name" [(ngModel)]="form.customerName" placeholder="Full Name" required />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Phone / WhatsApp *</label>
                    <input class="form-control" name="phone" [(ngModel)]="form.phone" placeholder="+91 98765 43210" required />
                  </div>
                </div>

                <div class="row-2">
                  <div class="form-group">
                    <label class="form-label">Email (Optional)</label>
                    <input class="form-control" type="email" name="email" [(ngModel)]="form.email" placeholder="you@example.com" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Home Type</label>
                    <select class="form-control" name="homeType" [(ngModel)]="form.homeType">
                      <option>1 BHK</option>
                      <option>2 BHK</option>
                      <option>3 BHK</option>
                      <option>4 BHK / Villa</option>
                      <option>Single Room</option>
                    </select>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Rooms / Services Interested In</label>
                  <input class="form-control" name="roomFocus" [(ngModel)]="form.roomFocus" placeholder="e.g. Modular kitchen, TV unit, sliding wardrobe" />
                </div>

                <div class="form-group">
                  <label class="form-label">Message / Preferred Visit Date</label>
                  <textarea class="form-control" name="message" [(ngModel)]="form.message" rows="4" placeholder="Share any details about your project..."></textarea>
                </div>

                @if (errorMsg()) {
                  <div class="alert alert-error">{{ errorMsg() }}</div>
                }

                <button type="submit" class="btn btn-gold btn-lg" [disabled]="submitting()">
                  {{ submitting() ? 'Sending...' : 'Book Free Showroom Consultation' }}
                </button>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-hero {
      background: linear-gradient(135deg, var(--navy-950), var(--navy-800));
      color: #fff;
      padding: 64px 0 54px;
      text-align: center;
    }

    .page-hero h1 {
      font-family: var(--font-serif);
      font-size: clamp(2rem, 3.8vw, 3rem);
      margin: 0 0 12px;
    }

    .page-hero p {
      margin: 0 auto;
      max-width: 640px;
      color: rgba(255, 255, 255, 0.78);
    }

    .showroom-grid {
      display: grid;
      grid-template-columns: 0.95fr 1.15fr;
      gap: 32px;
      align-items: start;
    }

    .info-col, .right-col {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }

    .showroom-photo {
      border-radius: var(--radius-md);
      overflow: hidden;
      aspect-ratio: 16 / 10;
      box-shadow: var(--shadow-sm);
    }

    .showroom-photo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .info-card, .form-card {
      background: #fff;
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 24px;
      box-shadow: var(--shadow-xs);
    }

    .info-card h3 {
      margin: 0 0 12px;
      color: var(--navy-900);
      font-size: 1.12rem;
    }

    .addr {
      margin: 0 0 18px;
      color: var(--text-secondary);
      font-size: 0.95rem;
    }

    .contact-links {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .hours-list {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.9rem;
    }

    .hours-list li {
      display: flex;
      justify-content: space-between;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--border-subtle);
    }

    .hours-list li:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .hours-list li.closed strong {
      color: var(--danger);
    }

    .highlight-list {
      margin: 0;
      padding-left: 18px;
      color: var(--text-secondary);
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.92rem;
    }

    .map-card {
      position: relative;
      z-index: 1;
      isolation: isolate;
      background: #fff;
      border-radius: var(--radius-md);
      overflow: hidden;
      border: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-sm);
    }

    .map-card iframe {
      width: 100%;
      height: 320px;
      border: 0;
      display: block;
    }

    .map-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 12px 18px;
      background: var(--navy-900);
      color: rgba(255, 255, 255, 0.85);
      font-size: 0.84rem;
      flex-wrap: wrap;
    }

    .map-bar a {
      color: var(--gold-300);
      font-weight: 700;
      white-space: nowrap;
    }

    .form-card h2 {
      font-family: var(--font-serif);
      margin: 0 0 6px;
      color: var(--navy-900);
    }

    .form-card > p {
      margin: 0 0 20px;
      color: var(--text-secondary);
      font-size: 0.92rem;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    @media (max-width: 1024px) {
      .showroom-grid {
        grid-template-columns: 1fr;
        gap: 24px;
      }
      .map-card iframe {
        height: 290px;
      }
    }

    @media (max-width: 600px) {
      .page-hero {
        padding: 44px 0 38px;
      }
      .info-card, .form-card {
        padding: 20px 16px;
      }
      .row-2 {
        grid-template-columns: 1fr;
      }
      .contact-links .btn {
        width: 100%;
      }
      .map-card iframe {
        height: 240px;
      }
    }
  `]
})
export class ShowroomPageComponent {
  private readonly api = inject(AdalApiService);
  private readonly sanitizer = inject(DomSanitizer);

  readonly showroom = this.api.showroom;
  readonly telHref = computed(() => this.showroom().phone.replace(/[^0-9+]/g, ''));

  readonly mapEmbedUrl = computed<SafeResourceUrl>(() => {
    const { latitude, longitude } = this.showroom();
    const bbox = `${longitude - 0.012},${latitude - 0.008},${longitude + 0.012},${latitude + 0.008}`;
    const url = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${latitude},${longitude}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  form = {
    customerName: '',
    phone: '',
    email: '',
    homeType: '2 BHK',
    propertyLocation: 'Jamshedpur',
    roomFocus: '',
    message: '',
    sourcePage: 'showroom'
  };

  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly errorMsg = signal('');

  submit(): void {
    this.errorMsg.set('');
    if (!this.form.customerName.trim() || !this.form.phone.trim()) {
      this.errorMsg.set('Please enter your name and phone number.');
      return;
    }
    this.submitting.set(true);
    this.api.submitInquiry(this.form).subscribe({
      next: () => {
        this.submitting.set(false);
        this.submitted.set(true);
      },
      error: (err) => {
        this.submitting.set(false);
        this.errorMsg.set(err?.error?.message || 'Unable to submit right now. Please call +91 96935 52231.');
      }
    });
  }

  reset(): void {
    this.submitted.set(false);
    this.form.customerName = '';
    this.form.phone = '';
    this.form.email = '';
    this.form.roomFocus = '';
    this.form.message = '';
  }
}
