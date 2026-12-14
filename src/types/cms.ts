export type FontPreset = 'noto-serif' | 'gowun-batang' | 'modern-sans';
export type RadiusPreset = 'sharp' | 'refined' | 'soft';

export interface ThemeConfig {
  accentColor: string;
  accentHoverColor: string;
  accentTintColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  fontPreset: FontPreset;
  radiusPreset: RadiusPreset;
}

export interface KeyMetric {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface OverviewRow {
  id: string;
  label: string;
  value: string;
}

export interface BenefitItem {
  id: string;
  number: string;
  title: string;
  highlight: string;
  summary: string;
}

export interface LocationPoint {
  id: string;
  category: string;
  title: string;
  description: string;
}

export interface UnitTypeItem {
  id: string;
  name: string;
  pyeongLabel: string;
  supplyCount: string;
  exclusiveArea: string;
  supplyArea: string;
  structure: string;
  description: string;
  interiorImageUrl: string;
  floorPlanImageUrl: string;
  features: string[];
}

export interface SocialLinks {
  kakaoUrl: string;
  naverBlogUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
}

export interface SiteContent {
  brandName: string;
  brandSubtitle: string;
  phoneNumber: string;
  modelHouseAddress: string;
  siteAddress: string;
  developerName: string;
  constructorName: string;
  formspreeEndpoint: string;
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    heroImageUrl: string;
  };
  keyMetrics: KeyMetric[];
  overview: {
    sectionKicker: string;
    sectionTitle: string;
    sectionDescription: string;
    aerialImageUrl: string;
    rows: OverviewRow[];
  };
  benefits: {
    sectionKicker: string;
    sectionTitle: string;
    sectionDescription: string;
    items: BenefitItem[];
  };
  location: {
    sectionKicker: string;
    sectionTitle: string;
    sectionDescription: string;
    imageUrl: string;
    points: LocationPoint[];
  };
  unitTypes: UnitTypeItem[];
  socialLinks: SocialLinks;
  footerNotice: string;
}

export interface SeoConfig {
  siteTitle: string;
  metaDescription: string;
  keywords: string;
  googleSiteVerification: string;
  naverSiteVerification: string;
  adsenseClientId: string;
  enableAdSenseSlots: boolean;
  ogImageUrl: string;
}

export type PostCategory = '공지사항' | '모집안내' | '분양뉴스' | '이벤트';

export interface PostItem {
  id: string;
  category: PostCategory;
  title: string;
  summary: string;
  content: string;
  imageUrl: string;
  publishedAt: string;
  pinned: boolean;
  views: number;
}

export type InquiryStatus = '접수대기' | '상담진행' | '방문완료';

export interface CustomerInquiry {
  id: string;
  name: string;
  phone: string;
  interestedType: string;
  visitDate: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface CmsStore {
  theme: ThemeConfig;
  content: SiteContent;
  seo: SeoConfig;
  posts: PostItem[];
  inquiries: CustomerInquiry[];
  updatedAt: string;
}
