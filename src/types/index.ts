export type CityId = 'qingdao' | 'jinan' | 'ruijin' | 'zunyi' | 'huining';

export type AppMode = 'learning' | 'explore';

export interface SourceReference {
  title: string;
  organization?: string;
  url?: string;
  accessedAt?: string;
  pendingReview: boolean;
}

export interface HistoricalEvent {
  id: string;
  title: string;
  dateLabel: string;
  location: string;
  summary: string;
  significance: string;
  sources: SourceReference[];
}

export interface HeritageSite {
  id: string;
  name: string;
  type: string;
  summary: string;
  address?: string;
  coordinates?: [number, number];
  image?: string;
  sources: SourceReference[];
}

export interface SpiritKeyword {
  title: string;
  meaning: string;
  youthMessage: string;
  action: string;
}

export interface YouthStory {
  title: string;
  personName?: string;
  summary: string;
  isActionProposal: boolean;
  sources: SourceReference[];
}

export interface CityChapter {
  id: CityId;
  order: number;
  name: string;
  province: string;
  coordinates: [number, number];
  chapterTitle: string;
  shortTitle: string;
  lead: string;
  introduction: string;
  historicalRole: string;
  keywords: SpiritKeyword[];
  events: HistoricalEvent[];
  sites: HeritageSite[];
  youthStory: YouthStory;
  actionProposal: string;
  themeColors: {
    primary: string;
    accent: string;
  };
}

export interface RouteSegment {
  id: string;
  from: CityId;
  to: CityId;
  label: string;
  kind: 'gathering' | 'pursuit';
}

export interface LearningProgressState {
  version: number;
  mode: AppMode;
  completedCities: CityId[];
  unlockedCities: CityId[];
  lastVisitedCity: CityId | null;
  hasSeenIntro: boolean;
}
