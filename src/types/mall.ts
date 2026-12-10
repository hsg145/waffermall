export type OfferStatus = 'draft' | 'published' | 'scheduled' | 'expired';

export type MessageStatus = 'new' | 'in_review' | 'replied' | 'archived';

export type GalleryCategory = 'mall' | 'products' | 'categories' | 'offers' | 'events';

export type AdminRole = 'super_admin' | 'editor' | 'offers_manager' | 'content_manager';

export type HomeSectionId =
  | 'features'
  | 'categories'
  | 'featured_offers'
  | 'opening_banner'
  | 'about'
  | 'branch_tour'
  | 'gallery'
  | 'location'
  | 'testimonials'
  | 'faq'
  | 'final_cta';

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  artworkKey: string;
  displayOrder: number;
  visible: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  previousPrice?: number;
  weightOrSize: string;
  categoryId: string;
  image: string;
  artworkKey: string;
  published: boolean;
  displayOrder: number;
  createdAt: string;
}

export interface Offer {
  id: string;
  productId?: string;
  title: string;
  description: string;
  weightOrSize: string;
  price: number;
  previousPrice?: number;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  terms: string;
  categoryId: string;
  image: string;
  artworkKey: string;
  featured: boolean;
  displayOrder: number;
  status: OfferStatus;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: GalleryCategory;
  image: string;
  artworkKey?: string;
  displayOrder: number;
  visible: boolean;
  featured: boolean;
}

export interface MediaAsset {
  id: string;
  name: string;
  altText: string;
  url: string;
  folder: 'hero' | 'categories' | 'products' | 'offers' | 'gallery' | 'brand';
  isCover?: boolean;
  createdAt: string;
}

export interface Testimonial {
  id: string;
  authorName: string;
  authorRole: string;
  rating: number;
  comment: string;
  publishedAt: string;
  approved: boolean;
  visible: boolean;
  isSamplePreview: boolean;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: MessageStatus;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  displayOrder: number;
}

export interface FeaturePillar {
  id: string;
  title: string;
  description: string;
  iconName: 'layers' | 'percent' | 'home' | 'sparkles';
}

export interface HomepageConfig {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroImage: string;
  openingBannerTitle: string;
  openingBannerSubtitle: string;
  openingDate: string; // ISO string or YYYY-MM-DDTHH:mm:ss
  openingCountdownEnabled: boolean;
  openingBannerImage: string;
  aboutTitle: string;
  aboutDescription: string;
  aboutVision: string;
  aboutMission: string;
  aboutValues: string;
  aboutImage: string;
  finalCtaTitle: string;
  finalCtaSubtitle: string;
  features: FeaturePillar[];
  sectionOrder: HomeSectionId[];
  hiddenSections: HomeSectionId[];
}

export interface MallInfo {
  nameAr: string;
  nameEn: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  landmark: string;
  workingHours: string;
  mapsEmbedQuery: string;
  mapsDirectUrl: string;
  coordinates: string;
  facebookUrl: string;
  instagramUrl: string;
  messengerUrl?: string;
  coverImage: string;
}

export interface SiteSettings {
  announcementEnabled: boolean;
  announcementText: string;
  currencySymbol: string;
  currencyCode: string;
  language: 'ar' | 'en';
  primaryColor: string;
  accentGold: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  footerBrief: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  active: boolean;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  target: string;
  timestamp: string;
  actor: string;
}

export interface MallStoreState {
  categories: Category[];
  products: Product[];
  offers: Offer[];
  gallery: GalleryItem[];
  media: MediaAsset[];
  testimonials: Testimonial[];
  messages: ContactMessage[];
  faqs: FAQItem[];
  homepage: HomepageConfig;
  mallInfo: MallInfo;
  siteSettings: SiteSettings;
  users: AdminUser[];
  activityLogs: ActivityLog[];
}
