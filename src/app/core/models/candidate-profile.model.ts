export interface CandidateProfile {
  id: number;
  userId: number;
  candidateName?: string;
  skills: string;
  experienceYears?: number;
  educationLevel?: string;
  cvFileName?: string;
  cvFilePath?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CandidateProfileRequest {
  userId: number;
  skills: string;
  experienceYears?: number;
  educationLevel?: string;
}
