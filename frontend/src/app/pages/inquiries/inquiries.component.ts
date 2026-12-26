import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdalApiService } from '../../services/adal-api.service';
import { ConsultationInquiry } from '../../models/interior.models';

@Component({
  selector: 'app-inquiries',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" style="color: var(--gold-300);">Spring Boot H2 Database Portal</span>
        <h1>Showroom Consultation Leads</h1>
        <p>Track consultation requests, estimator quotes &amp; showroom bookings submitted through the website.</p>
      </div>
    </section>

    <section class="section section-cream">
      <div class="container">
        <div class="leads-bar">
          <div>
            <strong>{{ inquiries().length }}</strong> total lead(s) stored
          </div>
          <button type="button" class="btn btn-navy btn-sm" (click)="load()">Refresh Leads</button>
        </div>

        @if (errorMsg()) {
          <div class="alert alert-error">{{ errorMsg() }}</div>
        } @else if (loading()) {
          <div class="empty-card">Loading saved inquiries from Spring Boot API...</div>
        } @else if (inquiries().length === 0) {
          <div class="empty-card">
            <h3>No consultation leads yet</h3>
            <p>Submit any consultation or cost-estimator form on the site and it will appear here immediately.</p>
          </div>
        } @else {
          <div class="table-wrap">
            <table class="leads-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Phone</th>
                  <th>Home &amp; Area</th>
                  <th>Focus / Budget</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (item of inquiries(); track item.id) {
                  <tr>
                    <td data-label="Client">
                      <strong>{{ item.customerName }}</strong>
                      @if (item.email) { <small>{{ item.email }}</small> }
                    </td>
                    <td data-label="Phone">
                      <a [href]="'tel:' + item.phone" class="phone-link">{{ item.phone }}</a>
                    </td>
                    <td data-label="Home & Area">
                      <span>{{ item.homeType || '—' }}</span>
                      <small>{{ item.propertyLocation || 'Jamshedpur' }}</small>
                    </td>
                    <td data-label="Focus / Budget">
                      <span>{{ item.roomFocus || item.message || 'General Inquiry' }}</span>
                      @if (item.estimatedBudget) {
                        <small class="budget">{{ item.estimatedBudget }}</small>
                      }
                    </td>
                    <td data-label="Source">
                      <span class="badge badge-navy">{{ item.sourcePage || 'web' }}</span>
                    </td>
                    <td data-label="Status">
                      <select
                        class="status-select"
                        [ngModel]="item.status"
                        (ngModelChange)="changeStatus(item, $event)"
                      >
                        <option value="NEW">New</option>
                        <option value="CONTACTED">Contacted</option>
                        <option value="SITE_VISIT_SCHEDULED">Site Visit Scheduled</option>
                        <option value="CLOSED">Closed</option>
                      </select>
                    </td>
                    <td data-label="Action">
                      <button type="button" class="del-btn" (click)="remove(item.id)">Delete</button>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </section>
  `,
  styles: [`
    .page-hero {
      background: linear-gradient(135deg, var(--navy-950), var(--navy-800));
      color: #fff;
      padding: 54px 0 46px;
      text-align: center;
    }

    .page-hero h1 {
      font-family: var(--font-serif);
      font-size: clamp(1.9rem, 3.4vw, 2.7rem);
      margin: 0 0 10px;
    }

    .page-hero p {
      margin: 0 auto;
      max-width: 600px;
      color: rgba(255, 255, 255, 0.78);
    }

    .leads-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
      color: var(--navy-900);
    }

    .empty-card {
      background: #fff;
      border-radius: var(--radius-md);
      padding: 48px 24px;
      text-align: center;
      color: var(--text-secondary);
      border: 1px solid var(--border-subtle);
    }

    .table-wrap {
      background: #fff;
      border-radius: var(--radius-md);
      overflow-x: auto;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--border-subtle);
    }

    .leads-table {
      width: 100%;
      border-collapse: collapse;
      min-width: 820px;
      font-size: 0.88rem;
    }

    .leads-table th, .leads-table td {
      padding: 14px 16px;
      text-align: left;
      border-bottom: 1px solid var(--border-subtle);
      vertical-align: top;
    }

    .leads-table th {
      background: var(--navy-900);
      color: #fff;
      font-size: 0.76rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .leads-table td small {
      display: block;
      color: var(--text-muted);
      font-size: 0.78rem;
      margin-top: 2px;
    }

    .leads-table td small.budget {
      color: var(--gold-600);
      font-weight: 700;
    }

    .phone-link {
      color: var(--navy-900);
      font-weight: 600;
    }

    .status-select {
      padding: 6px 10px;
      border-radius: 6px;
      border: 1px solid var(--border-light);
      background: var(--bg-cream);
      font-weight: 600;
      font-size: 0.8rem;
    }

    .del-btn {
      background: var(--danger-bg);
      color: var(--danger);
      border: 1px solid #f7c7c2;
      padding: 5px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
    }

    .del-btn:hover {
      background: #fee4e2;
    }

    @media (max-width: 768px) {
      .page-hero {
        padding: 42px 0 36px;
      }
      .leads-table {
        min-width: 0;
      }
      .leads-table thead {
        display: none;
      }
      .table-wrap {
        background: transparent;
        box-shadow: none;
        border: none;
      }
      .leads-table tbody {
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .leads-table tr {
        display: block;
        background: #fff;
        border-radius: var(--radius-md);
        border: 1px solid var(--border-subtle);
        box-shadow: var(--shadow-xs);
        padding: 12px 16px;
      }
      .leads-table td {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 9px 0;
        text-align: right;
      }
      .leads-table td:last-child {
        border-bottom: none;
      }
      .leads-table td::before {
        content: attr(data-label);
        font-size: 0.72rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--text-muted);
        text-align: left;
      }
    }
  `]
})
export class InquiriesComponent implements OnInit {
  private readonly api = inject(AdalApiService);

  readonly inquiries = signal<ConsultationInquiry[]>([]);
  readonly loading = signal(false);
  readonly errorMsg = signal('');

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMsg.set('');
    this.api.listInquiries().subscribe({
      next: (list) => {
        this.inquiries.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.errorMsg.set('Unable to reach the Spring Boot backend at http://localhost:8080. Start the backend server and refresh.');
      }
    });
  }

  changeStatus(item: ConsultationInquiry, status: ConsultationInquiry['status']): void {
    this.api.updateInquiryStatus(item.id, status).subscribe({
      next: (updated) => {
        this.inquiries.update((list) => list.map((row) => (row.id === updated.id ? updated : row)));
      }
    });
  }

  remove(id: number): void {
    this.api.deleteInquiry(id).subscribe({
      next: () => {
        this.inquiries.update((list) => list.filter((row) => row.id !== id));
      }
    });
  }
}
