import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdalApiService } from '../../services/adal-api.service';
import { UiStateService } from '../../services/ui-state.service';

@Component({
  selector: 'app-consultation-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-backdrop" (click)="ui.closeConsultation()">
      <div class="modal-card" (click)="$event.stopPropagation()">
        <button type="button" class="close-btn" (click)="ui.closeConsultation()" aria-label="Close modal">
          ✕
        </button>

        <div class="modal-header">
          <span class="badge badge-gold">Free Design Consultation</span>
          <h2>Bring Your Dream Home to Life</h2>
          <p>
            Share your floor plan details. Our Jamshedpur design team will call you back to schedule
            a complimentary showroom visit or home measurement.
          </p>
        </div>

        @if (submitted()) {
          <div class="success-box">
            <div class="success-icon">✓</div>
            <h3>Thank you, {{ form.customerName }}!</h3>
            <p>
              Your inquiry has been saved. Our ADAL Housing Solutions team will contact you shortly on
              <strong>{{ form.phone }}</strong>.
            </p>
            <div class="success-actions">
              <a [href]="api.showroom().whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">
                Chat on WhatsApp Now
              </a>
              <button type="button" class="btn btn-navy btn-sm" (click)="ui.closeConsultation()">
                Done
              </button>
            </div>
          </div>
        } @else {
          <form class="modal-form" (ngSubmit)="submit()">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input class="form-control" name="customerName" [(ngModel)]="form.customerName" placeholder="Your full name" required />
              </div>
              <div class="form-group">
                <label class="form-label">Phone / WhatsApp *</label>
                <input class="form-control" name="phone" [(ngModel)]="form.phone" placeholder="+91 98765 43210" required />
              </div>
            </div>

            <div class="form-row">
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
              <div class="form-group">
                <label class="form-label">Locality</label>
                <input class="form-control" name="propertyLocation" [(ngModel)]="form.propertyLocation" placeholder="e.g. Mango, Bistupur, Kadma" />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Design Focus / Budget</label>
              <input class="form-control" name="roomFocus" [(ngModel)]="form.roomFocus" placeholder="e.g. Modular Kitchen, Wardrobes, Full Home" />
            </div>

            <div class="form-group">
              <label class="form-label">Notes (Optional)</label>
              <textarea class="form-control" name="message" [(ngModel)]="form.message" rows="3" placeholder="Tell us about your requirements or preferred visit time..."></textarea>
            </div>

            @if (errorMsg()) {
              <div class="alert alert-error">{{ errorMsg() }}</div>
            }

            <button type="submit" class="btn btn-gold btn-lg submit-btn" [disabled]="submitting()">
              {{ submitting() ? 'Submitting...' : 'Request Free Consultation' }}
            </button>
          </form>
        }
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1200;
      background: rgba(9, 19, 29, 0.7);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      animation: fadeIn 0.2s ease;
    }

    .modal-card {
      position: relative;
      width: 100%;
      max-width: 560px;
      max-height: 92vh;
      overflow-y: auto;
      background: #ffffff;
      border-radius: var(--radius-lg);
      padding: 32px;
      box-shadow: var(--shadow-lg);
      border-top: 4px solid var(--gold-500);
    }

    .close-btn {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 1px solid var(--border-light);
      background: #fff;
      cursor: pointer;
      color: var(--navy-900);
      font-size: 1rem;
      display: grid;
      place-items: center;
    }

    .close-btn:hover {
      background: var(--bg-cream);
    }

    .modal-header h2 {
      font-family: var(--font-serif);
      font-size: 1.7rem;
      margin: 12px 0 8px;
      color: var(--navy-900);
    }

    .modal-header p {
      margin: 0 0 22px;
      color: var(--text-secondary);
      font-size: 0.93rem;
    }

    .modal-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .submit-btn {
      width: 100%;
      margin-top: 6px;
    }

    .success-box {
      text-align: center;
      padding: 20px 10px 8px;
    }

    .success-icon {
      width: 60px;
      height: 60px;
      margin: 0 auto 14px;
      border-radius: 50%;
      background: var(--success-bg);
      color: var(--success);
      font-size: 1.8rem;
      font-weight: 700;
      display: grid;
      place-items: center;
    }

    .success-box h3 {
      margin: 0 0 8px;
      color: var(--navy-900);
    }

    .success-box p {
      margin: 0 0 20px;
      color: var(--text-secondary);
    }

    .success-actions {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @media (max-width: 600px) {
      .modal-backdrop {
        align-items: flex-end;
        padding: 0;
      }
      .modal-card {
        border-radius: 20px 20px 0 0;
        max-height: 92dvh;
        padding: 24px 18px calc(24px + env(safe-area-inset-bottom));
      }
      .modal-header h2 {
        font-size: 1.45rem;
        padding-right: 32px;
      }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class ConsultationModalComponent implements OnInit {
  readonly api = inject(AdalApiService);
  readonly ui = inject(UiStateService);

  readonly submitting = signal(false);
  readonly submitted = signal(false);
  readonly errorMsg = signal('');

  form = {
    customerName: '',
    phone: '',
    homeType: '2 BHK',
    propertyLocation: 'Jamshedpur',
    roomFocus: '',
    estimatedBudget: '',
    message: '',
    sourcePage: 'modal'
  };

  ngOnInit(): void {
    const prefill = this.ui.consultationPrefill();
    if (prefill.homeType) this.form.homeType = prefill.homeType;
    if (prefill.roomFocus) this.form.roomFocus = prefill.roomFocus;
    if (prefill.estimatedBudget) this.form.estimatedBudget = prefill.estimatedBudget;
    if (prefill.message) this.form.message = prefill.message;
    if (prefill.sourcePage) this.form.sourcePage = prefill.sourcePage;
  }

  submit(): void {
    this.errorMsg.set('');
    if (!this.form.customerName.trim() || !this.form.phone.trim()) {
      this.errorMsg.set('Please enter both your name and phone number.');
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
        this.errorMsg.set(
          err?.error?.message || 'Unable to submit right now. Please make sure the backend server is running or call +91 96935 52231.'
        );
      }
    });
  }
}
