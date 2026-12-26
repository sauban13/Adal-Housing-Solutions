import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdalApiService } from '../../services/adal-api.service';
import { UiStateService } from '../../services/ui-state.service';
import { EstimateResponse } from '../../models/interior.models';

interface RoomOption {
  key: string;
  label: string;
  desc: string;
}

@Component({
  selector: 'app-cost-estimator',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="est-wrapper">
      <div class="est-controls">
        <!-- Step 1: Home Type -->
        <div class="est-step">
          <div class="step-head">
            <span class="step-num">1</span>
            <div>
              <h3>Select Your Home Type</h3>
              <p>Choose your residence size to plan your PVC &amp; uPVC interior scope.</p>
            </div>
          </div>
          <div class="pill-grid">
            @for (ht of homeTypes; track ht) {
              <button
                type="button"
                class="option-pill"
                [class.selected]="selectedHomeType() === ht"
                (click)="setHomeType(ht)"
              >
                {{ ht }}
              </button>
            }
          </div>
        </div>

        <!-- Step 2: Rooms / Scopes -->
        <div class="est-step">
          <div class="step-head">
            <span class="step-num">2</span>
            <div>
              <h3>Choose Rooms &amp; Interior Scope</h3>
              <p>All units are built exclusively with waterproof, termite-proof PVC &amp; uPVC.</p>
            </div>
          </div>
          <div class="room-grid">
            @for (room of roomOptions; track room.key) {
              <button
                type="button"
                class="room-tile"
                [class.selected]="isRoomSelected(room.key)"
                (click)="toggleRoom(room.key)"
              >
                <div class="room-tile-top">
                  <span class="room-name">{{ room.label }}</span>
                  <span class="check-box">{{ isRoomSelected(room.key) ? '✓' : '+' }}</span>
                </div>
                <span class="room-desc">{{ room.desc }}</span>
              </button>
            }
          </div>
        </div>

        <!-- Step 3: PVC / uPVC Profile Series -->
        <div class="est-step">
          <div class="step-head">
            <span class="step-num">3</span>
            <div>
              <h3>Pick Your PVC / uPVC Series</h3>
              <p>Visit our Jamshedpur showroom to compare rigid PVC &amp; uPVC swatches in person.</p>
            </div>
          </div>
          <div class="tier-grid">
            @for (tier of tiers; track tier.key) {
              <button
                type="button"
                class="tier-card"
                [class.selected]="selectedTier() === tier.key"
                (click)="setTier(tier.key)"
              >
                <div class="tier-badge">{{ tier.tag }}</div>
                <strong>{{ tier.label }}</strong>
                <span>{{ tier.desc }}</span>
              </button>
            }
          </div>
        </div>
      </div>

      <!-- Result Summary Panel (No Prices — Site Measurement Driven) -->
      <aside class="est-result">
        <div class="result-head">
          <span class="eyebrow-light">100% PVC &amp; uPVC Scope Plan</span>
          @if (loading()) {
            <div class="result-price">Updating Scope...</div>
          } @else if (estimate()) {
            <div class="result-price">Price varies with site measurements</div>
            <p class="result-meta">
              {{ estimate()!.homeType }} • {{ estimate()!.finishLabel }} • ~{{ estimate()!.estimatedWeeks }} Weeks Timeline
            </p>
          }
        </div>

        @if (estimate()) {
          <div class="line-items">
            @for (item of estimate()!.lineItems; track item.key) {
              <div class="line-row">
                <div>
                  <strong>{{ item.label }}</strong>
                  <small>{{ item.note }}</small>
                </div>
                <span class="line-amt">Measured on site</span>
              </div>
            }
          </div>
          <p class="disclaimer">{{ estimate()!.disclaimer }}</p>
        }

        <button type="button" class="btn btn-gold btn-lg full-btn" (click)="lockEstimate()">
          Book Free Site Measurement
        </button>
        <a [href]="api.showroom().whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light full-btn">
          Discuss on WhatsApp
        </a>
      </aside>
    </div>
  `,
  styles: [`
    .est-wrapper {
      display: grid;
      grid-template-columns: 1.35fr 0.95fr;
      gap: 28px;
      align-items: start;
    }

    .est-controls {
      display: flex;
      flex-direction: column;
      gap: 22px;
    }

    .est-step {
      background: #ffffff;
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      padding: 24px;
      box-shadow: var(--shadow-xs);
    }

    .step-head {
      display: flex;
      gap: 14px;
      align-items: flex-start;
      margin-bottom: 18px;
    }

    .step-num {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      background: var(--navy-900);
      color: var(--gold-300);
      font-weight: 700;
      font-size: 0.9rem;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }

    .step-head h3 {
      margin: 0 0 2px;
      font-size: 1.08rem;
      color: var(--navy-900);
    }

    .step-head p {
      margin: 0;
      font-size: 0.88rem;
      color: var(--text-muted);
    }

    .pill-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .option-pill {
      padding: 10px 20px;
      border-radius: var(--radius-pill);
      border: 1.5px solid var(--border-light);
      background: #fff;
      font-weight: 600;
      color: var(--navy-800);
      cursor: pointer;
      transition: all 0.18s ease;
    }

    .option-pill:hover {
      border-color: var(--gold-500);
    }

    .option-pill.selected {
      background: var(--navy-900);
      border-color: var(--navy-900);
      color: var(--gold-300);
    }

    .room-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }

    .room-tile {
      text-align: left;
      padding: 14px;
      border-radius: var(--radius-sm);
      border: 1.5px solid var(--border-light);
      background: #fff;
      cursor: pointer;
      transition: all 0.18s ease;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .room-tile:hover {
      border-color: var(--gold-400);
      background: var(--gold-50);
    }

    .room-tile.selected {
      border-color: var(--gold-500);
      background: var(--gold-50);
      box-shadow: 0 0 0 2px rgba(200, 155, 60, 0.2);
    }

    .room-tile-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
    }

    .room-name {
      font-weight: 700;
      font-size: 0.92rem;
      color: var(--navy-900);
    }

    .check-box {
      width: 22px;
      height: 22px;
      border-radius: 6px;
      background: var(--navy-100);
      color: var(--navy-900);
      font-size: 0.78rem;
      font-weight: 800;
      display: grid;
      place-items: center;
    }

    .room-tile.selected .check-box {
      background: var(--gold-500);
      color: var(--navy-950);
    }

    .room-desc {
      font-size: 0.79rem;
      color: var(--text-muted);
    }

    .tier-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    .tier-card {
      text-align: left;
      padding: 14px;
      border-radius: var(--radius-sm);
      border: 1.5px solid var(--border-light);
      background: #fff;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 5px;
      transition: all 0.18s ease;
    }

    .tier-card.selected {
      border-color: var(--navy-900);
      background: var(--navy-900);
      color: #fff;
    }

    .tier-badge {
      font-size: 0.7rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--gold-600);
    }

    .tier-card.selected .tier-badge {
      color: var(--gold-300);
    }

    .tier-card strong {
      font-size: 0.92rem;
    }

    .tier-card span {
      font-size: 0.78rem;
      opacity: 0.78;
    }

    .est-result {
      position: sticky;
      top: 96px;
      background: linear-gradient(155deg, var(--navy-950) 0%, var(--navy-900) 65%, var(--navy-800) 100%);
      color: #fff;
      border-radius: var(--radius-lg);
      padding: 28px;
      box-shadow: var(--shadow-md);
      border: 1px solid rgba(200, 155, 60, 0.35);
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .eyebrow-light {
      display: inline-block;
      font-size: 0.74rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--gold-300);
      margin-bottom: 6px;
    }

    .result-price {
      font-family: var(--font-serif);
      font-size: clamp(1.38rem, 2vw, 1.75rem);
      font-weight: 700;
      color: #ffffff;
      line-height: 1.2;
    }

    .result-meta {
      margin: 8px 0 0;
      font-size: 0.85rem;
      color: rgba(255, 255, 255, 0.74);
    }

    .line-items {
      border-top: 1px solid rgba(255, 255, 255, 0.12);
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      padding: 14px 0;
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-height: 280px;
      overflow-y: auto;
    }

    .line-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }

    .line-row strong {
      display: block;
      font-size: 0.9rem;
    }

    .line-row small {
      display: block;
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.6);
      margin-top: 2px;
    }

    .line-amt {
      white-space: nowrap;
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--gold-300);
      background: rgba(200, 155, 60, 0.14);
      padding: 3px 9px;
      border-radius: var(--radius-pill);
    }

    .disclaimer {
      margin: 0;
      font-size: 0.79rem;
      color: rgba(255, 255, 255, 0.72);
    }

    .full-btn {
      width: 100%;
    }

    @media (max-width: 1024px) {
      .est-wrapper {
        grid-template-columns: 1fr;
      }
      .est-result {
        position: static;
      }
    }

    @media (max-width: 680px) {
      .est-step {
        padding: 18px 16px;
      }
      .room-grid, .tier-grid {
        grid-template-columns: 1fr;
      }
      .option-pill {
        padding: 9px 15px;
        font-size: 0.86rem;
      }
      .est-result {
        padding: 22px 18px;
      }
      .line-row {
        flex-direction: column;
        gap: 6px;
      }
    }
  `]
})
export class CostEstimatorComponent implements OnInit {
  readonly api = inject(AdalApiService);
  private readonly ui = inject(UiStateService);

  readonly homeTypes = ['1 BHK', '2 BHK', '3 BHK', '4 BHK / Villa', 'Single Room'];

  readonly roomOptions: RoomOption[] = [
    { key: 'kitchen', label: 'PVC / uPVC Modular Kitchen', desc: '100% waterproof carcass & soft-close' },
    { key: 'wardrobes', label: 'uPVC Wardrobes', desc: 'Damp-proof sliding or hinged storage' },
    { key: 'tv-unit', label: 'Living & PVC TV Unit', desc: 'Fluted PVC louvers & UV marble sheet' },
    { key: 'bedroom', label: 'Master Bedroom Suite', desc: 'PVC storage bed & wall paneling' },
    { key: 'dining', label: 'Dining & Crockery', desc: 'Glass-front uPVC display showcase' },
    { key: 'ceiling', label: 'PVC False Ceiling', desc: 'Interlocking waterproof ceiling panels' },
    { key: 'kids-study', label: 'Kids / Window Study', desc: 'Smooth-edge PVC desk & storage nook' }
  ];

  readonly tiers: Array<{ key: 'essential' | 'premium' | 'signature'; tag: string; label: string; desc: string }> = [
    { key: 'essential', tag: 'Core', label: 'Rigid PVC Standard', desc: 'Durable waterproof matte finish' },
    { key: 'premium', tag: 'Popular', label: 'uPVC Matte / Gloss', desc: 'Sleek seamless modern shutters' },
    { key: 'signature', tag: 'Designer', label: 'Fluted PVC & UV Marble', desc: '3D louvers & stone-look sheets' }
  ];

  readonly selectedHomeType = signal('2 BHK');
  readonly selectedRooms = signal<string[]>(['kitchen', 'wardrobes', 'tv-unit']);
  readonly selectedTier = signal<'essential' | 'premium' | 'signature'>('premium');
  readonly estimate = signal<EstimateResponse | null>(null);
  readonly loading = signal(false);

  ngOnInit(): void {
    this.refreshEstimate();
  }

  setHomeType(ht: string): void {
    this.selectedHomeType.set(ht);
    this.refreshEstimate();
  }

  setTier(tier: 'essential' | 'premium' | 'signature'): void {
    this.selectedTier.set(tier);
    this.refreshEstimate();
  }

  isRoomSelected(key: string): boolean {
    return this.selectedRooms().includes(key);
  }

  toggleRoom(key: string): void {
    const current = this.selectedRooms();
    if (current.includes(key)) {
      if (current.length === 1) return;
      this.selectedRooms.set(current.filter((r) => r !== key));
    } else {
      this.selectedRooms.set([...current, key]);
    }
    this.refreshEstimate();
  }

  refreshEstimate(): void {
    this.loading.set(true);
    this.api
      .calculateEstimate({
        homeType: this.selectedHomeType(),
        rooms: this.selectedRooms(),
        finishTier: this.selectedTier()
      })
      .subscribe({
        next: (res) => {
          this.estimate.set(res);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      });
  }

  lockEstimate(): void {
    const est = this.estimate();
    const roomSummary = this.selectedRooms().join(', ');
    this.ui.openConsultation({
      homeType: this.selectedHomeType(),
      roomFocus: roomSummary,
      estimatedBudget: 'Price varies with site measurements',
      message: est
        ? `PVC & uPVC Scope Plan (${est.homeType}, ${est.finishLabel}, approx. ${est.estimatedWeeks} weeks). Rooms: ${roomSummary}. Please arrange a free site measurement.`
        : 'Interested in PVC & uPVC interiors. Please arrange a free site measurement.',
      sourcePage: 'scope-planner'
    });
  }
}
