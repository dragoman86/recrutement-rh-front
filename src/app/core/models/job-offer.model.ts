export interface JobOffer {
  id: number;
  title: string;
  description: string;
  requiredSkills: string;
  experienceLevel?: string;
  contractType?: string;
  location?: string;
  published: boolean;
  recruiterId: number;
  recruiterName?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface JobOfferRequest {
  title: string;
  description: string;
  requiredSkills: string;
  experienceLevel?: string;
  contractType?: string;
  location?: string;
  published?: boolean;
  recruiterId: number;
}
