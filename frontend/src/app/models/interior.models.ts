export interface RoomCategory {
  id: number;
  key: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  startingPriceInr: number;
  priceUnit: string;
  designCount: number;
  displayOrder: number;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  category: string;
  style: string;
  location: string;
  areaSqft: number;
  durationWeeks: number;
  priceRangeLabel: string;
  startingPriceInr: number;
  imageUrl: string;
  summary: string;
  materials: string;
  highlights: string;
  featured: boolean;
  createdAt?: string;
}

export interface Testimonial {
  id: number;
  clientName: string;
  neighborhood: string;
  homeType: string;
  rating: number;
  quote: string;
  projectType: string;
}

export interface MaterialSample {
  id: number;
  name: string;
  category: string;
  finishType: string;
  durabilityNote: string;
  swatchHex: string;
  accentHex: string;
  description: string;
}

export interface WorkingHourRow {
  day: string;
  hours: string;
  closed: boolean;
}

export interface ShowroomInfo {
  brandName: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  address: string;
  city: string;
  mapLink: string;
  latitude: number;
  longitude: number;
  workingHours: WorkingHourRow[];
  showroomHighlights: string[];
}

export interface SiteSummary {
  portfolioProjects: number;
  roomCategories: number;
  happyReviews: number;
  warrantyLabel: string;
  deliveryTimeline: string;
  consultationFee: string;
}

export interface EstimateRequest {
  homeType: string;
  rooms: string[];
  finishTier: 'essential' | 'premium' | 'signature';
}

export interface EstimateLineItem {
  key: string;
  label: string;
  note: string;
  minInr: number;
  maxInr: number;
}

export interface EstimateResponse {
  homeType: string;
  finishTier: string;
  finishLabel: string;
  minTotalInr: number;
  maxTotalInr: number;
  formattedRange: string;
  estimatedWeeks: number;
  lineItems: EstimateLineItem[];
  disclaimer: string;
}

export interface InquiryRequest {
  customerName: string;
  phone: string;
  email?: string;
  homeType?: string;
  propertyLocation?: string;
  roomFocus?: string;
  estimatedBudget?: string;
  message?: string;
  sourcePage?: string;
}

export interface ConsultationInquiry extends InquiryRequest {
  id: number;
  status: 'NEW' | 'CONTACTED' | 'SITE_VISIT_SCHEDULED' | 'CLOSED';
  createdAt: string;
}
