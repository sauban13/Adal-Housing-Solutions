import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CostEstimatorComponent } from '../../components/cost-estimator/cost-estimator.component';

@Component({
  selector: 'app-estimator-page',
  standalone: true,
  imports: [CommonModule, CostEstimatorComponent],
  template: `
    <section class="page-hero">
      <div class="container">
        <span class="eyebrow" style="color: var(--gold-300);">100% PVC &amp; uPVC Materials</span>
        <h1>PVC &amp; uPVC Scope Planner</h1>
        <p>Select your rooms and preferred PVC/uPVC finish series. Price varies with site measurements—book a free visit for an exact quote.</p>
      </div>
    </section>

    <section class="section section-cream">
      <div class="container">
        <app-cost-estimator></app-cost-estimator>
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
  `]
})
export class EstimatorPageComponent {}
