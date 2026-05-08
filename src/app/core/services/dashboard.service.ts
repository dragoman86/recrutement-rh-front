import { Injectable } from '@angular/core';
import { forkJoin, map, of, catchError } from 'rxjs';
import { DashboardStats } from '../models/dashboard.model';
import { UserService } from './user.service';
import { JobOfferService } from './job-offer.service';
import { ApplicationService } from './application.service';
import { CandidateProfileService } from './candidate-profile.service';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  constructor(
    private readonly users: UserService,
    private readonly offers: JobOfferService,
    private readonly applications: ApplicationService,
    private readonly profiles: CandidateProfileService,
    private readonly auth: AuthService
  ) {}

  getAdminStats() {
    return forkJoin({
      users: this.users.findAll().pipe(catchError(() => of([]))),
      offers: this.offers.findAll().pipe(catchError(() => of([]))),
      applications: this.applications.findAll().pipe(catchError(() => of([]))),
      profiles: this.profiles.findAll().pipe(catchError(() => of([])))
    }).pipe(map(({ users, offers, applications, profiles }) => ({
      users: users.length,
      jobOffers: offers.length,
      applications: applications.length,
      candidates: profiles.length,
      pendingApplications: applications.filter((item) => item.status === 'EN_ATTENTE').length,
      publishedOffers: offers.filter((item) => item.published).length
    } satisfies DashboardStats)));
  }

  getRecruiterStats() {
    const currentUserId = this.auth.getCurrentUser()?.userId;
    return forkJoin({
      offers: this.offers.findAll().pipe(catchError(() => of([]))),
      applications: this.applications.findAll().pipe(catchError(() => of([]))),
      profiles: this.profiles.findAll().pipe(catchError(() => of([])))
    }).pipe(map(({ offers, applications, profiles }) => {
      const myOffers = currentUserId ? offers.filter((offer) => offer.recruiterId === currentUserId) : offers;
      const myOfferIds = new Set(myOffers.map((offer) => offer.id));
      const received = applications.filter((item) => myOfferIds.has(item.jobOfferId));
      return {
        users: 0,
        jobOffers: myOffers.length,
        applications: received.length,
        candidates: profiles.length,
        pendingApplications: received.filter((item) => item.status === 'EN_ATTENTE').length,
        publishedOffers: myOffers.filter((item) => item.published).length
      } satisfies DashboardStats;
    }));
  }

  getCandidateStats() {
    const currentUserId = this.auth.getCurrentUser()?.userId;
    return forkJoin({
      offers: this.offers.findPublished().pipe(catchError(() => of([]))),
      applications: this.applications.findAll().pipe(catchError(() => of([]))),
      profiles: this.profiles.findAll().pipe(catchError(() => of([])))
    }).pipe(map(({ offers, applications, profiles }) => {
      const myProfile = profiles.find((profile) => profile.userId === currentUserId);
      const mine = myProfile ? applications.filter((item) => item.candidateId === myProfile.id) : [];
      return {
        users: 0,
        jobOffers: offers.length,
        applications: mine.length,
        candidates: 1,
        pendingApplications: mine.filter((item) => item.status === 'EN_ATTENTE').length,
        acceptedApplications: mine.filter((item) => item.status === 'ACCEPTE').length,
        refusedApplications: mine.filter((item) => item.status === 'REFUSE').length
      } satisfies DashboardStats;
    }));
  }
}
