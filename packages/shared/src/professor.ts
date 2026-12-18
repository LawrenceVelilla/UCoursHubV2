export interface RateMyProfessorSummary {
  rmpId?: string;
  overallRating: number | null;
  difficultyRating: number | null;
  wouldTakeAgainPercent: number | null;
  totalRatings: number;
  topTags: string[];
  lastSyncedAt?: string;
}

export interface Professor {
  id: string;
  fullName: string;
  department: string;
  courseCodes: string[];
  rateMyProfessor?: RateMyProfessorSummary;
}
