export type Language = 'en' | 'ur';

export interface HospitalLocation {
  id: string;
  nameEn: string;
  nameUr: string;
  areaEn: string;
  areaUr: string;
  addressEn: string;
  addressUr: string;
  scheduleEn: string;
  scheduleUr: string;
  days: number[]; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  timeRangeEn: string;
  timeRangeUr: string;
  feeEn: string;
  feeUr: string;
  mapQuery: string;
  embedMapUrl?: string;
  isPopular?: boolean;
}

export interface TreatmentItem {
  id: string;
  titleEn: string;
  titleUr: string;
  category: 'stones' | 'prostate' | 'andrology' | 'laparoscopic' | 'general';
  summaryEn: string;
  summaryUr: string;
  detailsEn: string[];
  detailsUr: string[];
  techUsedEn: string;
  techUsedUr: string;
  recoveryEn: string;
  recoveryUr: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  treatmentEn: string;
  treatmentUr: string;
  rating: number;
  date: string;
  commentEn: string;
  commentUr: string;
  verified: boolean;
}

export interface FaqItem {
  qEn: string;
  qUr: string;
  aEn: string;
  aUr: string;
  category: string;
}

export interface ThemeConfig {
  doctorNameEn: string;
  doctorNameUr: string;
  doctorTitleEn: string;
  doctorTitleUr: string;
  phone: string;
  whatsapp: string;
  email: string;
  primaryColor: string;
  mapsEmbedUrl: string;
  emergencyNoticeEn: string;
  emergencyNoticeUr: string;
}
