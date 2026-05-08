export interface DashboardStats {
  users: number;
  jobOffers: number;
  applications: number;
  candidates: number;
  pendingApplications?: number;
  acceptedApplications?: number;
  refusedApplications?: number;
  publishedOffers?: number;
}
