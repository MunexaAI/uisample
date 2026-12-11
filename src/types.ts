export type UserRole = 'candidate' | 'recruiter';

export type DiscoveryTab = 'best_matches' | 'related_jobs' | 'all_jobs';

export type ApplicationStatus =
  | 'Not reviewed'
  | 'Saved'
  | 'Applied'
  | 'Submitted'
  | 'Follow-up'
  | 'Ignored'
  | 'Not suitable';

export type MatchCategory = 'Strong' | 'Good' | 'Low';

export type WorkMode = 'Remote' | 'Hybrid' | 'Onsite';

export type EmploymentType = 'Full-time' | 'Contract' | 'W2 Contract' | 'C2C' | 'Part-time';

export type JobSource = 'Direct' | 'Company Career' | 'LinkedIn Posts' | 'Indeed' | 'Referral';

export interface JDAnalysisPoints {
  // 1-3: Role summary
  roleSummary: string[];
  // 4-8: Responsibilities
  responsibilities: string[];
  // 9-11: Required qualifications
  requiredQualifications: string[];
  // 12-13: Preferred qualifications
  preferredQualifications: string[];
  // 14: Benefits
  benefits: string;
  // 15: Hiring information
  hiringInfo: string;
}

export interface JobMatchInsights {
  strengths: string[];
  gaps: string[];
  matchedSkills: string[];
  missingSkills: string[];
  experienceRelevance: string;
  roleRelevance: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  companyInitials: string;
  companyColor: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  salary: string;
  payrateMentioned: boolean;
  experienceRequired: string;
  experienceYearsMin: number;
  postedLabel: string;
  postedHoursAgo: number;
  matchScore: number;
  matchCategory: MatchCategory;
  discoveryBucket: 'best_matches' | 'related_jobs' | 'all_jobs';
  status: ApplicationStatus;
  appliedBy?: string;
  appliedAt?: string;
  skills: string[];
  visaFriendly: boolean;
  optFriendly: boolean;
  sponsorshipAvailable: boolean;
  contactEmail?: string;
  contactPhone?: string;
  hasValidApplyLink: boolean;
  applyUrl: string;
  source: JobSource;
  verified: boolean;
  description: string;
  matchInsights: JobMatchInsights;
  jdAnalysis: JDAnalysisPoints;
  resumePointers: string[];
}

export interface SkillRating {
  name: string;
  rating: number; // 1-10, 7+ highlighted as core skill
}

export interface CandidateProfile {
  id: string;
  name: string;
  title: string;
  email: string;
  location: string;
  experienceYears: number;
  resumeFileName: string;
  resumeUpdatedAt: string;
  targetRoles: string[];
  preferredWorkModes: WorkMode[];
  preferredEmploymentTypes: EmploymentType[];
  preferredLocations: string[];
  skills: SkillRating[];
  stats: {
    strongMatches: number;
    appliedCount: number;
    savedCount: number;
    interviewsCount: number;
  };
}

export interface FilterState {
  search: string;
  location: string;
  workModes: WorkMode[];
  employmentTypes: EmploymentType[];
  experienceLimit: 'any' | '0-2' | '3-5' | '5-8' | '8+';
  freshness: 'any' | '24h' | '3d' | '7d' | '14d' | '30d' | 'custom';
  customDateFrom: string;
  customDateTo: string;
  payrateOnly: boolean;
  visaFriendly: boolean;
  optFriendly: boolean;
  sponsorshipOnly: boolean;
  contactFilter: 'any' | 'has_contact' | 'email' | 'phone';
  validApplyLinkOnly: boolean;
  matchCategories: MatchCategory[];
  statuses: ApplicationStatus[];
  linkedInPostsOnly: boolean;
}
