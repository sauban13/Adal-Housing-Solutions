import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { PortfolioComponent } from './pages/portfolio/portfolio.component';
import { EstimatorPageComponent } from './pages/estimator-page/estimator-page.component';
import { ShowroomPageComponent } from './pages/showroom-page/showroom-page.component';
import { InquiriesComponent } from './pages/inquiries/inquiries.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'ADAL Housing Solutions | Interior Design & Showroom, Jamshedpur' },
  { path: 'portfolio', component: PortfolioComponent, title: 'Portfolio | ADAL Housing Solutions' },
  { path: 'estimator', component: EstimatorPageComponent, title: 'PVC & uPVC Scope Planner | ADAL Housing Solutions' },
  { path: 'showroom', component: ShowroomPageComponent, title: 'Visit Showroom & Contact | ADAL Housing Solutions' },
  { path: 'inquiries', component: InquiriesComponent, title: 'Showroom Inquiries | ADAL Housing Solutions' },
  { path: '**', redirectTo: '' }
];
