import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../models/interior.models';
import { UiStateService } from '../../services/ui-state.service';
import { AdalApiService } from '../../services/adal-api.service';

@Component({
  selector: 'app-project-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pm-backdrop" (click)="ui.closeProject()">
      <div class="pm-card" (click)="$event.stopPropagation()">
        <button type="button" class="pm-close" (click)="ui.closeProject()" aria-label="Close project details">
          ✕
        </button>

        <div class="pm-media">
          <img [src]="project.imageUrl" [alt]="project.title" />
          <span class="pm-style-badge">{{ project.style }}</span>
        </div>

        <div class="pm-body">
          <div class="pm-meta-top">
            <span class="badge badge-gold">{{ project.category | titlecase }}</span>
            <span class="pm-loc">{{ project.location }}</span>
          </div>

          <h2>{{ project.title }}</h2>
          <p class="pm-summary">{{ project.summary }}</p>

          <div class="pm-specs">
            <div class="spec-item">
              <span class="spec-label">Pricing</span>
              <span class="spec-value gold">Price varies with site measurements</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Area</span>
              <span class="spec-value">{{ project.areaSqft }} sq. ft.</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">Timeline</span>
              <span class="spec-value">{{ project.durationWeeks }} weeks</span>
            </div>
          </div>

          @if (highlightsList.length > 0) {
            <div class="pm-section">
              <h4>Design Highlights</h4>
              <ul class="pm-highlights">
                @for (item of highlightsList; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
          }

          @if (materialsList.length > 0) {
            <div class="pm-section">
              <h4>Materials Used</h4>
              <div class="pm-chips">
                @for (mat of materialsList; track mat) {
                  <span class="chip">{{ mat }}</span>
                }
              </div>
            </div>
          }

          <div class="pm-actions">
            <button type="button" class="btn btn-gold btn-lg" (click)="ui.requestProjectLook(project)">
              Get Quote for This Look
            </button>
            <a [href]="whatsappUrl" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg">
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pm-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1150;
      background: rgba(9, 19, 29, 0.74);
      backdrop-filter: blur(6px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .pm-card {
      position: relative;
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      width: 100%;
      max-width: 1020px;
      max-height: 92vh;
      overflow-y: auto;
      background: #ffffff;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
    }

    .pm-close {
      position: absolute;
      top: 14px;
      right: 14px;
      z-index: 5;
      width: 38px;
      height: 38px;
      border-radius: 50%;
      border: 1px solid var(--border-light);
      background: rgba(255, 255, 255, 0.94);
      cursor: pointer;
      color: var(--navy-900);
      font-size: 1rem;
      display: grid;
      place-items: center;
    }

    .pm-media {
      position: relative;
      min-height: 360px;
      background: var(--navy-950);
    }

    .pm-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .pm-style-badge {
      position: absolute;
      bottom: 16px;
      left: 16px;
      background: rgba(13, 27, 42, 0.85);
      color: var(--gold-300);
      padding: 6px 14px;
      border-radius: var(--radius-pill);
      font-size: 0.8rem;
      font-weight: 600;
      backdrop-filter: blur(4px);
    }

    .pm-body {
      padding: 32px;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    .pm-meta-top {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-right: 36px;
    }

    .pm-loc {
      font-size: 0.86rem;
      color: var(--text-muted);
      font-weight: 500;
    }

    .pm-body h2 {
      font-family: var(--font-serif);
      font-size: 1.75rem;
      line-height: 1.22;
      margin: 0;
      color: var(--navy-900);
    }

    .pm-summary {
      margin: 0;
      color: var(--text-secondary);
      font-size: 0.95rem;
    }

    .pm-specs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      background: var(--bg-cream);
      border-radius: var(--radius-md);
      padding: 14px;
    }

    .spec-item {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .spec-label {
      font-size: 0.74rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--text-muted);
      font-weight: 600;
    }

    .spec-value {
      font-size: 0.96rem;
      font-weight: 700;
      color: var(--navy-900);
    }

    .spec-value.gold {
      color: var(--gold-600);
    }

    .pm-section h4 {
      margin: 0 0 8px;
      font-size: 0.86rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--navy-800);
    }

    .pm-highlights {
      margin: 0;
      padding-left: 18px;
      color: var(--text-secondary);
      font-size: 0.9rem;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .pm-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .chip {
      background: var(--navy-100);
      color: var(--navy-900);
      padding: 5px 12px;
      border-radius: var(--radius-pill);
      font-size: 0.8rem;
      font-weight: 600;
    }

    .pm-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
      margin-top: auto;
      padding-top: 8px;
    }

    @media (max-width: 900px) {
      .pm-card {
        grid-template-columns: 1fr;
        max-width: 680px;
        max-height: 92dvh;
      }
      .pm-media {
        min-height: 260px;
        max-height: 360px;
      }
      .pm-body {
        padding: 26px;
      }
    }

    @media (max-width: 560px) {
      .pm-backdrop {
        align-items: flex-end;
        padding: 0;
      }
      .pm-card {
        border-radius: 20px 20px 0 0;
        max-height: 94dvh;
      }
      .pm-media {
        min-height: 210px;
        max-height: 250px;
      }
      .pm-body {
        padding: 20px 18px calc(24px + env(safe-area-inset-bottom));
      }
      .pm-body h2 {
        font-size: 1.42rem;
      }
      .pm-specs {
        grid-template-columns: 1fr 1fr;
      }
      .pm-actions .btn {
        width: 100%;
      }
    }
  `]
})
export class ProjectModalComponent {
  @Input({ required: true }) project!: Project;

  readonly ui = inject(UiStateService);
  private readonly api = inject(AdalApiService);

  get highlightsList(): string[] {
    return this.project.highlights
      ? this.project.highlights.split('|').map((s) => s.trim()).filter(Boolean)
      : [];
  }

  get materialsList(): string[] {
    return this.project.materials
      ? this.project.materials.split(',').map((s) => s.trim()).filter(Boolean)
      : [];
  }

  get whatsappUrl(): string {
    const text = encodeURIComponent(
      `Hello ADAL Housing Solutions, I saw the PVC/uPVC design "${this.project.title}" on your website and would like to schedule a site measurement for pricing.`
    );
    return `https://wa.me/${this.api.showroom().whatsappNumber}?text=${text}`;
  }
}
