import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, of, tap } from 'rxjs';
import {
  ConsultationInquiry,
  EstimateRequest,
  EstimateResponse,
  InquiryRequest,
  MaterialSample,
  Project,
  RoomCategory,
  ShowroomInfo,
  SiteSummary,
  Testimonial
} from '../models/interior.models';
import {
  STATIC_CATEGORIES,
  STATIC_MATERIALS,
  STATIC_PROJECTS,
  STATIC_SUMMARY,
  STATIC_TESTIMONIALS,
  computeLocalScopePlan
} from './static-data';

const LOCAL_LEADS_KEY = 'adal_saved_leads_v1';

export const DEFAULT_SHOWROOM: ShowroomInfo = {
  brandName: 'ADAL Housing Solutions',
  tagline: 'Where Ideas Become Reality',
  phone: '+91 96935 52231',
  whatsappNumber: '919693552231',
  whatsappUrl:
    'https://wa.me/919693552231?text=Hello%20ADAL%20Housing%20Solutions%2C%20I%20would%20like%20to%20book%20a%20free%20PVC%20%26%20uPVC%20interior%20consultation%20and%20site%20measurement.',
  address: 'Old Purulia Road, Road No. 2 West, Opposite Madina Garden, Mango, Jamshedpur, Jharkhand 831012',
  city: 'Jamshedpur, Jharkhand',
  mapLink: 'https://share.google/JpjJElP2dCv9p6vAh',
  latitude: 22.815,
  longitude: 86.205,
  workingHours: [
    { day: 'Monday', hours: '10:30 AM – 8:00 PM', closed: false },
    { day: 'Tuesday', hours: '10:30 AM – 8:00 PM', closed: false },
    { day: 'Wednesday', hours: '10:30 AM – 8:00 PM', closed: false },
    { day: 'Thursday', hours: '10:30 AM – 8:00 PM', closed: false },
    { day: 'Friday', hours: 'Closed', closed: true },
    { day: 'Saturday', hours: '10:30 AM – 8:00 PM', closed: false },
    { day: 'Sunday', hours: '10:30 AM – 8:00 PM', closed: false }
  ],
  showroomHighlights: [
    '100% PVC & uPVC Waterproof Modular Kitchen & Wardrobe Displays',
    'Fluted PVC Wall Louvers, Ceiling Panels & UV Marble Sheets',
    'Soft-Close Hardware & Color Finish Swatch Gallery',
    'Free 1-on-1 Consultation & On-Site Measurement (Price varies with site measurements)'
  ]
};

@Injectable({ providedIn: 'root' })
export class AdalApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'api';

  readonly showroom = signal<ShowroomInfo>(DEFAULT_SHOWROOM);

  getShowroom(): Observable<ShowroomInfo> {
    return this.http.get<ShowroomInfo>(`${this.baseUrl}/showroom`).pipe(
      tap((info) => this.showroom.set(info)),
      catchError(() => of(DEFAULT_SHOWROOM))
    );
  }

  getSummary(): Observable<SiteSummary> {
    return this.http.get<SiteSummary>(`${this.baseUrl}/summary`).pipe(
      catchError(() => of(STATIC_SUMMARY))
    );
  }

  getCategories(): Observable<RoomCategory[]> {
    return this.http.get<RoomCategory[]>(`${this.baseUrl}/categories`).pipe(
      catchError(() => of(STATIC_CATEGORIES))
    );
  }

  getProjects(category?: string, query?: string, featured?: boolean): Observable<Project[]> {
    let params = new HttpParams();
    if (category && category !== 'all') params = params.set('category', category);
    if (query && query.trim()) params = params.set('q', query.trim());
    if (featured !== undefined) params = params.set('featured', String(featured));
    return this.http.get<Project[]>(`${this.baseUrl}/projects`, { params }).pipe(
      catchError(() => of(this.filterStaticProjects(category, query, featured)))
    );
  }

  getMaterials(): Observable<MaterialSample[]> {
    return this.http.get<MaterialSample[]>(`${this.baseUrl}/materials`).pipe(
      catchError(() => of(STATIC_MATERIALS))
    );
  }

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.baseUrl}/testimonials`).pipe(
      catchError(() => of(STATIC_TESTIMONIALS))
    );
  }

  calculateEstimate(req: EstimateRequest): Observable<EstimateResponse> {
    return this.http.post<EstimateResponse>(`${this.baseUrl}/estimate`, req).pipe(
      catchError(() => of(computeLocalScopePlan(req)))
    );
  }

  submitInquiry(req: InquiryRequest): Observable<ConsultationInquiry> {
    return this.http.post<ConsultationInquiry>(`${this.baseUrl}/inquiries`, req).pipe(
      catchError(() => {
        // Fallback for static hosting (e.g., GitHub Pages) so leads save locally on device
        const saved = this.saveLocalLead(req);
        return of(saved);
      })
    );
  }

  listInquiries(): Observable<ConsultationInquiry[]> {
    return this.http.get<ConsultationInquiry[]>(`${this.baseUrl}/inquiries`).pipe(
      catchError(() => of(this.readLocalLeads()))
    );
  }

  updateInquiryStatus(
    id: number,
    status: ConsultationInquiry['status']
  ): Observable<ConsultationInquiry> {
    return this.http.patch<ConsultationInquiry>(`${this.baseUrl}/inquiries/${id}/status`, { status }).pipe(
      catchError(() => {
        const leads = this.readLocalLeads();
        const found = leads.find((l) => l.id === id);
        if (found) {
          found.status = status;
          this.writeLocalLeads(leads);
          return of(found);
        }
        return of({
          id,
          customerName: '',
          phone: '',
          status,
          createdAt: new Date().toISOString()
        });
      })
    );
  }

  deleteInquiry(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/inquiries/${id}`).pipe(
      catchError(() => {
        const remaining = this.readLocalLeads().filter((l) => l.id !== id);
        this.writeLocalLeads(remaining);
        return of(void 0);
      })
    );
  }

  private filterStaticProjects(category?: string, query?: string, featured?: boolean): Project[] {
    let list = STATIC_PROJECTS;
    if (featured === true) list = list.filter((p) => p.featured);
    if (category && category !== 'all') {
      const cat = category.toLowerCase().trim();
      list = list.filter((p) => p.category.toLowerCase() === cat);
    }
    if (query && query.trim()) {
      const q = query.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.style.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q)
      );
    }
    return list;
  }

  private readLocalLeads(): ConsultationInquiry[] {
    try {
      const raw = localStorage.getItem(LOCAL_LEADS_KEY);
      return raw ? (JSON.parse(raw) as ConsultationInquiry[]) : [];
    } catch {
      return [];
    }
  }

  private writeLocalLeads(leads: ConsultationInquiry[]): void {
    try {
      localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(leads));
    } catch {
      // Ignore storage quota errors
    }
  }

  private saveLocalLead(req: InquiryRequest): ConsultationInquiry {
    const leads = this.readLocalLeads();
    const record: ConsultationInquiry = {
      id: Date.now(),
      customerName: req.customerName.trim(),
      phone: req.phone.trim(),
      email: req.email?.trim(),
      homeType: req.homeType || '2 BHK',
      propertyLocation: req.propertyLocation || 'Jamshedpur',
      roomFocus: req.roomFocus,
      estimatedBudget: req.estimatedBudget || 'Price varies with site measurements',
      message: req.message,
      sourcePage: req.sourcePage || 'github-pages',
      status: 'NEW',
      createdAt: new Date().toISOString()
    };
    this.writeLocalLeads([record, ...leads]);
    return record;
  }
}
