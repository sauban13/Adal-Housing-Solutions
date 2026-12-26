import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { AdalApiService } from '../../services/adal-api.service';
import { UiStateService } from '../../services/ui-state.service';
import { Project } from '../../models/interior.models';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" style="color: var(--gold-300);">100% PVC &amp; uPVC Gallery</span>
        <h1>Our PVC &amp; uPVC Interior Portfolio</h1>
        <p>Waterproof, termite-proof modular kitchens, wardrobes, TV walls, ceilings &amp; custom furniture. Price varies with site measurements.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="toolbar">
          <div class="tab-row">
            @for (tab of tabs; track tab.key) {
              <button
                type="button"
                class="tab-btn"
                [class.active]="selectedCategory() === tab.key"
                (click)="setCategory(tab.key)"
              >
                {{ tab.label }}
              </button>
            }
          </div>

          <div class="search-box">
            <input
              type="search"
              class="form-control"
              placeholder="Search style, room or area..."
              [ngModel]="searchTerm()"
              (ngModelChange)="onSearch($event)"
            />
          </div>
        </div>

        @if (loading()) {
          <div class="empty-state">Loading portfolio projects...</div>
        } @else if (projects().length === 0) {
          <div class="empty-state">
            <h3>No matching designs found</h3>
            <p>Try another category or clear your search term.</p>
            <button type="button" class="btn btn-navy btn-sm" (click)="resetFilters()">Show All Designs</button>
          </div>
        } @else {
          <div class="gallery-grid">
            @for (p of projects(); track p.id) {
              <article class="g-card" (click)="ui.openProject(p)">
                <div class="g-media">
                  <img [src]="p.imageUrl" [alt]="p.title" loading="lazy" />
                  <span class="g-pill">{{ p.style }}</span>
                </div>
                <div class="g-body">
                  <div class="g-meta">
                    <span>{{ p.category | titlecase }}</span>
                    <span>•</span>
                    <span>{{ p.location }}</span>
                  </div>
                  <h3>{{ p.title }}</h3>
                  <p>{{ p.summary }}</p>
                  <div class="g-foot">
                    <strong>{{ p.priceRangeLabel }}</strong>
                    <span>{{ p.areaSqft }} sq.ft • {{ p.durationWeeks }} weeks</span>
                  </div>
                </div>
              </article>
            }
          </div>
        }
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

    .toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      flex-wrap: wrap;
      margin-bottom: 30px;
    }

    .tab-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .tab-btn {
      padding: 9px 18px;
      border-radius: var(--radius-pill);
      border: 1.5px solid var(--border-light);
      background: #fff;
      color: var(--text-secondary);
      font-weight: 600;
      font-size: 0.88rem;
      cursor: pointer;
    }

    .tab-btn.active {
      background: var(--navy-900);
      border-color: var(--navy-900);
      color: var(--gold-300);
    }

    .search-box {
      min-width: 260px;
      flex: 0 1 320px;
    }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }

    .g-card {
      background: #fff;
      border: 1px solid var(--border-subtle);
      border-radius: var(--radius-md);
      overflow: hidden;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-xs);
      transition: transform 0.25s ease, box-shadow 0.25s ease;
    }

    .g-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
    }

    .g-media {
      position: relative;
      aspect-ratio: 4 / 3;
      overflow: hidden;
    }

    .g-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.4s ease;
    }

    .g-card:hover .g-media img {
      transform: scale(1.06);
    }

    .g-pill {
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

    .g-body {
      padding: 20px;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .g-meta {
      display: flex;
      gap: 6px;
      font-size: 0.78rem;
      color: var(--gold-600);
      font-weight: 600;
      margin-bottom: 6px;
    }

    .g-body h3 {
      margin: 0 0 8px;
      font-size: 1.12rem;
      color: var(--navy-900);
    }

    .g-body p {
      margin: 0 0 16px;
      font-size: 0.88rem;
      color: var(--text-secondary);
      flex: 1;
    }

    .g-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 6px;
      padding-top: 12px;
      border-top: 1px solid var(--border-subtle);
      font-size: 0.8rem;
    }

    .g-foot strong { color: var(--gold-600); font-weight: 600; }
    .g-foot span { color: var(--text-muted); }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: var(--text-secondary);
    }

    @media (max-width: 1024px) {
      .gallery-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 820px) {
      .toolbar {
        flex-direction: column;
        align-items: stretch;
      }
      .tab-row {
        flex-wrap: nowrap;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        padding-bottom: 6px;
        scrollbar-width: none;
      }
      .tab-row::-webkit-scrollbar {
        display: none;
      }
      .tab-btn {
        flex-shrink: 0;
        white-space: nowrap;
      }
      .search-box {
        width: 100%;
        min-width: 0;
        flex: none;
      }
    }

    @media (max-width: 600px) {
      .page-hero {
        padding: 44px 0 38px;
      }
      .gallery-grid { grid-template-columns: 1fr; gap: 18px; }
    }
  `]
})
export class PortfolioComponent implements OnInit {
  private readonly api = inject(AdalApiService);
  private readonly route = inject(ActivatedRoute);
  readonly ui = inject(UiStateService);

  readonly tabs = [
    { key: 'all', label: 'All Works' },
    { key: 'kitchen', label: 'Modular Kitchens' },
    { key: 'living', label: 'Living & TV Units' },
    { key: 'bedroom', label: 'Bedrooms' },
    { key: 'wardrobe', label: 'Wardrobes' },
    { key: 'dining', label: 'Dining' },
    { key: 'study', label: 'Kids & Study' }
  ];

  readonly selectedCategory = signal('all');
  readonly searchTerm = signal('');
  readonly projects = signal<Project[]>([]);
  readonly loading = signal(false);

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const cat = params.get('category') || 'all';
      this.selectedCategory.set(cat);
      this.fetchProjects();
    });
  }

  setCategory(key: string): void {
    this.selectedCategory.set(key);
    this.fetchProjects();
  }

  onSearch(val: string): void {
    this.searchTerm.set(val);
    this.fetchProjects();
  }

  resetFilters(): void {
    this.selectedCategory.set('all');
    this.searchTerm.set('');
    this.fetchProjects();
  }

  private fetchProjects(): void {
    this.loading.set(true);
    this.api.getProjects(this.selectedCategory(), this.searchTerm()).subscribe({
      next: (list) => {
        this.projects.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }
}
