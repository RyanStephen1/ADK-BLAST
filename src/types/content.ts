import type { ResponsiveImageAsset } from '../lib/assets';

export interface Feature {
  name: string;
  detail: string;
}

export interface ServiceContent {
  id: string;
  title: string;
  img: ResponsiveImageAsset;
  description: string;
  features: Feature[];
}

export interface PartnerProfile {
  name: string;
  logo: string;
  location: string;
  year: string;
  category: string;
  description: string;
  scope: string[];
  website: string;
}

export interface HistoryMilestone {
  year: string;
  label: string;
  title: string;
  desc: string;
}

export interface HistoryEngagementScope {
  id: string;
  label: string;
}

export interface HistoryEngagement {
  id: string;
  name: string;
  shortName: string;
  summary: string;
  logo: string;
  sector: string;
  galleryPath: string;
  galleryIntro: string;
  scopes: HistoryEngagementScope[];
}

export interface LegalSection {
  id: string;
  title: string;
  body: string[];
}

export interface SiteLink {
  label: string;
  to: string;
}

export interface OfficeLocation {
  name: string;
  address: string;
  phone?: string;
  email: string;
}

export interface HomeCompetency {
  id: string;
  title: string;
  desc: string;
  img: ResponsiveImageAsset;
}

export interface HomeValue {
  title: string;
  desc: string;
}
