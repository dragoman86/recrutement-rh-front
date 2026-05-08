export type ApplicationStatus = 'EN_ATTENTE' | 'PRESELECTIONNE' | 'REFUSE' | 'ACCEPTE';

export interface RecruitmentApplication {
  id: number;
  candidateId: number;
  candidateName?: string;
  jobOfferId: number;
  jobOfferTitle?: string;
  status: ApplicationStatus;
  score?: number;
  cvFileName?: string;
  cvFilePath?: string;
  appliedAt?: string;
  updatedAt?: string;
}

export interface ApplicationRequest {
  candidateId: number;
  jobOfferId: number;
}

export interface ScoreResponse {
  applicationId: number;
  candidateId: number;
  jobOfferId: number;
  score: number;
  message: string;
}
