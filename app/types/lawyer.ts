export interface RepresentativeMatter {
  title: string;
  description: string;
  year?: string;
}

export interface Review {
  id: string;
  authorName: string;
  authorRole: string;
  company?: string;
  rating: number;
  date: string;
  comment: string;
  practiceArea: string;
}

export interface Lawyer {
  id: string;
  name: string;
  title: string;
  firm: string;
  firmId?: string;
  city: string;
  country: "United States" | "United Kingdom" | "Europe";
  location: string; // e.g. "New York, NY" or "London, UK"
  primaryPracticeArea: string;
  practiceAreas: string[];
  yearsExperience: number;
  languages: string[];
  education: string[];
  memberships: string[];
  barAdmissions: string[];
  biography: string;
  specializations: string[];
  representativeMatters: RepresentativeMatter[];
  portrait: string;
  availability: "Available Today" | "Available This Week" | "Next 48 Hours" | "Accepting Clients";
  verified: boolean;
  rating: number;
  reviewCount: number;
  hourlyRate?: number;
  consultationTypes: ("Video Call" | "Phone Consultation" | "Document Review" | "In-Person Meeting")[];
}

export interface PracticeArea {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullOverview: string;
  commonIssues: string[];
  typicalServices: string[];
  lawyerCount: number;
  category: "Business & Corporate" | "Individual & Family" | "Specialized Practice";
  iconName: string;
}

export interface LawFirm {
  id: string;
  name: string;
  tagline: string;
  description: string;
  city: string;
  country: string;
  headquarters: string;
  offices: string[];
  foundedYear: number;
  lawyerCount: number;
  specialties: string[];
  logoUrl: string;
  bannerUrl: string;
  websiteUrl: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
}

export interface ConsultationRequest {
  id: string;
  lawyerId: string;
  lawyerName: string;
  consultationType: string;
  preferredDate: string;
  preferredTime: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  legalMatter: string;
  status: "Submitted" | "Confirmed" | "Completed";
  createdAt: string;
}
