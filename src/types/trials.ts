export type TrialStatus =
  | 'Recruiting'
  | 'Completed'
  | 'Not_Yet_Recruiting'
  | 'Active_Not_Recruiting'
  | 'Enrolling_By_Invitation'
  | 'Withdrawn'
  | 'Terminated'
  | 'Suspended'
  | 'Unknown';

export type TrialPhase =
  | 'EARLY_PHASE1'
  | 'PHASE1'
  | 'PHASE2'
  | 'PHASE3'
  | 'PHASE4'
  | 'Not Applicable';

export type EnrollmentBucket =
  | 'Micro(<50)'
  | 'Small'
  | 'Medium'
  | 'Large'
  | 'XLarge';

export type AlertSeverity = 'info' | 'warning' | 'critical';

export type FlagReason = 'Safety' | 'Low Enrollment' | 'Review Later';

export interface ClinicalTrial {
  nct_id: string;
  title: string;
  status: TrialStatus;
  phase: TrialPhase | null;
  study_type: string;
  condition: string;
  intervention: string | null;
  sponsor: string;
  sponsor_class: string;
  start_date: string;
  completion_date: string;
  enrollment: number | null;
  country?: string | null;
  has_results: boolean;
  brief_summary: string;
  duration_days: number | null;
  phase_num?: number | null;
  enrollment_bucket: string;
  is_industry?: boolean;
  multi_country: boolean;
  condition_category: string;
  summary_word_count: number | null;
}

export interface FlaggedTrialNote {
  nct_id: string;
  reason: FlagReason;
  note: string;
  createdAt: string;
}